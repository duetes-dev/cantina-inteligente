# Roteiro de slides — Entretempo

Material editável para adaptar após a pesquisa e os testes. Não preencher dados ou resultados sem evidência.

## 1. Capa

**Entretempo — Cantina Inteligente**  
Desafio Tech 2026 · SENAI Valinhos  
Equipe, integrantes, turma e professor: **preencher**.

## 2. A dor

Filas podem consumir o intervalo e dificultar a organização da cantina. Público: estudantes e equipe da cantina. Evidências de entrevistas ou observações: **preencher com os achados reais**.

## 3. A proposta

Antecipar o pedido, escolher uma preferência de retirada e acompanhar o preparo. A cantina recebe pedidos e controla produtos e quantidades disponíveis. Não há pagamento online nem garantia de capacidade para o horário.

## 4. Jornada

Estudante: cardápio → sacola → conta → pedido → acompanhamento → retirada.  
Cantina: recebido → em preparo → pronto → entregue.

## 5. Demonstração

Mostrar um pedido com dados fictícios, avançar o preparo na conta da cantina, consultar o status e editar um produto. Ter capturas ou vídeo e ambiente local como contingência.

## 6. Como funciona

React + Vite → API Node.js + Express → PostgreSQL. Transações protegem a reserva e devolução de estoque; preços históricos ficam nos itens do pedido. Senhas têm hash e as rotas administrativas exigem autorização.

## 7. Qualidade e colaboração

Explicar os testes técnicos em [qualidade.md](qualidade.md); apresentar os resultados reais de usabilidade, o quadro Trello e as contribuições individuais no GitHub quando estiverem disponíveis.

## 8. Resultados e próximos passos

Resultados observados na validação: **preencher**. Limitações conhecidas: sem pagamento eletrônico, sem controle de capacidade por horário, sem recuperação de senha e sem notificações push. Melhorias devem ser priorizadas conforme pesquisa e aprovação.
