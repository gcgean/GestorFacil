# Revisão de usabilidade mobile e posicionamento

Data: 5 de dezembro de 2026. Ambiente: homologação local, com dados fictícios. Testes visuais e interações realizados no navegador integrado com viewport de celular; não representam teste em aparelhos físicos iOS/Android.

## Posicionamento atualizado

A home, as páginas de automação e gestão, a página sobre, o FAQ e o diagnóstico passaram a destacar redução de custos operacionais, inclusive horas de mão de obra em tarefas repetitivas, menos retrabalho, modernização de processos antigos, produtividade, vendas e potencial de lucro. Não há promessa de economia, lucro garantido ou substituição de toda a equipe.

Novas opções de dor: custos operacionais elevados, custos de mão de obra operacional e retrabalho/processos antigos. A ramificação de processos pergunta opcionalmente sobre frequência de retrabalho e maior peso de custos. O resultado relaciona as respostas às oportunidades de padronização, automação e medição da economia líquida, considerando implantação, mensalidade e manutenção. Não inventa valores financeiros.

## Correções de usabilidade

- Cabeçalho mobile com botão de menu de 44 px e diagnóstico em linha própria, sem texto minúsculo ou sobreposição.
- Cards em uma coluna no celular, textos principais maiores e links com áreas de toque confortáveis.
- Formulários com texto de 16 px, teclados semânticos de e-mail/telefone e explicação de que basta um canal de contato.
- Navegação fecha ao escolher um destino, pressionar Escape ou tocar fora do cabeçalho. Escape retorna o foco ao botão de menu.
- Indicador de progresso compacto, mantendo o nome da etapa e a contagem visíveis.
- Retomada abre na primeira etapa incompleta em vez de obrigar a refazer o início.
- Mensagens de erro recebem foco e são trazidas para a área visível.
- Falhas de conexão mantêm dados e permitem reenvio; requisições têm timeout de 15 segundos.
- Trava imediata de submissão evita múltiplos envios enquanto a requisição está em andamento.
- Ajustes de quebra de texto em resultados e formulários.
- A recomendação de agendamento só aparece quando a pessoa informa precisar desse recurso.

## Verificações no navegador

As 14 páginas públicas foram inspecionadas em 360, 390 e 430 px: home, catálogo, cinco soluções, como funciona, planos, sobre, contato, diagnóstico, privacidade e termos. Sem overflow horizontal e com um H1 por página. Controles de formulário inspecionados com altura mínima de 44 px e fonte de 16 px.

Fluxos concluídos: atendimento, vendas, marketing sem anúncios, processos/custos, gestão e outro. Foram usados dados fictícios. Verificações adicionais:

| Cenário | Resultado |
| --- | --- |
| Menu abrir/fechar e Escape | Aprovado |
| Dropdown de soluções e navegação para automação | Aprovado |
| CTA de solução para diagnóstico | Aprovado |
| Âncora de soluções sem ficar atrás do cabeçalho | Aprovado |
| FAQ de custos abrir e fechar | Aprovado |
| Campos obrigatórios vazios | Bloqueiam avanço |
| E-mail inválido | Bloqueia envio |
| Pedido de contato sem e-mail/telefone | Erro em português, visível e com foco |
| Resultado sem publicidade ou pedido de contato | Gerado normalmente |
| Voltar entre etapas | Respostas preservadas |
| Recarregar e retomar | Abre a etapa incompleta |
| Ativar/desativar segunda área | Perguntas aparecem e são removidas |
| Marketing: alterar anúncio ativo para não anunciante | Perguntas de investimento removidas |
| Resultado de custos | Usa horas/pessoas/retrabalho informados, sem economia inventada |
| Servidor indisponível durante envio | Erro claro, dados mantidos e botão liberado |
| Reenvio após restabelecer servidor | Contato salvo com os mesmos dados preenchidos |
| CTA de custos operacionais | Pré-seleciona custos operacionais no diagnóstico |

A home também foi medida em 320 px, modo paisagem 844 × 390, tablet 768 × 1024 e desktop 1440 × 900, sem overflow horizontal. Os tamanhos temporários do navegador foram restaurados ao encerrar a verificação.

## Verificações de código

26 testes automatizados aprovados cobrem as 11 opções de dor, ramificações, limpeza de respostas inativas, contato, idempotência, retomada, custo operacional e falhas HTTP. Lint, TypeScript e build de produção aprovados. O teste HTTP aprovou as 17 rotas e as 11 opções de dor no servidor standalone local, incluindo idempotência e proteção de resultados.

## Limites

Não foi feita auditoria com leitor de tela, hardware físico, Safari iOS, Chrome Android real, conexão móvel real ou medição Lighthouse. O teclado virtual foi considerado pelo tipo dos campos e pela tipografia; sua abertura em aparelho físico não foi verificada. Integrações externas, agendamento e publicação continuam dependendo das configurações reais e não foram ativados durante os testes.
