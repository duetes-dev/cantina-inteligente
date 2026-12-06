# API REST

Origem local: `http://localhost:3001/api`. JSON em UTF-8. Rotas protegidas exigem `Authorization: Bearer <token>`; `staff` indica perfil da cantina. O corpo de erro é `{ "error": "mensagem" }`; validações podem incluir `details`.

| Método e rota                          | Acesso      | Descrição                                                                     |
| -------------------------------------- | ----------- | ----------------------------------------------------------------------------- |
| GET `/health`                          | Público     | Verifica conectividade com o banco.                                           |
| POST `/auth/register`                  | Público     | Recebe `name`, `email`, `password`; cria estudante e retorna usuário e token. |
| POST `/auth/login`                     | Público     | Recebe `email`, `password`; retorna usuário e token.                          |
| GET `/auth/me`                         | Autenticado | Dados da conta atual.                                                         |
| GET `/settings`                        | Público     | Número do WhatsApp da cantina ou `null` quando não configurado.               |
| PUT `/settings`                        | Staff       | Recebe `{ "whatsappNumber": "5511999999999" }` ou `null` para remover.         |
| GET `/categories`                      | Público     | Lista categorias.                                                             |
| POST `/categories`                     | Staff       | Recebe `{ "name": "Lanches" }`.                                               |
| PATCH `/categories/:id`                | Staff       | Altera nome; recebe `{ "name": "Lanches" }`.                                  |
| DELETE `/categories/:id`               | Staff       | Exclui apenas categoria sem produtos.                                         |
| GET `/products?search=suco&category=2` | Público     | Busca produtos ativos; filtros opcionais.                                     |
| GET `/admin/products`                  | Staff       | Lista produtos inclusive inativos.                                            |
| POST `/products`                       | Staff       | Cria produto.                                                                 |
| PUT `/products/:id`                    | Staff       | Substitui os campos editáveis de produto.                                     |
| DELETE `/products/:id`                 | Staff       | Desativa produto, preservando histórico.                                      |
| POST `/orders`                         | Autenticado | Cria pedido e reserva estoque atomicamente.                                   |
| GET `/orders?status=received`          | Autenticado | Estudante vê seus pedidos; staff vê todos. Filtro opcional.                   |
| PATCH `/orders/:id/status`             | Autenticado | Avança pedido (staff) ou cancela pedido próprio recebido.                     |

### Produto

```json
{
  "categoryId": 1,
  "name": "Pão de queijo",
  "description": "Quentinho",
  "priceCents": 650,
  "stock": 20,
  "active": true
}
```

Para `PUT`, inclua também `version` com o valor retornado pela listagem administrativa. Um conflito `409` indica que o produto mudou desde a leitura; consulte novamente antes de editar, evitando sobrescrever reservas de estoque.

### Pedido

```json
{
  "pickupAt": "2026-12-07T15:00:00.000Z",
  "items": [{ "productId": 1, "quantity": 2 }]
}
```

Use um horário futuro dentro de sete dias no momento da chamada. O servidor calcula o total; nunca aceita preço enviado pelo cliente. Resposta `201` contém o pedido salvo, inclusive `id`, `status`, `total_cents`, cliente e `items` com preços históricos. `GET /orders` também inclui os itens. O WhatsApp é aberto no navegador com uma mensagem para confirmação pelo usuário; a API não envia mensagens.

### Transição

```json
{ "status": "preparing" }
```

Estados: `received`, `preparing`, `ready`, `delivered`, `cancelled`. Somente `received → preparing → ready → delivered` para staff e `received → cancelled` para o dono. Respostas: `200` sucesso, `201` criação, `204` remoção/desativação, `400` entrada inválida, `401` autenticação, `403` permissão, `404` inexistente, `409` conflito de regra/referência, `429` limite de tentativas, `500` falha inesperada.

Importe [insomnia.json](insomnia.json) no Insomnia. Configure os tokens no ambiente local da ferramenta; não compartilhe credenciais reais.
