## *SENAI VALINHOS  /  EDIÇÃO 2026*

# Desafio Tech Da dor ao código

## **Técnico em Desenvolvimento de Sistemas**

Uma equipe. Uma dor real. Uma solução tecnológica que funciona.

O desafio é atuar como uma equipe de desenvolvimento de software: investigar um problema, conversar com usuários, planejar, construir, testar e apresentar um produto digital completo. O tema é escolhido pelo grupo; a solução não vem pronta.

## **O que deverá ser entregue**

Sistema fullstack funcional, banco de dados, documentação técnica e de produto, evidências de colaboração, testes, publicação e exposição na feira. Aplicativo mobile é uma extensão opcional.

## **Organização proposta**

Equipes de 5 a 6 integrantes • Nota de 0 a 100 • Tema validado pelo professor. Feira prevista: segunda-feira, 07/12/2026, das 13h às 16h, no SENAI Valinhos.

## **Princípio central**

Não basta cadastrar, listar, editar e excluir registros. O sistema precisa resolver um fluxo real de trabalho e demonstrar valor para quem o utiliza.

## *01 / CATÁLOGO*

# **Escolha sua dor**

Cada equipe escolhe um tema. As sugestões de funcionalidades são pontos de partida, não requisitos fechados. A equipe deve validar a necessidade antes de definir a solução.

## **01  Achados e perdidos**

Dor: Objetos desaparecem na escola e não existe um processo confiável de devolução.  
Possibilidades: Registro de achados, solicitação de retirada e confirmação de entrega.

## **02  Cantina inteligente**

Dor: Filas consomem o intervalo e dificultam o planejamento de pedidos.  
Possibilidades: Cardápio, pedido antecipado e acompanhamento de preparo.

## **03  Help desk escolar**

Dor: Chamados de TI se perdem em conversas e não há histórico de atendimento.  
Possibilidades: Abertura, prioridade, atribuição e encerramento de chamados.

## **04  Organização acadêmica**

Dor: Estudantes perdem prazos e não conseguem organizar atividades.  
Possibilidades: Agenda, tarefas, categorias e acompanhamento de conclusão.

## **05  Rede de doações**

Dor: Instituições e doadores têm dificuldade em conectar necessidades e ofertas.  
Possibilidades: Campanhas, ofertas, reserva e confirmação de entrega.

## *01 / CATÁLOGO • CONTINUAÇÃO*

# **Mais desafios**

Escolha pelo impacto, acesso a usuários e viabilidade técnica.

## **06  Agenda de serviços**

Dor: Pequenos negócios sofrem com conflitos de horários e faltas.  
Possibilidades: Disponibilidade, agendamento, cancelamento e histórico.

## **07  Manutenção escolar**

Dor: Problemas de infraestrutura não são acompanhados até a resolução.  
Possibilidades: Solicitações, localização, responsáveis e status.

## **08  Estoque de pequenos negócios**

Dor: Faltas de produtos e registros manuais prejudicam decisões.  
Possibilidades: Entradas, saídas, estoque mínimo e histórico.

## **09  Esporte e comunidade**

Dor: Organizadores têm dificuldade em reunir participantes e reservar atividades.  
Possibilidades: Eventos, inscrições, vagas e confirmação de presença.

## **10  Empréstimo de equipamentos**

Dor: Materiais compartilhados somem ou retornam com atraso.  
Possibilidades: Reserva, retirada, devolução e disponibilidade.

## *01 / CATÁLOGO • CONTINUAÇÃO*

# **Mais desafios**

Escolha pelo impacto, acesso a usuários e viabilidade técnica.

## **11  Acessibilidade no campus**

Dor: Usuários não encontram informações sobre barreiras e recursos acessíveis.  
Possibilidades: Mapa ou catálogo de locais, relatos e acompanhamento de melhorias.

## **12  Desperdício de alimentos**

Dor: Excedentes não são identificados ou destinados a tempo.  
Possibilidades: Registro de excedentes, validade, destinação e indicadores.

## **13  Feira de talentos**

Dor: Estudantes têm dificuldade em divulgar projetos e encontrar colaboradores.  
Possibilidades: Portfólios, busca por habilidades e propostas de colaboração.

