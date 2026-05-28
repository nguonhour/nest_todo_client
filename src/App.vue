<template>
  <div class="app-container">
    <header class="app-header">
      <h1>📝 Todo List</h1>
      <p>Powered by Hasura GraphQL</p>
    </header>

    <main class="app-main">
      <AddTodo />

      <section class="todos-section">
        <h3>Pending Tasks:</h3>
        <TodoLists status="pending" />
      </section>

      <section class="todos-section">
        <h3>Completed Tasks:</h3>
        <TodoLists status="completed" />
      </section>

      <footer class="app-footer">
        <span
          >You have <strong>{{ activeTodosCount }}</strong> tasks pending</span
        >
      </footer>
    </main>
  </div>
</template>

<script>
import { mapState } from "pinia";
import AddTodo from "./components/AddTodo.vue";
import TodoLists from "./components/TodoList.vue";
import { useTodoStore } from "@/stores/todo.store";

export default {
  name: "App",
  components: {
    AddTodo,
    TodoLists,
  },
  setup() {
    const store = useTodoStore();
    return { store };
  },
  computed: {
    ...mapState(useTodoStore, ["todos"]),
    activeTodosCount() {
      return this.todos.filter((todo) => !todo.is_done).length;
    },
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu",
    "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 2rem 1rem;
}

.app-container {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 1rem;
  text-align: center;
}

.app-header h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.app-header p {
  font-size: 0.9rem;
  opacity: 0.9;
}

.app-main {
  padding: 2rem 1rem;
}

.todos-section {
  margin-bottom: 2rem;
}

.todos-section h3 {
  color: #333;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.app-footer {
  background: #f5f5f5;
  padding: 1rem;
  text-align: center;
  color: #666;
  border-radius: 0.5rem;
  font-size: 0.9rem;
}
</style>
