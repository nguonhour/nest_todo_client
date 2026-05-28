import { defineStore } from "pinia";
import { ref } from "vue";
import { apolloClient } from "@/apollo/client";
import { GET_TODOS, ADD_TODO, TOGGLE_TODO, DELETE_TODO } from "@/graphql/todos";

export type Todo = {
  id: string;
  title: string;
  is_done: boolean;
  created_at: string;
};

type GetTodosResponse = {
  todos: Todo[];
};

export const useTodoStore = defineStore("todo", () => {
  const todos = ref<Todo[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchTodos() {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await apolloClient.query<GetTodosResponse>({
        query: GET_TODOS,
        fetchPolicy: "network-only",
      });
      if (data) {
        todos.value = data.todos;
      }
    } catch (e: any) {
      error.value = e.message ?? "Failed to load todos";
    } finally {
      loading.value = false;
    }
  }

  async function addTodo(title: string) {
    const clean = title.trim();
    if (!clean) return;

    await apolloClient.mutate<{ insert_todos_one: Todo }>({
      mutation: ADD_TODO,
      variables: { title: clean },
    });

    await fetchTodos();
  }

  async function toggleTodo(todo: Todo) {
    todos.value = todos.value.map((item) =>
      item.id === todo.id ? { ...item, is_done: !item.is_done } : item,
    );

    await apolloClient.mutate<{ update_todos_by_pk: Todo }>({
      mutation: TOGGLE_TODO,
      variables: { id: todo.id, done: !todo.is_done },
    });
  }

  async function deleteTodo(id: string) {
    await apolloClient.mutate({
      mutation: DELETE_TODO,
      variables: { id },
    });
    await fetchTodos();
  }

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
  };
});