## **14  Gestão de eventos**

Dor: Inscrições e presença são controladas de forma dispersa.  
Possibilidades: Programação, inscrições, check-in e relatórios.

## **15  Reciclagem e descarte**

Dor: A comunidade não sabe onde descartar materiais corretamente.  
Possibilidades: Pontos de coleta, categorias e registro de ações.

## *02 / DEFINIÇÃO*

# **Da ideia ao escopo**

O tema escolhido deve ser aprovado antes de iniciar a implementação.

## **16  Apoio a ONGs**

Dor: Voluntários e organizações não conseguem coordenar atividades.  
Possibilidades: Oportunidades, inscrições, escalas e confirmação de participação.

## **Ficha de escolha do grupo**

□ Nome da equipe e integrantes

□ Tema escolhido e duas alternativas

□ Público-alvo e contexto do problema

□ Evidências iniciais da dor (observação ou entrevistas)

□ Proposta de solução e diferencial

□ Fluxo principal do MVP e funcionalidades fora do escopo

□ Tecnologias, riscos e divisão inicial de responsabilidades

## **Validação com usuários**

Realizar pelo menos três entrevistas ou observações documentadas, com consentimento quando necessário. Não coletar dados pessoais desnecessários. Apresentar síntese dos achados e justificar as prioridades do MVP.

## **Liberdade com responsabilidade**

O grupo poderá escolher nome, identidade visual, regras de negócio e funcionalidades. Temas repetidos poderão ser autorizados se as propostas forem distintas. Mudanças de escopo devem ser registradas e aprovadas.

## *03 / ENGENHARIA*

# **Requisitos técnicos**

A base obrigatória é um produto web fullstack; o mobile é opcional e não substitui a entrega web.

| Camada | Requisito mínimo |
| :---- | :---- |
| **Front-end** | React \+ Vite, interface responsiva, navegação, formulários, feedback de carregamento, erro e sucesso. |
| **Back-end** | Node.js \+ Express, API REST organizada em MVC ou estrutura equivalente aprovada; validação e tratamento de erros. |
| **Banco** | PostgreSQL, modelo relacional, chaves, relacionamentos, restrições e scripts de criação/seed. |
| **Integração** | Front-end consumindo a API real; sem depender de dados fixos para os fluxos principais. |
| **Segurança** | Autenticação e autorização quando aplicáveis; senhas com hash, variáveis de ambiente, consultas parametrizadas. |
| **Publicação** | Front, API e banco acessíveis em ambiente de demonstração; instruções de execução local. |

## **Mínimo funcional**

Pelo menos três entidades relacionadas, CRUD das entidades pertinentes, busca ou filtros, dois fluxos de negócio além do CRUD, validação de entradas e estados consistentes. Exemplo: reservar um equipamento indisponível deve ser impedido pelo servidor.

## **Aplicativo opcional**

React Native \+ Expo, consumindo a mesma API e banco. Priorizar um fluxo útil em mobilidade, como registrar ocorrência ou consultar pedido. Entregar código, instruções e demonstração em dispositivo ou emulador. PWA pode ser proposta como alternativa, mediante aprovação.

## *04 / PROCESSO*

# **Roteiro de desenvolvimento**

Etapas de referência para organização do trabalho, ajustadas pelo professor ao prazo disponível. A feira está prevista para 07/12/2026, das 13h às 16h.

| Etapa | Marco / evidência |
| :---- | :---- |
| **1** | Escolha do tema, equipe e plano de investigação. |
| **2** | Entrevistas, diagnóstico, público-alvo e proposta de valor. |
| **3** | Requisitos, regras de negócio, histórias e critérios de aceite. |
| **4** | Protótipo navegável, validação e modelo de dados. |
| **5** | Arquitetura, repositório, backlog e primeira API. |
| **6** | Persistência, rotas e testes de API. |
| **7** | Interface web e integração dos fluxos principais. |
| **8** | Autorização quando necessária, validações e regras. |
| **9** | Conclusão do MVP e app opcional, se aprovado. |
| **10** | Testes de integração, usabilidade e correções. |
| **11** | Deploy, documentação final e ensaio da apresentação. |
| **12** | Entrega final e exposição na feira de projetos. |

