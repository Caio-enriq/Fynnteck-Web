# DOCUMENTO DE ESPECIFICAÇÃO DE REQUISITOS DE SOFTWARE
**Projeto:** FinTrack — Sistema de Gestão Financeira Pessoal Inteligente  
**Disciplina:** Engenharia de Requisitos  
**Professor:** Sérgio Haddad  

---

## 1. Personas

### Persona 1: Rafael Mendes (Usuário Primário - Mobile e Web)
*   **Perfil**: 28 anos, analista de sistemas júnior. Renda estável, mas tem dificuldade em manter controle sobre pequenos gastos diários (alimentação fora de casa, transporte por aplicativo e assinaturas de streaming).
*   **Comportamento**: Extremamente conectado, prefere usar o smartphone para tarefas cotidianas rápidas, mas utiliza o notebook para planejamento mensal ou quando precisa analisar relatórios mais densos.
*   **Dores/Necessidades**: "Eu acabo esquecendo de registrar meus gastos diários porque a maioria dos aplicativos pede muitas informações logo na entrada. Preciso de algo rápido e que me avise de forma clara quando eu estiver chegando perto de estourar meu limite de lazer e alimentação antes do fim do mês."

---

## 2. Jornada do Usuário

### Jornada de Cadastro Rápido de Despesa e Verificação de Alerta (Mobile)
1.  **Contexto**: Rafael acaba de pagar um almoço de R$ 45,00 no cartão de débito.
2.  **Passo 1 (Acesso)**: Rafael abre o FinTrack no seu smartphone. A tela do Dashboard carrega instantaneamente mostrando o resumo do mês.
3.  **Passo 2 (Ação)**: Ele toca no botão de ação rápida "+" na barra de navegação inferior.
4.  **Passo 3 (Inserção)**: A página de cadastro de despesa abre. Rafael digita o valor `45,00`, escolhe a categoria `Alimentação`, seleciona o método de pagamento `Débito` e digita a descrição `Almoço Executivo`.
5.  **Passo 4 (Feedback)**: Ele clica em "Adicionar Despesa". Um banner de sucesso é exibido e a transação é processada.
6.  **Passo 5 (Alerta)**: Ao retornar ao Dashboard, o card da categoria `Alimentação` mostra uma barra de progresso em vermelho. Rafael recebe um alerta visual crítico na tela pois o total acumulado na categoria atingiu `92%` do limite orçamentário configurado de R$ 500,00.

---

## 3. Features (Funcionalidades)

### [FEAT-01] Módulo de Registro de Despesas (CRUD)
Descrição simplificada das operações de inclusão, alteração e exclusão de transações financeiras.

### [FEAT-02] Painel de Controle de Limites e Alertas
Mapeamento gráfico de consumo de limites por categoria com aviso visual de faixas críticas.

### [FEAT-03] Dashboard Multiplataforma
Visualização analítica adaptada para celular (foco operacional rápido) e computador (foco estratégico/gráficos comparativos).

### [FEAT-04] Exportação Simplificada
Serviço local de compilação de dados transacionados e download em planilhas CSV organizadas.

---

## 4. Histórias de Usuário & Critérios de Aceite

### US-01: Registro de Despesa Rápido (Mobile)
> **Como** Rafael (Persona 1),  
> **Quero** cadastrar uma nova despesa preenchendo apenas valor, categoria e método de pagamento,  
> **Para** que eu registre meus gastos no exato momento da compra com o mínimo de cliques possível.

*   **Critérios de Aceite**:
    *   **CA 1.1**: O valor da despesa deve ser um número positivo maior que zero.
    *   **CA 1.2**: O sistema deve permitir a seleção de categorias e métodos cadastrados previamente por meio de listas suspensas.
    *   **CA 1.3**: Ao salvar, o sistema deve registrar a data atual automaticamente caso o usuário não selecione outra.
    *   **CA 1.4**: O sistema deve recalcular instantaneamente os acumulados das categorias e atualizar a tela anterior.

### US-02: Edição e Exclusão Segura
> **Como** usuário do sistema,  
> **Quero** poder editar os detalhes de uma transação existente ou apagá-la,  
> **Para** corrigir erros de digitação ou compras canceladas.

