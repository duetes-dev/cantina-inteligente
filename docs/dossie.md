# Dossiê editável — Entretempo / Cantina Inteligente

> Proposta inicial para revisão da equipe e aprovação do professor. Não representa entrevistas ou aprovação realizadas. Exportar para PDF após preencher e validar.

## 1. Identificação

- Instituição: SENAI Valinhos; curso: Técnico em Desenvolvimento de Sistemas; ano: 2026.
- Equipe, turma, professor e integrantes: **a preencher pela equipe**.
- Tema: Cantina inteligente. Alternativas: **a preencher**. Aprovação do tema e da ERS: **pendente de comprovação**.

## 2. Diagnóstico e proposta

**Problema hipotético:** filas no intervalo reduzem o tempo disponível e dificultam o planejamento de pedidos. Público inicial: estudantes que compram na cantina e funcionários que preparam e entregam os produtos. Objetivo: permitir que o estudante escolha itens e horário de retirada e que a cantina acompanhe e avance o preparo. Diferencial proposto: fluxo único de pedido e acompanhamento, com estoque reservado ao registrar o pedido.

Essas hipóteses não são resultados de pesquisa. Realizar pelo menos três entrevistas ou observações, registrar consentimento quando necessário, evitar dados pessoais desnecessários e sintetizar achados antes de validar prioridades com professor e usuários. Roteiro em [gestao.md](gestao.md).

## 3. Escopo e ERS

Inclui cadastro/login, cardápio, filtro/busca, sacola, pedido, consulta e cancelamento antes do preparo, painel operacional, gestão de produtos e categorias e abertura de mensagem do pedido no WhatsApp com confirmação do cliente. Exclui pagamento online, envio automático de mensagens, app mobile, controle de capacidade por horário, recuperação de senha e notificações push. Horário de retirada é informativo; disponibilidade e regras de operação da cantina devem ser validadas.

### Requisitos funcionais

| ID | Ator | Requisito | Prioridade | Critério de aceite |
|---|---|---|---|---|
| RF01 | Estudante | Criar conta com nome, e-mail e senha. | Alta | Dados válidos criam conta; e-mail repetido é recusado. |
| RF02 | Usuário | Entrar e acessar funções conforme perfil. | Alta | Credenciais corretas iniciam sessão; perfil estudante não acessa gestão. |
| RF03 | Visitante | Consultar produtos ativos com busca e categoria. | Alta | Resultado corresponde ao filtro, sem dados fixos na interface. |
| RF04 | Estudante | Montar pedido e informar horário de retirada. | Alta | Pedido válido persiste com itens, valores e horário. |
| RF05 | Sistema | Reservar estoque ao receber pedido. | Alta | Quantidade indisponível é recusada pelo servidor sem alteração parcial. |
| RF06 | Estudante | Consultar os próprios pedidos e status. | Alta | Apenas pedidos da conta são retornados. |
| RF07 | Estudante | Cancelar pedido ainda recebido. | Alta | Status muda e estoque é devolvido; após início do preparo é recusado. |
| RF08 | Cantina | Consultar pedidos e avançar preparo. | Alta | Recebido → em preparo → pronto → entregue, sem saltos. |
| RF09 | Cantina | Cadastrar, editar e retirar produtos do cardápio. | Alta | Mudanças persistem; produto retirado deixa de aparecer para clientes. |
| RF10 | Cantina | Criar categorias para classificar produtos. | Média | Categoria válida persiste e pode ser escolhida no cadastro. |
| RF11 | Cantina | Consultar e atualizar estoque disponível. | Alta | Estoque não pode ser negativo; nova quantidade aparece no cardápio. |
| RF12 | Estudante | Abrir uma mensagem do pedido no WhatsApp da cantina. | Média | Após confirmação, mensagem contém itens, total e retirada; usuário confirma o envio no WhatsApp. |
| RF13 | Cantina | Configurar o número de WhatsApp. | Média | Apenas staff altera o número; sem número configurado não há botão de envio. |