## **Gestão ágil e GitHub**

Scrum e Trello são obrigatórios. Manter backlog priorizado, sprints, cartões com responsáveis, critérios de aceite e evidências. Registrar reuniões, impedimentos, revisão e retrospectiva.

GitHub compartilhado obrigatório: todos os integrantes devem realizar commits significativos, com autoria própria e ao longo do projeto. A colaboração é responsabilidade de todos, independentemente do papel definido. Consulte as regras detalhadas a seguir.

## *04 / PROCESSO • EQUIPE*

# **Papéis e responsabilidade coletiva**

Cada equipe terá obrigatoriamente 5 a 6 integrantes. Registrar nomes, contas GitHub, papéis principais, responsabilidades e substitutos no Trello e no dossiê.

## **Product Owner (PO)**

Organiza prioridades, valida requisitos e critérios de aceite, representa as necessidades dos usuários.

## **Scrum Master**

Facilita reuniões, acompanha impedimentos e ajuda a equipe a melhorar seu processo.

## **Front-end e UX/UI**

Implementa interfaces, protótipos, responsividade e integração com a API.

## **Back-end e API**

Implementa rotas, regras de negócio, validações, segurança e integração com dados.

## **Banco de dados e integração**

Modela dados, mantém scripts SQL, persistência, integração e apoio ao deploy.

## **Qualidade e documentação**

Coordena testes, evidências, documentação e revisão dos entregáveis.

Em equipes de cinco, combinar duas responsabilidades. PO e Scrum Master também participam das entregas técnicas. Os papéis são referências de organização, não limites de atuação. Todos devem ajudar colegas, revisar código, testar, documentar e assumir tarefas quando necessário. Ninguém pode ficar apenas observando ou limitar-se a apresentar o projeto.

## *04 / PROCESSO • COLABORAÇÃO*

# **Scrum, Trello e GitHub**

## **Scrum obrigatório**

Definir objetivo do produto e de cada sprint. Realizar planejamento, reunião diária nos dias de trabalho, revisão do incremento e retrospectiva. Registrar data, participantes, decisões, impedimentos e ações de melhoria. Adaptar a duração das sprints ao prazo da feira.

## **Trello obrigatório**

Criar um quadro compartilhado com todos os integrantes e acesso ao professor. Listas mínimas: Backlog, A fazer, Em andamento, Em revisão/teste e Concluído. Cada cartão deve conter ID, descrição, responsável, colaboradores, prazo, critérios de aceite, evidência e vínculo com requisito ou commit. Atualizar o quadro durante o trabalho, não apenas na entrega.

## **GitHub obrigatório**

Usar um repositório compartilhado (ou repositórios integrados, quando justificado). Todos devem ter acesso e realizar commits com sua própria conta e autoria configurada corretamente. Utilizar branches por tarefa, pull requests e revisão por colegas. Manter a branch principal executável e registrar as contribuições ao longo das sprints.

## **Qualidade das contribuições**

Cada integrante deve possuir commits próprios com alterações relevantes de código, testes ou artefatos técnicos, além de participação no desenvolvimento. Commits vazios, comentários sem finalidade, alterações cosméticas repetitivas ou fragmentação artificial para aumentar a contagem não serão considerados e poderão reduzir a nota individual. Não usar a conta de outro colega. Não há mínimo numérico fixado: serão avaliadas relevância, frequência e autoria.

## **Ajuda mútua**

Se um colega estiver bloqueado, a equipe deve ajudá-lo, mesmo que a tarefa pertença a outro papel. Registrar colaboração, revisão e programação em dupla nos cartões e, quando pertinente, na autoria compartilhada do commit. Todos precisam entender o fluxo principal do sistema.

## *04 / PROCESSO • ENTREGÁVEIS*

# **Checklist obrigatório de entrega**

O líder reúne os links e arquivos; todos conferem os entregáveis e o acesso do professor antes da feira.

## **01 — Equipe e gestão**

Ficha do tema, integrantes, papéis, responsabilidades, quadro Trello compartilhado, backlog, sprints, registros das reuniões, revisões e retrospectivas.

## **02 — GitHub**