*   **Critérios de Aceite**:
    *   **CA 2.1**: A página de edição deve receber o ID da despesa via rota/parâmetro URL e carregar os dados originais nos campos de input.
    *   **CA 2.2**: O botão de exclusão deve disparar um modal de confirmação antes de apagar permanentemente o registro.
    *   **CA 2.3**: Após edição ou exclusão bem-sucedida, o sistema deve recalcular todos os saldos e limites relacionados.

### US-03: Alerta Visual de Limite
> **Como** usuário do sistema,  
> **Quero** que os indicadores visuais das categorias mudem de cor conforme o consumo do meu limite,  
> **Para** que eu reconheça visualmente e de forma imediata o status da minha saúde financeira.

*   **Critérios de Aceite**:
    *   **CA 3.1**: Gastos totais da categoria abaixo de 70% do limite configurado devem mostrar status verde ("Normal").
    *   **CA 3.2**: Gastos entre 70% (inclusive) e 90% do limite devem mostrar status laranja ("Atenção").
    *   **CA 3.3**: Gastos de 90% (inclusive) ou mais do limite devem mostrar status vermelho ("Crítico").

---

## 5. Especificação Técnica de Requisitos de Software

### 5.1. Requisitos Funcionais (RF)

| ID | Nome do Requisito | Descrição |
|---|---|---|
| **RF-01** | Centralização de Estado | O sistema deve gerenciar todas as transações, categorias, alertas e métodos através de um Contexto React global (`AppContext`). |
| **RF-02** | Filtro de Transações | O painel web deve permitir a filtragem em tempo real de transações recentes através de busca textual por descrição ou categoria. |
| **RF-03** | Cadastro de Categorias | O usuário deve ser capaz de criar novas categorias financeiras informando nome, ícone e cor personalizada. |
| **RF-04** | Ajuste Inline de Limites | A tela de configurações web deve permitir a edição numérica inline dos limites de categoria, disparando recomputação imediata de status. |
| **RF-05** | Exportação para CSV | O sistema deve compilar os dados da memória, converter em string no formato CSV separado por vírgulas com codificação UTF-8 e iniciar o download do arquivo automaticamente. |
| **RF-06** | Reset de Fábrica | O sistema deve disponibilizar um botão para limpar todos os dados do `localStorage` e restaurar os mocks padrão. |

### 5.2. Regras de Negócio (RN)

*   **RN-01 (Saldo Restante)**: O cálculo do saldo restante no Dashboard Web deve ser computado subtraindo o total das despesas reais cadastradas de um teto padrão mensal de R$ 4.000,00. O saldo restante nunca deve exibir valores negativos; caso a despesa exceda o teto, o saldo deve travar em R$ 0,00.
*   **RN-02 (Cálculo de Consumo de Limite)**: A porcentagem de consumo da categoria $C$ é dada por:
    $$Pct = \left( \frac{\text{Total Gasto em } C}{\text{Limite de } C} \right) \times 100$$
    O valor deve ser arredondado para o inteiro mais próximo.
*   **RN-03 (Vinculação de Alerta de Nova Categoria)**: Ao criar uma nova categoria, o sistema deve gerar automaticamente um registro de alerta orçamentário correspondente associado a essa categoria, com um limite padrão inicial configurado para R$ 500,00.

### 5.3. Requisitos de Qualidade (RQ - Não Funcionais)

*   **RQ-01 (Arquitetura Front-End)**: O software deve ser implementado usando React com TypeScript de tipagem estrita para evitar falhas em tempo de execução.
*   **RQ-02 (Persistência Offline-First)**: A aplicação não deve depender de conexão com banco de dados remoto em nuvem para seu fluxo básico, devendo ler e persistir dados localmente utilizando a API `window.localStorage`.
*   **RQ-03 (Compatibilidade Multiplataforma)**: O design deve se comportar perfeitamente tanto em visões mobile (resolução lógica de 390x844px) quanto em painéis web desktop (resolução lógica de 1440x900px) sem quebras de layout.

### 5.4. Restrições de Projeto (RP)

*   **RP-01 (Uso de CSS Vanilla)**: Para garantir a consistência das animações de transição personalizadas dos toggles e modais, toda a estilização deve ser feita utilizando CSS puro de forma modular, sem uso de bibliotecas utilitárias de terceiros (como Tailwind CSS).
*   **RP-02 (Sem Dependência de Servidor)**: Toda a regra de negócio de recomputação de gráficos (Donut, Area, Bar) deve rodar do lado do cliente utilizando a biblioteca `Recharts`.
