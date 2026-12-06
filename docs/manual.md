# Manual do usuário

As capturas abaixo usam dados fictícios da execução de teste. Atualize-as se a interface ou o fluxo mudar antes da entrega.

## Estudante

1. No cardápio, procure um produto ou escolha uma categoria. Use `+` para adicioná-lo à sacola.
2. Abra a sacola, ajuste quantidades e informe data e horário de retirada futuros, em até sete dias.
3. Use **Criar conta de estudante** para se cadastrar, ou entre com uma conta existente. Confirme o pedido. O valor será apresentado; pagamento é combinado com a cantina.
4. Em **Meus pedidos**, acompanhe recebido, em preparo, pronto e entregue. A lista atualiza a cada 15 segundos.
5. Se o pedido ainda estiver recebido, use **Cancelar pedido**. Depois que o preparo começar, o cancelamento pelo sistema não está disponível.
6. Após confirmar, o WhatsApp é aberto com os itens e o horário. Confira e confirme o envio. Se o navegador bloquear a janela, use **Enviar pelo WhatsApp** na confirmação ou em um pedido ativo. O botão fica indisponível se a cantina não tiver configurado um número.

![Cardápio de demonstração](imagens/cardapio.png)

## Cantina

1. Entre com a conta configurada no seed. Em **Pedidos**, filtre e avance cada pedido para preparo, pronto e entregue.
2. Na página inicial, use **Cadastrar produto**, ou acesse **Produtos** pelo menu. Cadastre ou edite nome, descrição, categoria, preço e estoque. Desmarque a disponibilidade ou use **Retirar** para ocultar o produto sem apagar o histórico.
3. Crie categorias no formulário correspondente. Categorias em uso não podem ser excluídas; alteração e exclusão estão disponíveis na API.
4. Em **Produtos**, configure o número de WhatsApp da cantina com código do país e DDD, somente dígitos. Deixe em branco para desativar o botão.

![Acompanhamento de pedidos pela cantina](imagens/pedidos.png)

![Cadastro e edição de produtos](imagens/produtos.png)

## Dificuldades

- Produto indisponível: atualize o cardápio e escolha outra quantidade ou produto.
- Sessão expirada: entre novamente.
- Erro de conexão: confira se API e banco estão em execução; a equipe técnica pode verificar `/api/health`.
- Horário escolhido é uma preferência, não confirmação de capacidade. Consulte a cantina para pagamento e regras locais.
