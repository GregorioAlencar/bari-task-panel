# Bari Task Panel

Painel de tarefas desenvolvido como teste técnico, com foco em operações básicas de CRUD, filtros, persistência local e interface responsiva.

## Sobre o projeto

A aplicação permite registrar e acompanhar tarefas do dia a dia em uma interface simples e objetiva. O projeto foi construído com Next.js e TypeScript, utilizando Ant Design como biblioteca de componentes e Tailwind CSS para apoio visual e customização do layout.

## Funcionalidades

- Listagem de tarefas
- Criação de nova tarefa por modal
- Edição de tarefa existente
- Remoção de tarefa com confirmação
- Marcação de tarefa como concluída ou pendente
- Busca por título
- Filtro por status
- Persistência de dados com `localStorage`
- Carregamento inicial com mock de tarefas
- Responsividade para mobile e desktop

## Regras de funcionamento

Ao abrir a página:

- se existirem dados no `localStorage`, eles são utilizados
- caso contrário, o sistema carrega o mock inicial de tarefas

Após qualquer alteração:

- criar
- editar
- excluir
- concluir

os dados são atualizados e persistidos no `localStorage`.

## Tecnologias utilizadas

- Next.js
- TypeScript
- React
- Ant Design
- Tailwind CSS
- Lucide React

## Ambiente

Desenvolvido com:

- Node.js 20.19.1
- npm 11.4.2

## Como rodar o projeto

### 1. Clonar o repositório

git clone https://github.com/GregorioAlencar/bari-task-panel.git

### 2. Instalar dependências

npm install

## Scripts disponíveis

Rodar em desenvolvimento

npm run dev

## A aplicação estará disponível em:

http://localhost:3000/tasks

## Gerar build

npm run build

Executar versão de produção

npm run start

## Estrutura principal do projeto

```bash
app/
  tasks/
    page.tsx

components/
  layout/
  tasks/

lib/
  data/
  hooks/
  types/
