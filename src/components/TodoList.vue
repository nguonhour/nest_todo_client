<template>
  <div class="todo-list-container">
    <div v-if="todoStore.loading" class="loading">Loading todos...</div>
    <div v-if="todoStore.error" class="error">{{ todoStore.error }}</div>

    <ul class="todoLists" v-if="!todoStore.loading">
      <template v-if="status === 'completed'">
        <TodoItem v-for="todo of doneTodos" :key="todo.id" :todo="todo" />
      </template>
      <template v-else>
        <TodoItem v-for="todo of activeTodos" :key="todo.id" :todo="todo" />
      </template>

      <li v-if="displayedTodos.length === 0" class="empty">No todos here</li>
    </ul>
  </div>
</template>

<script>
import { mapState } from "pinia";
import TodoItem from "./TodoItem.vue";
import { useTodoStore } from "@/stores/todo.store";
import { onMounted } from "vue";

export default {
  name: "TodoList",
  props: {
    status: {
      type: String,
      default: "pending", // or "completed"
    },
  },
  components: {
    TodoItem,
  },
  setup() {
    const todoStore = useTodoStore();

    onMounted(async () => {
      await todoStore.fetchTodos();
    });

    return { todoStore };
  },
  computed: {
    ...mapState(useTodoStore, ["todos"]),
    activeTodos() {
      return this.todos.filter((todo) => !todo.is_done);
    },
    doneTodos() {
      return this.todos.filter((todo) => todo.is_done);
    },
    displayedTodos() {
      if (this.status === "completed") {
        return this.doneTodos;
      }
      return this.activeTodos;
    },
  },
};
</script>

<style scoped>
.todo-list-container {
  width: 100%;
}

.todoLists {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.empty {
  text-align: center;
  color: #999;
  padding: 2rem;
  font-style: italic;
}

.loading,
.error {
  padding: 1rem;
  border-radius: 0.5rem;
  text-align: center;
  margin: 1rem 0;
}

.loading {
  background: #e3f2fd;
  color: #1976d2;
}

.error {
  background: #ffebee;
  color: #d32f2f;
}
</style>