### Requisitos não funcionais

| ID | Requisito | Verificação proposta |
|---|---|---|
| RNF01 | Senhas armazenadas com hash bcrypt; autenticação nas rotas protegidas. | Inspecionar banco e tentar acesso sem token. |
| RNF02 | Consultas com parâmetros; segredo fora do código. | Revisar SQL e `.env.example`; confirmar `.env` ignorado pelo Git. |
| RNF03 | Interface utilizável em 360 px sem rolagem horizontal indevida. | Testar as telas e formulários em viewport de 360 px. |
| RNF04 | Navegação por teclado, nomes acessíveis e indicação visível de foco. | Percorrer fluxos por Tab, verificar rótulos e foco. |
| RNF05 | Uma falha no pedido não deve deixar estoque parcialmente atualizado. | Simular erro no PostgreSQL durante transação e conferir estado. |
| RNF06 | Em ambiente de demonstração, cardápio deve carregar em até 3 s para 100 produtos, com rede local. | Medir três carregamentos após deploy e registrar condições. |

### Regras de negócio

| ID | Condição e consequência |
|---|---|
| RN01 | Pedido exige pelo menos um item, com quantidade inteira de 1 a 20 por produto. |
| RN02 | Retirada deve ocorrer no futuro e em até 7 dias; o horário é preferência, não reserva de capacidade. |
| RN03 | Produto inativo, inexistente ou sem quantidade disponível impede o pedido inteiro. |
| RN04 | Preço e nome do item são copiados para o pedido; alterações posteriores no catálogo não mudam o histórico. |
| RN05 | O estudante só pode cancelar o próprio pedido enquanto estiver recebido; o estoque é devolvido na mesma transação. |
| RN06 | Somente a cantina pode avançar sequencialmente recebido → preparo → pronto → entregue. |
| RN07 | A criação de conta pública sempre gera perfil estudante; perfil cantina é provisionado por seed. |

### Histórias e cenários

1. **Como estudante**, quero pedir antes do intervalo para reduzir minha espera. Dado um produto disponível e horário válido, quando confirmo, então vejo o pedido recebido. Se estoque for insuficiente, recebo erro e nenhum item é reservado.
2. **Como estudante**, quero cancelar enquanto a cantina ainda não iniciou o preparo. Dado pedido recebido, quando cancelo, então ele fica cancelado e estoque retorna. Se já estiver em preparo, a API recusa.
3. **Como funcionário**, quero avançar o preparo para comunicar ao estudante quando retirar. Dado um pedido recebido, posso iniciar preparo, marcar pronto e confirmar entrega; uma transição fora de ordem é recusada.

## 4. Projeto e modelagem

### Casos de uso e fluxo

```mermaid
flowchart LR
 V[Visitante] --> A[Consultar cardápio]
 E[Estudante] --> A
 E --> B[Autenticar / criar conta]
 E --> C[Confirmar pedido]
 E --> D[Consultar ou cancelar pedido recebido]
 F[Cantina] --> G[Gerenciar produtos e categorias]
 F --> H[Avançar preparo e confirmar entrega]
```

```mermaid
flowchart TD
 A[Escolher itens] --> B[Informar retirada e confirmar]
 B --> C{Dados e estoque válidos?}
 C -- Não --> D[Informar erro, sem alterações]
 C -- Sim --> E[Reservar estoque e registrar pedido]
 E --> F{Aluno cancela antes do preparo?}
 F -- Sim --> G[Cancelar e devolver estoque]
 F -- Não --> H[Cantina inicia preparo]
 H --> I[Marcar pronto] --> J[Confirmar entrega]
```

### DER

