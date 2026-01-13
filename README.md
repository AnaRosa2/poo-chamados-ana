# Sistema de Chamados — Módulo 02 ADS

Projeto desenvolvido como **atividade acadêmica** da disciplina de **Programação Orientada a Objetos**, a partir de um **código base fornecido pelo professor Iallen Gábio**, com implementações realizadas pela estudante conforme os critérios da atividade.

---

## 📌 Visão Geral
Sistema didático para gerenciamento simples de chamados de suporte técnico, permitindo:
- abrir chamados
- listar chamados
- marcar chamados como atendidos

O projeto utiliza **Programação Orientada a Objetos**, com organização em camadas e uso de **interfaces**, reforçando conceitos vistos em aula.

---

## 🧱 Arquitetura

O sistema está estruturado em camadas:

### 🔹 Modelo
Entidades e contratos de persistência.
- `Chamado`: representa um registro de suporte com `status`, `solicitante` e `descricao`
- `ICallRepository`: contrato de persistência
- `MemoryCallRepository`: repositório em memória (**implementado pela aluna**)

### 🔹 Funcionalidade
Responsável pelas regras de negócio.
- `ICallController`
- `CallController`

### 🔹 UI
Responsável pela interação com o usuário.
- `ICallUI`
- `TextCallUI`: interface textual via `prompt` e `alert`
  - Implementação das opções de **listagem** e **marcação de chamado como concluído**

### 🔹 Bootstrap
- `index.ts`: instancia repositório, controlador e interface, iniciando o sistema

---

## ⚙️ Funcionalidades Implementadas

- 📌 Abertura de chamado com nome do solicitante e descrição do problema
- 📋 Listagem de chamados cadastrados
- ✅ Marcação de chamado como concluído
- 🚪 Encerramento do sistema

Os chamados são armazenados apenas **em memória**, durante a execução do programa.

---

## ▶️ Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)

### Execução
```bash
npm install
npm start
```
A interação com o sistema ocorre por meio de janelas de prompt e alert no navegador.

### 📝 Observações

- Projeto com finalidade didática
- Não utiliza banco de dados
- Foco em organização de código, uso de interfaces e separação de responsabilidades

### Estudante
- Ana Rosa Pereira Chaves

Atividade acadêmica — ADS

