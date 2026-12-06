# Entretempo — Cantina Inteligente

Aplicação web para antecipar pedidos na cantina e acompanhar seu preparo. O projeto é uma proposta de MVP para o Desafio Tech SENAI Valinhos 2026. A aprovação da ERS e a validação da dor com usuários ainda precisam ser comprovadas pela equipe.

## Funcionalidades

- Tela de cadastro e acesso de estudantes; acesso separado para a equipe da cantina.
- Cardápio pesquisável e filtrável, sacola e escolha de horário de retirada.
- Reserva de estoque e preço registrados no servidor no momento do pedido; cancelamento antes do preparo devolve o estoque.
- Painel da cantina para avançar o preparo até a entrega e cadastrar/editar/desativar produtos e criar categorias.
- Histórico de pedidos e atualização automática a cada 15 segundos.
- Após confirmar, a aplicação tenta abrir o WhatsApp da cantina com a mensagem do pedido; o cliente confirma o envio no próprio WhatsApp. Se o navegador bloquear a janela, há um botão para abri-la. O administrador configura o número em **Produtos**.
- Transições suaves e confete após a confirmação, respeitando a preferência de movimento reduzido.

Não há pagamento eletrônico, confirmação de disponibilidade por horário ou notificação push. O pagamento é combinado diretamente com a cantina. O horário escolhido é uma preferência de retirada, não uma garantia de capacidade.

## Tecnologias e estrutura

Node.js 20.19+; Express; PostgreSQL; React e Vite. `server/src/app.js` concentra rotas, validações e regras; `server/sql/schema.sql` define o modelo; `web/src` contém a interface. Valores monetários são inteiros em centavos.

## Executar localmente

1. Instale Node.js 20.19 ou superior e PostgreSQL 16 (ou Docker com Compose).
2. Na raiz, copie `.env.example` para `.env`. Altere `JWT_SECRET` para um valor aleatório com pelo menos 32 caracteres e defina e-mail/senha de demonstração da cantina. Não publique o `.env`.
3. Crie um banco PostgreSQL vazio chamado `cantina` e ajuste `DATABASE_URL`. Alternativamente, execute `docker compose up -d` para iniciar **somente o banco local** com os valores de exemplo; essa senha é apenas para desenvolvimento.
4. Execute:

   ```sh
   npm install
   npm run db:init
   npm run db:seed
   npm run dev
   ```

5. Acesse `http://localhost:5173`. A API está em `http://localhost:3001/api` e o teste de conexão em `/api/health`. Crie uma conta de estudante na interface; para a cantina, entre com `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD` definidos no `.env` antes do seed. O seed não redefine senhas de usuários existentes.

`db:init` cria as tabelas se não existirem; não é uma ferramenta de migração. `db:seed` executa [seed.sql](server/sql/seed.sql) para inserir categorias e produtos fictícios e também cria a conta da cantina com senha protegida por hash. A carga pode ser repetida sem duplicar os produtos iniciais pelo nome e não altera os já existentes. Em caso de mudança no esquema de um banco existente, crie uma migração apropriada.

Para bancos criados antes da integração com WhatsApp, execute `npm run db:migrate` para adicionar a tabela de configurações sem apagar os dados. Entre como cantina, acesse **Produtos** e informe o número do WhatsApp com código do país e DDD; por exemplo, `5511999999999`. Sem número, o pedido continua funcionando, mas o botão de WhatsApp não aparece.

Execute `npm run db:check` para verificar a conexão configurada sem alterar dados. Durante `npm run dev`, o Nodemon reinicia a API quando os arquivos da API ou o `.env` forem alterados.

Para popular apenas o cardápio pelo pgAdmin ou outro cliente SQL, conecte-se ao banco, execute [schema.sql](server/sql/schema.sql) se as tabelas ainda não existirem e depois execute [seed.sql](server/sql/seed.sql). Esse SQL não cria a conta da cantina; para criá-la, configure `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD` no `.env` e execute `npm run db:seed`.

## Testes e build

```sh
npm test
npm run build
```

Os testes incluem validação e transições; o teste de integração com PostgreSQL é ignorado quando `TEST_DATABASE_URL` não está definida. Para executá-lo, defina essa variável apontando para um banco de teste descartável no qual o usuário possa criar e excluir schemas, e execute `npm test`. O teste cria um schema isolado e o remove ao terminar. Ainda são necessários testes de usabilidade, publicação e outros cenários descritos em [qualidade.md](docs/qualidade.md).

## Publicação

Provisionar PostgreSQL e API Node em serviços compatíveis e publicar o conteúdo de `web/dist` em hospedagem estática. Configurar `DATABASE_URL`, `JWT_SECRET`, `PORT` e `CLIENT_ORIGIN` na API; gerar o front com `VITE_API_URL=https://URL-DA-API` para uma API em outra origem. Executar esquema e seed conscientemente no ambiente de demonstração. Usar HTTPS, credenciais exclusivas e proteção adequada do banco. A equipe deve testar URLs, CORS e persistência após o deploy. Nenhum deploy foi realizado por este projeto automaticamente.

## Documentação

- [Dossiê e ERS propostos](docs/dossie.md)
- [API e exemplos](docs/api.md)
- [Plano de testes e evidências pendentes](docs/qualidade.md)
- [Gestão, pesquisa e apresentação](docs/gestao.md)
- [Roteiro de slides](docs/apresentacao.md)
- [Manual de uso](docs/manual.md)
- [Usuários de teste](docs/usuarios-de-teste.md)
- [Coleção Insomnia](docs/insomnia.json)

As informações de equipe, entrevistas, aprovações, Scrum, Trello, commits e resultados de testes devem ser preenchidas com evidências verdadeiras. Dados do seed são fictícios.
