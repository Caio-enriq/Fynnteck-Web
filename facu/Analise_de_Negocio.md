# DOCUMENTO DE ANÁLISE DE NEGÓCIO (PERSPECTIVA DO CLIENTE)
**Projeto:** FinTrack — Sistema de Gestão Financeira Pessoal Inteligente  
**Disciplina:** Engenharia de Requisitos  
**Professor:** Sérgio Haddad  

---

## 1. Análise Institucional e Funcional

No cenário macroeconômico contemporâneo, a gestão de finanças pessoais tornou-se uma competência essencial para a estabilidade socioeconômica individual e familiar. O advento de cartões de crédito facilitados, compras por impulso impulsionadas pelo comércio eletrônico e a diversidade de meios de pagamento (PIX, cartões, transferências) geram um volume massivo de transações financeiras diárias de difícil rastreamento manual.

O **FinTrack** surge como uma solução de software interativa e de rápida usabilidade, focada na centralização do registro de despesas, controle orçamentário granular por categoria, gerenciamento de limites críticos e apoio cognitivo através de alertas de proximidade de estouro de orçamento. O propósito é oferecer ao usuário (aqui denominado "Cliente" na análise institucional) uma interface transparente e de rápida entrada de dados para que a tarefa de monitoramento financeiro não seja abandonada por complexidade operacional.

---

## 2. Identificação do Problema e Necessidades

Através de rodadas de entrevistas estruturadas com potenciais usuários de planilhas financeiras convencionais, identificou-se os seguintes problemas críticos:

| ID | Nome do Problema | Descrição da Necessidade |
|---|---|---|
| **P-01** | Fricção no lançamento de despesa | O ato de abrir planilhas complexas desmotiva o usuário. Há necessidade de um sistema mobile de preenchimento rápido (Quick Entry). |
| **P-02** | Falta de visibilidade de orçamentos | O usuário gasta por categoria sem saber quanto resta até o final do mês. Há necessidade de progresso visual de gastos por categoria. |
| **P-03** | Falta de alertas preventivos | O usuário só percebe que extrapolou a meta orçamentária no fechamento da fatura. Há necessidade de alertas automáticos em níveis críticos de gastos (70% e 90%). |
| **P-04** | Falta de consolidação multiplataforma | Dificuldade em visualizar dados de forma analítica no celular e registrar dados de forma ágil na web. Há necessidade de sincronização e relatórios estruturados. |

---

## 3. Mapeamento de Processos de Negócio (BPMN)

Abaixo estão mapeados os principais processos de negócio utilizando a notação BPMN (representados através de diagramas Mermaid):

### 3.1. Processo de Registro e Validação de Nova Despesa

```mermaid
graph TD
    Start([Início do Registro]) --> InputData[Inserir Valor, Categoria, Data e Descrição]
    InputData --> Validate{Dados Válidos?}
    Validate -- Não --> ShowError[Exibir Mensagem de Erro no Input]
    ShowError --> InputData
    Validate -- Sim --> SaveData[Persistir Registro e Recalcular Gastos da Categoria]
    SaveData --> CheckLimit{Gasto > Limite Configurado?}
    CheckLimit -- Sim --> TriggerAlert[Disparar Alerta Visual Crítico/Atenção]
    CheckLimit -- Não --> EndProcess([Fim do Registro])
    TriggerAlert --> EndProcess
```

### 3.2. Processo de Configuração e Ajuste de Limites de Orçamento

```mermaid
graph TD
    StartLimit([Início]) --> ViewLimits[Acessar Tela de Limites de Categoria]
    ViewLimits --> InputNewLimit[Alterar Valor de Limite da Categoria]
    InputNewLimit --> Recalculate[Recalcular Porcentagem de Consumo]
    Recalculate --> UpdateStatus[Atualizar Status Visual: Normal / Atenção / Crítico]
    UpdateStatus --> SaveLimit[Persistir Limites no Armazenamento Local]
    SaveLimit --> EndLimit([Fim])
```

---

## 4. Proposta de Solução

A solução proposta é o **FinTrack**, uma aplicação multiplataforma composta por:
1.  **Mobile Interface**: Focada na agilidade do dia a dia, permitindo lançamentos rápidos no fluxo de caixa, gerenciamento de cartões de pagamento, consulta instantânea de saldos e criação de categorias personalizadas na hora da compra.
2.  **Web Dashboard**: Focada no gerenciamento analítico de médio e longo prazo, fornecendo gráficos estendidos de evolução de caixa diária, comparativos de despesas de meses anteriores, gráficos de rosca interativos de distribuição e configurações de segurança e privacidade.

---

## 5. Características da Solução

*   **Rápida Resposta**: Tempo de interação para criação de despesa menor que 5 segundos.
*   **Persistência Descentralizada**: Armazenamento local rápido que garante que os dados do usuário permaneçam sob seu controle imediato, garantindo a privacidade das transações.
*   **Inteligência Visual**: Mudança de cor dinâmica em tempo real nos cards de orçamento com base no consumo do limite (Verde = Normal, Laranja = Atenção, Vermelho = Crítico).

---

## 6. Requisitos de Alto Nível (Perspectiva do Cliente)

### 6.1. Requisitos Funcionais de Negócio (RFN)
*   **RFN-01 (Registro de Despesa)**: O sistema deve permitir ao cliente registrar gastos contendo valor, descrição, data, categoria associada e método de pagamento.
*   **RFN-02 (Controle Orçamentário)**: O sistema deve possibilitar a definição de limites máximos mensais para cada categoria de gasto.
*   **RFN-03 (Notificação Visual)**: O sistema deve notificar o cliente por meio de cores de advertência caso seus gastos ultrapassem 70% ou 90% do limite da categoria.
*   **RFN-04 (Dashboard Analítico)**: O sistema deve apresentar gráficos interativos que mostrem a distribuição das despesas mensais e a evolução diária dos gastos.
*   **RFN-05 (Exportação de Dados)**: O sistema deve possibilitar a exportação das despesas em formatos editáveis comuns (como CSV/Excel).

### 6.2. Requisitos de Qualidade / Não Funcionais (RQN)
*   **RQN-01 (Usabilidade Mobile)**: A interface mobile deve ser intuitiva, simulando um aplicativo nativo para facilitar a digitação rápida no ponto de venda.
*   **RQN-02 (Privacidade)**: Os dados financeiros sensíveis do usuário não devem ser enviados para servidores terceiros sem consentimento explícito.
*   **RQN-03 (Performance)**: O carregamento de gráficos interativos do Dashboard não deve exceder 1 segundo de tempo de resposta.
