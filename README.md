# Gestor Fácil

Site funcional em Next.js 16, React 19 e TypeScript, seguindo o briefing `GESTORFACIL.md`. Inclui home, cinco soluções, páginas institucionais, planos configuráveis, formulário de contato e diagnóstico condicional com persistência SQLite no servidor.

## Executar localmente

Requer Node.js 24 e npm. Na pasta `C:\Projetos\dev\Gestorfacil`:

```powershell
npm ci
npm run dev
```

Acesse http://127.0.0.1:3180. A porta 3100 estava ocupada na inspeção inicial e não foi alterada. O ambiente é de homologação: use dados fictícios. Nenhum serviço existente, DNS, proxy ou aplicação de produção foi modificado.

```powershell
npm run lint
npm run typecheck
npm run test
npm run build
npm start
# Em outro terminal, com o servidor iniciado:
npx tsx tests/http-smoke.ts
```

O teste HTTP cria dados fictícios no banco do servidor que estiver em `TEST_BASE_URL` (padrão local). Execute somente em homologação. Os testes unitários usam um banco separado em diretório temporário.

## Implementação

- `config/`: conteúdo, planos, cinco soluções e questionário versionado.
- `components/`: navegação, blocos de marketing, formulário e wizard de cinco etapas.
- `app/`: páginas, metadados, sitemap, robots e APIs.
- `lib/`: validação, análise por regras, score interno, persistência e adaptador do Validador.
- `public/images/`: fotografias locais WebP, servidas em tamanhos responsivos pelo Next Image.
- `tests/`: cobertura das oito opções de dor, seis ramificações, mudança de respostas, consentimento e idempotência.

CSS próprio mantém os tokens do briefing. Ícones Lucide. A fonte usa fallback local de sistema, sem chamadas a Google Fonts. O símbolo original foi preservado e aplicado por recorte de apresentação CSS; não foi redesenhado.

## Fluxo e dados

O diagnóstico tem perfil, desafios, ramificação principal, intenção e resumo/contato. Voltar preserva as respostas. Ao mudar a dor ou a resposta de anúncio, campos inativos são removidos. Respostas são salvas no servidor ao avançar. Nome e empresa identificam o resultado; canal de contato só é obrigatório para retorno comercial ou publicidade. As duas opções de consentimento são independentes e começam desmarcadas.

O banco `data/gestorfacil.sqlite` usa WAL e transações. Contém sessões, leads, diagnósticos, consentimentos, eventos, jobs de sincronização e limites de requisição. Deduplicação local por e-mail normalizado ou telefone, sem descartar diagnósticos anteriores. Essa regra deve ser adaptada à organização/campanha real do Validador.

Sessões usam segredo aleatório de 256 bits, apenas seu hash é armazenado. Cookie HttpOnly/SameSite estrito, Secure em produção aprovada. Resultado exige token opaco **e** sessão do navegador; não é um link público de compartilhamento. Expiração de sessão: 7 dias. Resultados não têm telefone, e-mail nem score interno e não são indexáveis. Não há painel administrativo público.

O motor atual é determinístico e mostra “Análise inicial baseada nas respostas”. Nenhum provedor externo de IA está conectado. O score mantém cobertura, critérios e justificativas; adequação e viabilidade ainda exigem revisão humana. Não inventa qualificação financeira com dados ausentes.

## API real desta implementação

| Método e rota | Função |
| --- | --- |
| `POST /api/diagnosticos` | Cria/retoma sessão por cookie; registra origem inicial e última campanha disponível |
| `GET /api/diagnosticos` | Recupera respostas da sessão autenticada |
| `PATCH /api/diagnosticos` | Valida e salva respostas ativas da sessão |
| `POST /api/diagnosticos/concluir` | Conclusão transacional e idempotente; gera resultado e job pendente |
| `POST /api/contato` | Salva contato real; chave de idempotência no formulário e cookie para resultado |
| `GET /api/health` | Verifica conexão com o banco sem retornar dados privados |

Diferença deliberada do contrato proposto: o identificador da sessão não é exposto no caminho da API. A sessão é autorizada pelo cookie HttpOnly. O resultado é renderizado no servidor, sem endpoint público por ID interno.

## Configuração e produção

Copie `.env.example` para `.env.local` no desenvolvimento ou `.env.production` no deploy. Não versione segredos. Os scripts administrativos leem variáveis do processo; para ler arquivo use `node --env-file=.env.production --import tsx scripts/sync.ts` (ou `cleanup.ts`).

`PRODUCTION_READY=false` mantém aviso de homologação e bloqueio de indexação. Antes de mudar para `true`, confirme domínio HTTPS, identidade e e-mail do controlador, base legal, retenção, política aprovada, catálogo, licenças e configuração operacional. Atualize a versão do aviso de privacidade no código e consentimentos após aprovação; a versão atual é explicitamente de homologação. As páginas estáticas e variáveis `NEXT_PUBLIC_*` exigem novo build após alteração.

WhatsApp, agendamento e preços ficam desativados por padrão. Preços só devem ser ativados após aprovação comercial. Não há checkout. O adaptador externo fica desativado até a verificação do contrato real.

Detalhes de infraestrutura, backup e rollback: `docs/OPERACAO.md`. Fontes visuais: `docs/ASSETS.md`. Resultados de verificação e limitações: `docs/ENTREGA.md`.

## Pendências externas

Não foi fornecido acesso ao servidor, contrato/URL autenticada do Validador, provedor de IA, contatos comerciais, identidade jurídica ou política de retenção aprovada. Por isso a publicação no domínio e a sincronização real **não foram realizadas**. O site está pronto para avaliação local; o adaptador precisa ser mapeado e testado antes do uso real. O formulário de contato grava no servidor, mas não envia e-mail/WhatsApp nem confirma reunião automaticamente.
