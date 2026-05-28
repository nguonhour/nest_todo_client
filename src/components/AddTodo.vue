<template>
  <div class="add-todo-container">
    <div class="input-field">
      <textarea
        v-model="title"
        @keyup.enter.prevent="addNewTodo"
        placeholder="Enter your new todo"
        class="todo-input"
      ></textarea>
      <button @click="addNewTodo" class="add-btn" :disabled="!title.trim()">
        <i class="uil uil-notes note-icon"></i>
        Add Todo
      </button>
    </div>
    <div v-if="error" class="error-message">{{ error }}</div>
  </div>
</template>

<script>
import { useTodoStore } from "@/stores/todo.store";
import { ref } from "vue";

export default {
  name: "AddTodo",
  setup() {
    const todoStore = useTodoStore();
    const title = ref("");
    const error = ref("");

    const addNewTodo = async () => {
      if (!title.value.trim()) return;

      try {
        error.value = "";
        await todoStore.addTodo(title.value);
        title.value = "";
      } catch (err) {
        error.value = err.message || "Failed to add todo";
      }
    };

    return {
      title,
      error,
      addNewTodo,
    };
  },
};
</script>

<style scoped>
.add-todo-container {
  margin-bottom: 2rem;
}

.input-field {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
}

.todo-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
  font-size: 1rem;
  resize: vertical;
  min-height: 2.5rem;
  font-family: inherit;
}

.todo-input:focus {
  outline: none;
  border-color: #1976d2;
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1);
}

.add-btn {
  padding: 0.75rem 1rem;
  background: #1976d2;
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  white-space: nowrap;
  transition: background 0.3s ease;
}

.add-btn:hover:not(:disabled) {
  background: #1565c0;
}

.add-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.error-message {
  color: #d32f2f;
  font-size: 0.875rem;
  margin-top: 0.5rem;
}
</style>
