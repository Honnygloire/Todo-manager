<script lang="ts" setup>
import TaskItem from "./TaskItem.vue";
import type { Task } from "../types/Task";


defineProps<{
  taches: Task[];
}>();

const emit = defineEmits<{
  (e: "supprimer", id: string): void;
  (e: "maj", tache: Task): void;
}>();
</script>

<template>
  <TransitionGroup name="fade" tag="div" class="task-list">
    <TaskItem
      v-for="tache in taches"
      :key="tache.id"
      :tache="tache"
      @supprimer="emit('supprimer', $event)"
      @maj="emit('maj', $event)"
    />
  </TransitionGroup>
</template>

<style scoped>
.task-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

/* Animation */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.4s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
