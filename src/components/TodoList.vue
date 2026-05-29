<template>
  <div class="todo-list-container">
    <div class="tabs">
      <button :class="{ active: filter === 'all' }" @click="setFilter('all')">All</button>
      <button :class="{ active: filter === 'active' }" @click="setFilter('active')">Active</button>
      <button :class="{ active: filter === 'done' }" @click="setFilter('done')">Done</button>
    </div>

    <div v-if="loading" class="loading">Loading todos...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <ul class="todoLists" v-if="!loading">
      <TodoItem v-for="todo in displayedTodos" :key="todo.id" :todo="todo" />
      <li v-if="displayedTodos.length === 0" class="empty">No todos here</li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import TodoItem from './TodoItem.vue';
import { useTodoStore } from '@/stores/todo.store';

const todoStore = useTodoStore();
const loading = ref(false);
const error = ref(null);
const filter = ref('all');

async function load() {
  loading.value = true;
  error.value = null;
  try {
    await todoStore.fetchTodos();
  } catch (e) {
    error.value = e?.message ?? 'Failed to load todos';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  load();
});

function setFilter(f) {
  filter.value = f;
}

const activeTodos = computed(() => todoStore.todos.filter(t => !t.is_done));
const doneTodos = computed(() => todoStore.todos.filter(t => t.is_done));
const displayedTodos = computed(() => {
  if (filter.value === 'active') return activeTodos.value;
  if (filter.value === 'done') return doneTodos.value;
  return todoStore.todos;
});
</script>

<style scoped>
.todo-list-container {
  width: 100%;
}

.tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tabs button {
  padding: 0.5rem 0.75rem;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 0.5rem;
  cursor: pointer;
}

.tabs button.active {
  background: #1976d2;
  color: white;
  border-color: #1565c0;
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
