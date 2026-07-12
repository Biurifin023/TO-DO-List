# TO-DO List

Aplicação de lista de tarefas feita em **React + TypeScript**, com o objetivo de reforçar os **fundamentos de Hooks do React**.

O projeto foi construído passo a passo: estado local, passagem de dados entre componentes (props), atualização da lista e persistência no navegador.

---

## Objetivo de aprendizado

Praticar os conceitos básicos de Hooks e o fluxo de dados no React:

- Guardar informações que mudam na tela (`useState`)
- Reagir a mudanças e salvar dados (`useEffect`)
- Subir o estado para o componente pai (*lifting state up*)
- Passar funções e dados pelos filhos via **props**
- Atualizar listas com `.map()`, `.filter()` e spread (`...`)

---

## Funcionalidades

- Adicionar tarefa (botão **Criar** ou tecla **Enter**)
- Aviso do navegador se o campo estiver vazio
- Marcar / desmarcar como concluída
- Editar o texto (clique duplo no título)
- Remover tarefa
- Contadores de tarefas criadas e concluídas
- Mensagem quando a lista está vazia
- Aviso temporário ao remover um item
- Persistência no `localStorage` (as tarefas não somem ao dar F5)

---

## Hooks utilizados

### `useState`

Usado para guardar:

- A lista de tarefas (`tasks`)
- O texto do input de nova tarefa
- Qual tarefa está sendo editada
- Se o aviso de “item removido” está visível

### `useEffect`

Usado para:

- Salvar a lista no `localStorage` sempre que `tasks` muda
- Controlar o tempo de exibição do aviso de remoção (`ItemRemoved`)


## Tecnologias

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