Link do repositório, código completo, README, .env.example, scripts SQL, histórico de commits de todos, branches e pull requests com evidências de revisão.

## **03 — Requisitos e documentação**

Dossiê PDF e editável, pesquisa, ERS (RF, RNF, RN), histórias e critérios de aceite, diagramas, DER, dicionário de dados, arquitetura e rastreabilidade.

## **04 — Produto e interface**

Protótipo, sistema web fullstack funcional, API REST, PostgreSQL, regras de negócio, integração e link do deploy.

## **05 — API e qualidade**

Documentação das rotas, coleção Insomnia exportada, casos de teste, resultados, evidências de usabilidade e correções.

## **06 — Manual e exposição**

Manual ilustrado do usuário, slides ou material visual, demonstração preparada, dados fictícios e plano de contingência.

## **07 — Participação individual**

Registro por integrante: tarefas, links dos commits e pull requests, cartões Trello, contribuições técnicas, ajuda prestada e participação nas reuniões e na feira.

## **08 — Mobile (se desenvolvido)**

Código, instruções de instalação, documentação e demonstração integrada à API.

## *05 / DOCUMENTAÇÃO*

# **Dossiê de entregáveis**

A documentação deve permitir que outra equipe compreenda, execute e mantenha a solução.

## **Documento de produto**

Contexto, problema, público, pesquisa, proposta de valor, objetivos, escopo, requisitos funcionais e não funcionais, regras de negócio e critérios de aceite.

## **UX/UI**

Fluxo de navegação, wireframes ou protótipo, identidade visual e evidências da validação com usuários.

## **Arquitetura e dados**

Diagrama de componentes, DER, dicionário de dados, scripts SQL e justificativa das decisões técnicas.

## **API**

Rotas, métodos HTTP, parâmetros, exemplos de requisição e resposta, status, erros e autenticação. Entregar documentação e coleção exportada do Insomnia ou equivalente, sem segredos.

## **README e manual**

Descrição, pré-requisitos, instalação, variáveis de ambiente (.env.example), execução, banco, testes, URLs, credenciais fictícias de demonstração e manual de uso.

## **Gestão e qualidade**

Backlog e quadro Trello, histórico de sprints e reuniões Scrum, matriz de responsabilidades, evidências individuais no GitHub, matriz de testes, defeitos corrigidos, resultados de usabilidade e limitações.

## **Pacote final**

Links do GitHub compartilhado, Trello, aplicação publicada, documentação, protótipo e slides. Vídeo opcional. Incluir código e instruções do app quando houver.

## *05 / DOCUMENTAÇÃO • REQUISITOS*

# **Especificação obrigatória de requisitos**

Antes de programar, cada equipe deverá entregar a especificação de requisitos de software (ERS), validada pelo professor. O documento será atualizado quando houver mudanças de escopo.

## **Requisitos funcionais (RF)**

Descrevem o que o sistema deve fazer. Mínimo proposto: 10 requisitos funcionais relevantes, identificados por código, com ator, descrição, prioridade e critério de aceite. Evitar contar telas ou operações triviais apenas para atingir a quantidade.

| ID / ator | Requisito | Critério de aceite |
| :---- | :---- | :---- |
| **RF01 / Usuário** | Solicitar reserva de equipamento disponível. | Reserva registrada e exibida na consulta. |
| **RF02 / Responsável** | Confirmar devolução. | Status atualizado e equipamento liberado. |

## **Requisitos não funcionais (RNF)**

Descrevem como o sistema deve operar. Mínimo proposto: 5 requisitos verificáveis, cobrindo segurança, usabilidade, desempenho, acessibilidade e confiabilidade.

| ID | Requisito | Verificação |
| :---- | :---- | :---- |
| **RNF01** | Interface utilizável em largura de 360 px. | Testar sem rolagem horizontal indevida. |
| **RNF02** | Não armazenar senhas em texto puro, caso haja login. | Inspecionar banco e implementação. |

## **Regras de negócio (RN)**

Mínimo proposto: 5 regras específicas do domínio, com condições e consequências. Exemplo: RN01 — um equipamento indisponível não pode receber nova reserva. A API deve impedir a operação, mesmo que a interface permita a tentativa.

