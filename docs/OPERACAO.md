# Operação e publicação

## Situação

Projeto novo, local, sem deploy externo. Stack: Node 24, Next.js, React, SQLite nativo de Node. Uma instância de servidor com volume persistente; não usar disco efêmero/serverless nem múltiplas réplicas sem migrar o armazenamento. Banco não é servido pela pasta pública. Dockerfile multi-stage executa como usuário `node` e inclui healthcheck. Docker ainda deve ser validado no servidor identificado.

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