```mermaid
erDiagram
 USERS ||--o{ ORDERS : realiza
 ORDERS ||--|{ ORDER_ITEMS : contem
 PRODUCTS ||--o{ ORDER_ITEMS : referencia
 CATEGORIES ||--o{ PRODUCTS : classifica
 STORE_SETTINGS { int id PK
 string whatsapp_number }
 USERS { int id PK
 string name
 string email UK
 string password_hash
 string role }
 CATEGORIES { int id PK
 string name UK }
 PRODUCTS { int id PK
 int category_id FK
 string name
 int price_cents
 int stock
 boolean active }
 ORDERS { int id PK
 int user_id FK
 string status
 timestamp pickup_at
 int total_cents }
 ORDER_ITEMS { int id PK
 int order_id FK
 int product_id FK
 string product_name
 int unit_price_cents
 int quantity }
```

### Dicionário resumido

| Tabela | Campos e restrições principais |
|---|---|
| users | `id` serial PK; `name` varchar(100); `email` varchar(254) único; `password_hash` text; `role` student/staff; `created_at` timestamptz. |
| categories | `id` serial PK; `name` varchar(60) único. |
| products | `id` serial PK; `category_id` FK; `name`, `description`; `price_cents` inteiro positivo; `stock` inteiro não negativo; `active` boolean; `version` contador de concorrência; `created_at`. |
| orders | `id` serial PK; `user_id` FK; `status` com cinco valores permitidos; `pickup_at`, `created_at`, `updated_at` timestamptz; `total_cents` positivo. |
| order_items | `id` serial PK; `order_id` e `product_id` FK; nome e preço históricos; `quantity` positiva; par pedido/produto único. |
| store_settings | `id` inteiro PK com valor 1; `whatsapp_number` opcional com 10 a 15 dígitos, incluindo país e DDD. |

O esquema SQL é a fonte de verdade para tipos e restrições completas. A exclusão de produtos é lógica para preservar histórico. Categorias em uso não podem ser excluídas.

### Arquitetura

```mermaid
flowchart LR
 Browser[React + Vite no navegador] -->|HTTPS / JSON| API[Node.js + Express / API REST]
 API -->|SQL parametrizado / transações| DB[(PostgreSQL)]
```

Vite faz proxy local para a API; em deploy, `VITE_API_URL` aponta para a origem da API. A API valida, autoriza, controla transações e responde JSON. O token expira em 8 horas e é guardado no navegador; reforços futuros incluem cookie HttpOnly, recuperação de conta e gestão de sessões.

### UX e protótipo

O próprio MVP é protótipo navegável: cardápio → sacola → conta → confirmação → pedidos; cantina → pedidos → avanço ou produtos → edição. Identidade: verde de cantina, menta e pêssego; fontes Outfit e DM Sans. Validar com usuários e registrar capturas/alterações antes da entrega.

## 5. Rastreabilidade

| Requisito / regra | Implementação | Teste proposto | Situação |
|---|---|---|---|
| RF01–02 / RN07 | POST `/auth/register`, `/auth/login`, middleware | T01–T03 | Implementado; testes técnicos parciais executados |
| RF03, RF09–11 | `/products`, `/categories`, `/admin/products` | T04, T09–T10 | Implementado; teste de interface parcial executado |
| RF04–05 / RN01–04 | POST `/orders`, transação | T05–T07, T12 | Implementado; concorrência testada em PostgreSQL |
| RF06–08 / RN05–06 | GET `/orders`, PATCH status | T08, T11 | Implementado; testes técnicos parciais executados |
| RF12–13 | GET/PUT `/settings`, link `wa.me` no pedido | T16–T17 | Implementado; envio depende de confirmação do usuário |
| RNF01–06 | API, SQL, interface | T03, T12–T15 | Implementação inicial; medições pendentes |

## 6–9. Gestão, qualidade, operação e encerramento

Ver [gestao.md](gestao.md), [qualidade.md](qualidade.md), [manual.md](manual.md), [api.md](api.md) e [README](../README.md). Links do GitHub, Trello, protótipo e deploy, resultados reais, limitações, mudanças aprovadas, conclusões e referências devem ser preenchidos pela equipe. Uso de IA: assistência na proposta, código e documentação; a equipe deve revisar, testar e compreender os artefatos antes da entrega.