## *05 / DOCUMENTAÇÃO • MODELAGEM*

# **Da necessidade à implementação**

## **Histórias de usuário e critérios de aceite**

Para os principais fluxos, escrever: Como \[perfil\], quero \[ação\], para \[benefício\]. Definir cenários de aceite, incluindo sucesso e falha. Exemplo: como estudante, quero reservar um equipamento para garantir sua disponibilidade. Dado um equipamento indisponível, quando solicitar reserva, então o sistema deve rejeitar a solicitação e informar o motivo.

## **Modelagem obrigatória**

Entregar diagrama de casos de uso com atores e funcionalidades; fluxograma ou diagrama de atividades do processo principal; DER com cardinalidades e chaves; dicionário de dados com tipos, restrições e descrição; diagrama de arquitetura mostrando interface, API e banco de dados. Todos devem refletir a versão implementada.

## **Matriz de rastreabilidade**

Relacionar requisitos, regras, implementação e testes. Atualizar a situação de cada requisito: planejado, em desenvolvimento, implementado, validado ou fora do escopo aprovado.

| Requisito / regra | Implementação | Teste |
| :---- | :---- | :---- |
| **RF01 / RN01** | POST /reservas | T01: reserva válida; T02: indisponível |
| **RF02** | PUT /reservas/:id/devolucao | T03: devolução confirmada |

## **Controle de mudanças**

Registrar data, requisito afetado, motivo, impacto, responsável e aprovação do professor. A equipe pode negociar escopo, mas não eliminar exigências sem autorização.

## **Importante**

Os exemplos usam empréstimo de equipamentos apenas para ilustrar o formato. Cada equipe deverá produzir seus próprios requisitos, coerentes com a dor escolhida e com as evidências de pesquisa.

## *05 / DOCUMENTAÇÃO • ENTREGA*

# **Estrutura do dossiê final**

Entregar um documento principal em PDF, acompanhado dos arquivos editáveis e links complementares. A documentação deverá estar organizada, versionada e disponível ao professor. Sugestão: pasta docs/ no GitHub, sem informações pessoais ou credenciais.

| Seção obrigatória | Conteúdo esperado |
| :---- | :---- |
| **1\. Identificação** | Capa SENAI Valinhos, curso, tema, equipe, turma, professor, ano e sumário. |
| **2\. Diagnóstico** | Problema, justificativa, objetivos, público-alvo, evidências de investigação. |
| **3\. Especificação** | Escopo e exclusões, RF, RNF, RN, histórias, aceite e rastreabilidade. |
| **4\. Projeto** | Casos de uso, fluxos, protótipos, DER, dicionário e arquitetura. |
| **5\. Desenvolvimento** | Tecnologias, organização MVC, decisões, scripts SQL e documentação REST/Insomnia. |
| **6\. Gestão** | Backlog, Trello, registros Scrum, matriz de responsabilidades, evidências individuais e mudanças. |
| **7\. Qualidade** | Plano de testes, resultados, evidências, defeitos e validação com usuários. |
| **8\. Operação** | README, instalação, configuração, deploy e manual do usuário com imagens. |
| **9\. Encerramento** | Resultados, limitações, melhorias futuras, referências e links. |

## **Conferência antes da feira**

Verificar se cada requisito aprovado possui evidência de implementação ou justificativa de pendência; se os diagramas correspondem ao código; e se um terceiro consegue executar o projeto seguindo o README. Se houver app, documentar instalação, telas, permissões e integração com a API.

## *06 / QUALIDADE*

# **Testar antes de entregar**

O sistema deve funcionar em situações normais e também quando algo dá errado.

## **Plano mínimo de testes**

Registrar pelo menos dez casos relevantes, incluindo fluxos felizes, entradas inválidas, registros inexistentes, violações de regras, permissões (quando aplicáveis) e persistência. Realizar testes de usabilidade com pelo menos três participantes e registrar melhorias.

| Caso | Ação | Resultado esperado |
| :---- | :---- | :---- |
| **T01** | Cadastrar com dados válidos | Registro persistido e feedback de sucesso. |
| **T02** | Enviar campo obrigatório vazio | Erro claro; nenhum registro inválido. |
| **T03** | Buscar ID inexistente | Resposta adequada, sem travar. |
| **T04** | Violar regra de negócio | Operação bloqueada pelo servidor. |

