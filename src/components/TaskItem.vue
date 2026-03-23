<script lang="ts" setup>
import { ref } from "vue";
import type { Task } from "../types/Task";
import { Status } from "../types/Task";

const props = defineProps<{
  tache: Task;
}>();

const emit = defineEmits<{
  (e: "supprimer", id: string): void;
  (e: "maj", tache: Task): void;
}>();

const edition = ref(false);
const titreModifie = ref(props.tache.title);

function changerStatut() {
  const nouvelEtat =
    props.tache.status === Status.TODO
      ? Status.IN_PROGRESS
      : props.tache.status === Status.IN_PROGRESS
        ? Status.DONE
        : Status.TODO;

  const majTache = { ...props.tache, status: nouvelEtat };
  emit("maj", majTache);
}

function supprimerTache() {
  emit("supprimer", props.tache.id);
}

function activerEdition() {
  edition.value = true;
}

function validerEdition() {
  if (titreModifie.value.trim() === "") return;
  const majTache = { ...props.tache, title: titreModifie.value.trim() };
  emit("maj", majTache);
  edition.value = false;
}
</script>

<template>
  <div class="task-card">
    <div class="task-content">
      <template v-if="edition">
        <input
          v-model="titreModifie"
          @keyup.enter="validerEdition"
          @blur="validerEdition"
        />
        <button @click="validerEdition">✔️</button>
      </template>
      <template v-else>
        <h3 @dblclick="activerEdition">{{ tache.title }}</h3>
        <p class="status">Statut : {{ tache.status }}</p>
      </template>
    </div>
    <div class="task-actions">
      <button @click="changerStatut">Changer statut</button>
      <button @click="supprimerTache">Supprimer</button>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 1rem;
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  text-align: center;
}

.task-content h3 {
  margin: 0;
  font-size: 1.1rem;
  color: #6b0f1a;
  cursor: pointer;
}

.task-content input {
  padding: 0.4rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  width: 100%;
}

.task-actions {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}

button {
  flex: 1;
  background-color: #42b883;
  color: white;
  border: none;
  padding: 0.4rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

button:hover {
  background-color: #369f6b;
}
</style>
