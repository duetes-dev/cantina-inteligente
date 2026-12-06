# Plano de qualidade e testes

## Execução automatizada

`npm test` executa testes unitários de validação de pedido, transições e mensagem do WhatsApp. Com `TEST_DATABASE_URL` definida para um banco descartável, também executa um teste de integração com schema isolado: autenticação, autorização, concorrência pela última unidade, cancelamento, sequência de preparo, configuração de WhatsApp, histórico e seed repetido. Sem essa variável, a integração é ignorada. Registrar data, versão do commit, ambiente e saída real quando executar. Esses testes não substituem a avaliação de interface, usabilidade e publicação.

## Matriz de testes de aceitação

Os cenários abaixo devem ser conferidos pela equipe e ter resultado, data, responsável, evidência e correção/reteste registrados. A execução técnica parcial descrita no final não substitui essa validação.

| ID | Cenário | Resultado esperado |
|---|---|---|
| T01 | Cadastrar estudante com dados válidos. | Conta criada, senha armazenada como hash e sessão iniciada. |
| T02 | Repetir e-mail ou enviar senha curta. | Erro claro; nenhuma conta duplicada ou inválida. |
| T03 | Acessar gestão sem token e como estudante. | 401 e 403, respectivamente. |
| T04 | Pesquisar produto e filtrar categoria. | Resultados reais correspondentes; busca sem resultados mostra estado vazio. |
| T05 | Enviar pedido válido com dois produtos. | Pedido e itens persistem; total é calculado no servidor e estoque diminui. |
| T06 | Enviar pedido vazio ou retirada no passado. | 400, sem pedido ou alteração de estoque. |
| T07 | Pedir mais que o estoque ou produto inativo. | 409, sem alteração parcial. |
| T08 | Cancelar pedido recebido próprio e tentar cancelar novamente. | Primeiro devolve estoque; segundo é recusado sem devolver em dobro. |
| T09 | Criar, editar e desativar produto como cantina. | Alterações persistem e produto desativado não aparece no cardápio público. |
| T10 | Consultar ID inexistente ou apagar categoria em uso. | 404 ou 409, respectivamente; servidor continua operacional. |
| T11 | Avançar recebido → preparo → pronto → entregue; tentar pular estado ou alterar pedido de outro aluno. | Sequência válida funciona; saltos e alteração não autorizada são recusados. |
| T12 | Realizar dois pedidos concorrentes para a última unidade. | No máximo um sucesso; estoque nunca negativo; nenhuma reserva parcial. |
| T13 | Atualizar a página ou reiniciar a API após pedido. | Dados persistem no PostgreSQL; sessão válida recupera a conta. |
| T14 | Usar teclado e viewport de 360 px nas telas principais. | Foco visível, controles identificados e sem rolagem horizontal indevida. |
| T15 | Medir carregamento do cardápio com 100 produtos em rede local. | Até 3 s em três medições; registrar ambiente e tempos. |
| T16 | Confirmar pedido e abrir o link de WhatsApp. | Mensagem contém itens, preços históricos, total e retirada; usuário confirma o envio. |
| T17 | Alterar o número como estudante e como cantina. | Estudante recebe 403; cantina pode salvar ou remover um número válido. |

## Usabilidade

Com pelo menos três participantes, pedir que cada um encontre um produto, faça pedido e consulte o status; incluir pelo menos um responsável pela cantina para testar preparo. Registrar consentimento quando necessário, tarefa, observações, dificuldades, melhorias e reteste, sem dados pessoais desnecessários. **Participantes e resultados: pendentes.**

## Registro de execução

| Data / versão | Caso | Resultado obtido | Passou/falhou | Responsável | Evidência / defeito / reteste |
|---|---|---|---|---|---|
| A preencher | A preencher | A preencher | Não executado | A preencher | A preencher |

### Verificação técnica inicial

- 04/12/2026, assistência de IA, Node.js 24 e PostgreSQL 18 temporário e isolado: `npm test` com `TEST_DATABASE_URL` executou 10 testes unitários e 1 teste de integração, todos aprovados. A integração cobriu cadastro, e-mail duplicado, permissão, concorrência por última unidade, conflito de edição de estoque, cancelamento e devolução única, sequência de preparo, histórico e seed repetido.
- Na mesma data, `npm run build` compilou o front; `npm audit` retornou zero vulnerabilidades após correção de dependência.
- No navegador, foram exercitados cadastro, compra, retorno à sacola após login, preparo até entrega, cadastro e edição de produto. Verificação de largura de 360 px no cardápio não identificou rolagem horizontal do documento. As capturas em [manual.md](manual.md) usam dados fictícios.
- Ainda não foram executados todos os casos da matriz, medição de desempenho, avaliação completa de acessibilidade, testes com três usuários nem verificação do deploy. Não há commit de referência porque o repositório ainda não foi inicializado nesta pasta.
- 04/12/2026, após integração com WhatsApp: 13 testes passaram, incluindo a integração em esquema isolado no PostgreSQL. Em navegador com banco temporário, foram verificados cadastro de produto pela cantina, compra por estudante, confete, mensagem e preferência de movimento reduzido. Nenhuma mensagem foi enviada durante os testes.
