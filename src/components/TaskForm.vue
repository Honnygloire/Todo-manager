<script lang="ts" setup>
import { ref } from "vue";
import type { Task } from "../types/Task";
import { Status } from "../types/Task";

const titre = ref("");
const erreur = ref("");

const emit = defineEmits<{
  (e: "ajouter", tache: Task): void;
}>();

function ajouterTache() {
  const valeur = titre.value.trim();
  if (valeur === "") {
    erreur.value = "Le titre ne peut pas être vide.";
    return;
  }

  const nouvelleTache: Task = {
    id: Date.now().toString(), // génère un ID unique
    title: valeur,
    status: Status.TODO,
  };

  emit("ajouter", nouvelleTache);
  titre.value = "";
  erreur.value = "";
}
</script>

<template>
  <form @submit.prevent="ajouterTache">
    <input
      v-model="titre"
      type="text"
      placeholder="Nouvelle tâche..."
      aria-label="Titre de la tâche"
    />
    <button type="submit">Ajouter</button>
    <p v-if="erreur" class="erreur">{{ erreur }}</p>
  </form>
</template>

<style scoped>
form {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

input {
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  width: 250px;
}

button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

button:hover {
  background-color: #369f6b;
}

.erreur {
  width: 100%;
  text-align: center;
  color: #e53e3e;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}
</style>
