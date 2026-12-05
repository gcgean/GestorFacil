# Operação e publicação

## Situação

A versão institucional roda em `https://gestorfacil.ia.br` na VPS do Agente Automatizador, em um projeto Docker Compose próprio (`gestorfacil`) e atrás de um túnel Cloudflare exclusivo. O serviço web escuta somente em `127.0.0.1:3180` na VPS. A configuração `INSTITUTIONAL_ONLY=true` desativa a coleta de diagnósticos e contatos na interface e na API.

Stack: Node 24, Next.js, React e SQLite nativo de Node. Mantenha uma instância com volume persistente. O Dockerfile executa como usuário `node` e inclui verificação de saúde.

Para atualizar na VPS, use o diretório da release em `/opt/gestorfacil/releases/` e o arquivo `.env.production` correspondente. Mantenha `NEXT_PUBLIC_SITE_URL=https://gestorfacil.ia.br`. Use `docker compose -p gestorfacil --env-file .env.production -f compose.yaml -f compose.tunnel.yaml --profile tunnel build gestorfacil-web` e depois `docker compose -p gestorfacil --env-file .env.production -f compose.yaml -f compose.tunnel.yaml --profile tunnel up -d --wait gestorfacil-web`. Esse comando atualiza apenas a aplicação. A configuração e a credencial do túnel ficam em `/opt/gestorfacil/cloudflare/`.

## Build e execução local de produção

```powershell
Set-Location C:\Projetos\dev\Gestorfacil
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
npm start
```

O comando `npm start` escuta apenas em `127.0.0.1:3180`. Acesso de homologação: http://127.0.0.1:3180. Verificação: `Invoke-RestMethod http://127.0.0.1:3180/api/health`.

## Docker no ambiente autorizado

Antes de executar, confirmar servidor, disponibilidade da porta 3180, usuário, armazenamento, backup, hostname e roteamento existentes. Não há instruções cegas de alteração de DNS/Tunnel. O compose não altera o proxy e publica a porta somente em loopback.

```sh
docker compose --env-file .env.production build
docker compose --env-file .env.production up -d
docker compose ps
curl --fail http://127.0.0.1:3180/api/health
```

`NEXT_PUBLIC_SITE_URL` deve ser a origem HTTPS final. Variáveis públicas e `PRODUCTION_READY` precisam estar presentes no build e no runtime. Dados do controlador devem existir também durante o build da página de privacidade. Configurar TLS e cabeçalhos no proxy conforme o padrão real. Se ativar `TRUST_PROXY=true`, o proxy confiável deve sobrescrever `X-Forwarded-For`, e acesso direto à aplicação deve permanecer bloqueado. Sem proxy confiável, o rate limiter é global, adequado à homologação.

## Backup e rollback

Manter cópia diária criptografada do banco e retenção de backups aprovada; acesso restrito ao operador. Para backup consistente, parar **somente** o serviço Gestor Fácil ou usar a API oficial de backup SQLite. Copiar banco, WAL e SHM juntos se presentes enquanto parado. Testar restauração em homologação e monitorar espaço em disco. Não copiar banco aberto com apenas o arquivo principal.

Versionar imagem/artefato por release e preservar a versão anterior. Antes de publicar, fazer backup do volume e das configurações do serviço. Rollback: parar a nova instância, restaurar a imagem anterior e o volume compatível quando necessário, iniciar apenas esse serviço e validar `/api/health`, home e diagnóstico. Nunca executar `docker compose down -v` para rollback, pois remove os dados.

## Retenção e exclusão

`npm run cleanup` aplica `RETENTION_DAYS` (padrão técnico de homologação: 90 dias) no banco configurado. É uma operação destrutiva: executar apenas com política aprovada e backup. Não foi executada contra dados do usuário. Agendar no servidor após aprovação e instalação, não no cliente Codex. A exclusão individual deve ser feita pelo operador em transação, relacionando leads, diagnósticos, sessões, jobs e consentimentos, com tratamento dos backups conforme a política real. Não há endpoint público de exclusão.

## Validador de MVP

Não localizado nos diretórios consultados e sem credenciais fornecidas. `lib/validator-adapter.ts` é um contrato proposto: endpoint HTTPS de leads, Bearer token, campanha e chave de idempotência. Precisa ser adaptado ao contrato real e regras de deduplicação. Não ligar `VALIDATOR_ENABLED=true` antes disso.

`npm run sync` processa até 20 jobs, timeout de 10 segundos, máximo de 5 tentativas, backoff até 1 hora. Falhas deixam o lead persistido e registram somente erro genérico. Executar um worker por banco; não há coordenação de múltiplos workers. Após cinco falhas o job exige revisão operacional. Não há envio automático ao abrir o resultado.

Formulários avulsos de contato estão na tabela `contacts` e ainda não possuem adaptador de sincronização externa. O operador deve monitorar esses registros e os jobs até conectar o CRM real. Não existe painel duplicado do Validador.

## Limites de publicação

A revisão jurídica/operacional, integração real, entrega de mensagens, catálogo comercial e credenciais são bloqueios de produção. Não há IA externa, compartilhamento público de resultados ou painel de regeneração nesta versão. O fluxo principal das seis ramificações está funcional. Testar Core Web Vitals e auditoria de acessibilidade no ambiente final; não há pontuação Lighthouse declarada.
