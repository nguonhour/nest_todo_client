import { defineStore } from "pinia";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "",
  headers: { "Content-Type": "application/json" },
});
export const useTodoStore = defineStore("todo", {
  state: () => ({
    todos: [],
  }),
  getters: {
    countTodos: (state) => state.todos.length,
  },
  actions: {
    async fetchTodos() {
      try {
        const { data } = await api.get("/tasks");
        this.todos = Array.isArray(data) ? data : (data && data.data) ? data.data : [];
        return this.todos;
      } catch (error) {
        console.error("Failed to fetch todos:", error?.response?.data ?? error?.message ?? error);
        throw error;
      }
    },
    toggleStatus(id) {
      const foundIndex = this.todos.findIndex((t) => Number(t.id) === Number(id));
      if (foundIndex < 0) return;
      const todo = this.todos[foundIndex];
      // call backend to toggle status
      (async () => {
        try {
          if (todo.completedAt) {
            const { data } = await api.patch(`/tasks/${todo.id}/pending`, {});
            this.todos[foundIndex] = data ?? { ...todo, completedAt: null };
          } else {
            const { data } = await api.patch(`/tasks/${todo.id}/done`, {});
            this.todos[foundIndex] = data ?? { ...todo, completedAt: new Date().toISOString() };
          }
          // ensure reactivity
          this.todos = JSON.parse(JSON.stringify(this.todos));
        } catch (err) {
          console.error("Failed to toggle status:", err?.response?.data ?? err?.message ?? err);
        }
      })();
    },
    addTodo(todo) {
      return (async () => {
        try {
          const body = { name: todo, description: "description" };
          const { data } = await api.post("/tasks", body);
          // if API returns created task, use it; otherwise fall back to minimal shape
          const created = data && data.id ? data : { id: Date.now(), name: todo, description: body.description, createdAt: new Date().toISOString(), completedAt: null };
          this.todos.push(created);
          this.todos = JSON.parse(JSON.stringify(this.todos));
          return created;
        } catch (err) {
          console.error("Failed to add todo:", err?.response?.data ?? err?.message ?? err);
          throw err;
        }
      })();
    },
    clearAll() {
      // attempt to delete on server, then clear locally
      (async () => {
        try {
          await Promise.all(this.todos.map((t) => api.delete(`/tasks/${t.id}`)));
        } catch (err) {
          console.warn("Failed to delete some tasks on server:", err?.response?.data ?? err?.message ?? err);
        } finally {
          this.todos = [];
        }
      })();
    },
  },
  // actions: {
  //   async fetchTodos() {
  //     await new Promise((resolve) => {
  //       setTimeout(() => {
  //         resolve([
  //           {
  //             id: 1,
  //             name: "Clean house",
  //             description: "cleaning house in detail .....",
  //             createdAt: "2024-15-07 07:50:00",
  //             completedAt: null,
  //           },
  //           {
  //             id: 2,
  //             name: "Do homework",
  //             description: "Instruction on doing homework ....",
  //             createdAt: "2024-05-07 08:00:00",
  //             completedAt: "2024-05-07 08:10:00",
  //           },
  //         ]);
  //       }, 1000);
  //     }).then((todos) => (this.todos = todos));
  //   },
  //   toggleStatus(id) {
  //     const foundIndex = this.todos.findIndex((t) => t.id == id);
  //     if (foundIndex >= 0) {
  //       if (this.todos[foundIndex].completedAt != null) {
  //         this.todos[foundIndex].completedAt = null;
  //       } else {
  //         this.todos[foundIndex].completedAt = new Date().toISOString();
  //       }
  //     }
  //   },
  //   addTodo(todo) {
  //     this.todos.push({
  //       id: this.todos.length + 1,
  //       name: todo,
  //       description: "description",
  //       createdAt: new Date().toISOString(),
  //       completedAt: null,
  //     });
  //     this.todos = JSON.parse(JSON.stringify(this.todos));
  //   },
  //   clearAll() {
  //     this.todos = [];
  //   },
  // },
});
