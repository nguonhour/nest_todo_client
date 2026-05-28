<template>
  <li
    class="list"
    :class="{ pending: !todo.is_done, completed: todo.is_done }"
    @click="toggleTodo"
  >
    <input type="checkbox" :checked="todo.is_done" />
    <span class="task">{{ todo.title }}</span>
    <button
      @click.stop="deleteTodo"
      class="delete-btn"
      aria-label="Delete todo"
    >
      Delete
    </button>
  </li>
</template>

<script>
import { useTodoStore } from "@/stores/todo.store";

export default {
  name: "TodoItem",
  setup() {
    const todoStore = useTodoStore();
    return { todoStore };
  },
  props: ["todo", "icon"],
  methods: {
    toggleTodo() {
      this.todoStore.toggleTodo(this.todo);
    },
    deleteTodo() {
      this.todoStore.deleteTodo(this.todo.id);
    },
  },
};
</script>

<style scoped>
.list {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  background: white;
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.list:hover {
  background: #f5f5f5;
}

.list.completed {
  opacity: 0.6;
}

.list.completed .task {
  text-decoration: line-through;
  color: #999;
}

.task {
  flex: 1;
}

.delete-btn {
  background: #ff4757;
  border: none;
  border-radius: 999px;
  color: white;
  cursor: pointer;
  font-size: 0.8rem;
  padding: 0.35rem 0.8rem;
}

.delete-btn:hover {
  background: #e8414c;
}

input[type="checkbox"] {
  cursor: pointer;
  width: 1.25rem;
  height: 1.25rem;
}
</style>