Acrescentar resultado obtido, status (passou/falhou), evidência e responsável a cada caso. Reexecutar testes após correções.

## **Uso responsável de IA**

É permitido usar IA para pesquisa, revisão, código e prototipação. Registrar usos relevantes, verificar resultados e compreender todo código entregue. Não enviar dados pessoais, chaves ou senhas a ferramentas externas. Código que o grupo não consegue explicar poderá reduzir a nota individual.

## **Pronto para produção?**

Verificar responsividade, mensagens de erro, navegação, acessibilidade básica, autorização, proteção de credenciais, funcionamento do deploy e instruções de instalação. Usar dados fictícios para a demonstração.

## *07 / FEIRA DE PROJETOS*

# **Apresentação na feira**

Previsão: segunda-feira, 7 de dezembro de 2026, das 13h às 16h, no SENAI Valinhos. Formato de exposição e demonstração aos visitantes, sem banca examinadora.

| Tempo de referência | Conteúdo |
| :---- | :---- |
| **2 min** | Dor, público-alvo e evidências da pesquisa. |
| **2 min** | Solução proposta, MVP e diferencial. |
| **6 min** | Demonstração ao vivo dos fluxos principais. |
| **3 min** | Arquitetura, banco, API, testes e decisões. |
| **2 min** | Resultados, limitações, próximos passos. |
| **5 min** | Perguntas dos visitantes e esclarecimentos técnicos. |

## **Roteiro de apresentação**

Capa e equipe; problema; evidências; solução; jornada do usuário; arquitetura; demonstração; resultados de testes; colaboração; conclusões e próximos passos.

## **Organização da exposição**

Todos os integrantes devem participar, receber os visitantes e explicar a dor, a solução e seu funcionamento. Manter o sistema pronto para demonstrações durante a feira, com dados fictícios, documentação acessível e plano de contingência para falhas de internet.

## **Entrega final**

O líder envia o pacote de links conforme checklist obrigatório. Todos conferem o acesso, possuem commits próprios e devem conseguir executar e apresentar o projeto. Repositórios públicos apenas sem informações privadas; se privados, conceder acesso ao professor.

## *08 / AVALIAÇÃO*

# **Critérios de avaliação**

Proposta de rubrica de 100 pontos: 80 coletivos e 20 individuais. O aplicativo opcional não é condição para obter nota máxima.

| Critério coletivo | Pts |
| :---- | :---- |
| **Investigação da dor e validação do escopo** | 10 |
| **UX/UI e acessibilidade básica** | 10 |
| **Front-end e integração funcional** | 15 |
| **Back-end, API, banco e regras de negócio** | 20 |
| **Testes, segurança e qualidade** | 10 |
| **Documentação (ERS, diagramas e dossiê), gestão e publicação** | 10 |
| **Apresentação e demonstração coletiva** | 5 |
| **Critério individual** | Pts |
| **Contribuições reais: commits próprios, Trello, Scrum e ajuda mútua** | 10 |
| **Domínio técnico e participação individual na feira** | 10 |
| **TOTAL** | 100 |

Cada critério recebe de 0 a 100% de seu peso: inexistente (0%), inicial (25%), parcial (50%), adequado (75%) ou completo e comprovado (100%). A nota individual corresponde à soma da nota coletiva e dos pontos individuais.

## **Checklist de entrega**

□ Sistema web, API e banco integrados  
□ GitHub compartilhado com commits de todos   □ Trello e registros Scrum  
□ Papéis e responsabilidades   □ Evidências individuais de colaboração  
□ Documentação, ERS, diagramas e rastreabilidade   □ Testes e evidências  
□ Deploy   □ Slides e material de exposição   □ App, se desenvolvido  
□ Dossiê PDF e arquivos editáveis   □ Checklist detalhado conferido

## **Mensagem final**

O sucesso do projeto não é medido pela quantidade de telas, tecnologias ou linhas de código, mas pela capacidade de resolver uma dor real com uma solução funcional, compreensível e sustentável.