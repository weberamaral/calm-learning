# calm-learning

Start learning CALM specification in Architecture as a Code (AasC)

## 1. Controles para Requisitos Não Funcionais

Documente os requisitos de segurança, desempenho e conformidade usando o recurso de controles do CALM para capturar requisitos não funcionais (RNFs).

| Domain        | Purpose                               | Example Requirements                   |
| ------------- | ------------------------------------- | -------------------------------------- |
| `security`    | Proteção de dados, controle de acesso | Encryption, TLS, authentication        |
| `compliance`  | Conformidade regulatória              | PCI-DSS, GDPR, SOC2                    |
| `performance` | Requisitos não funcionais             | SLAs, limites de taxa, disponibilidade |
| `operational` | Questões de tempo de execução         | Registro, monitoramento, backup        |

## 2. Fluxos de Negócios Modelo

Mapeie os processos de negócio para a arquitetura técnica usando fluxos, conectando a intenção do negócio à implementação.

**Objetivos**

- Rastrear uma capacidade de negócio de ponta a ponta.
- Análise de impacto ("quais serviços estão no meu fluxo de pedidos?").
- Geração de diagramas de sequência para documentação.
- Atribuição de controles de conformidade a um processo específico.

## 3. Registros de decisões de arquitetura de links

Conecte as decisões arquitetônicas à sua arquitetura CALM vinculando as ADRs.

**Estrutura da MADR (Markdown Any Decision Record)**

| Section      | Purpose                                                  |
| ------------ | -------------------------------------------------------- |
| Título       | Breve descrição da decisão                               |
| Status       | Estado atual: Proposto / Aceito / Substituído            |
| Context      | A situação que motivou a decisão                         |
| Decision     | O que foi escolhido e detalhes técnicos principais       |
| Consequences | Resultados positivos, desvantagens, medidas de mitigação |

**ADR Lifecycle**

1. **Proposta** — redigida, em revisão
2. **Aceito** — aprovado e em vigor
3. **Substituído** — substituído por um ADR mais recente (link para o substituto)
