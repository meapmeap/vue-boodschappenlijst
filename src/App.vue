<script setup>
  import { ref, computed } from 'vue'
  import groceriesTable from './components/GroceriesTable.vue'
  import { RouterView } from 'vue-router';
  const producten = ref([
    {product: "rijst", prijs: 1.00, aantal: 0},
    {product: "broccoli", prijs: 0.99, aantal: 0},
    {product: "koekjes", prijs: 1.20, aantal: 0},
    {product: "koekjes", prijs: 2.99, aantal: 0}
  ])
</script>

<template>
  <groceriesTable :producten="producten" />
  <nav>
    <RouterLink to="/">home</RouterLink><br>
    <RouterLink to="/create">add new</RouterLink><br>
    <RouterLink to="/edit">edit</RouterLink><br>
  </nav>
  <RouterView />
</template>