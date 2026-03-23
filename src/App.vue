<script lang="ts" setup>
import { ref, onMounted, watch, computed } from "vue";
import Header from "./components/Header.vue";
import Footer from "./components/Footer.vue";
import TaskForm from "./components/TaskForm.vue";
import TaskList from "./components/TaskList.vue";
import type { Task } from "./types/Task";
import { Status } from "./types/Task";

const taches = ref<Task[]>([]);
const filtre = ref<"All" | Status>("All");

onMounted(() => {
  const data = localStorage.getItem("taches");
  if (data) taches.value = JSON.parse(data);
});

watch(taches, (nv) => localStorage.setItem("taches", JSON.stringify(nv)), {
  deep: true,
});

function ajouterTache(tache: Task) {
  taches.value.push(tache);
}

function supprimerTache(id: string) {
  taches.value = taches.value.filter((t) => t.id !== id);
}

function majTache(tache: Task) {
  const index = taches.value.findIndex((t) => t.id === tache.id);
  if (index !== -1) taches.value[index] = tache;
}

const tachesFiltres = computed(() => {
  if (filtre.value === "All") return taches.value;
  return taches.value.filter((t) => t.status === filtre.value);
});
</script>

<template>
  <Header />
  <main>
    <TaskForm @ajouter="ajouterTache" />

    <div class="filtre-container">
      <label for="filtre">Filtrer par statut :</label>
      <select id="filtre" v-model="filtre">
        <option value="All">Toutes</option>
        <option :value="Status.TODO">À faire</option>
        <option :value="Status.IN_PROGRESS">En cours</option>
        <option :value="Status.DONE">Terminées</option>
      </select>
    </div>

    <TaskList
      :taches="tachesFiltres"
      @supprimer="supprimerTache"
      @maj="majTache"
    />
  </main>
  <Footer />
</template>

<style scoped>
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 2rem 1rem;
  width: 100%;
}

.filtre-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

select {
  padding: 0.4rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}
</style>
