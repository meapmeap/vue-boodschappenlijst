<script setup>
  import { ref, reactive, computed} from 'vue'
  import groceriesTable from './components/GroceriesTable.vue'
  const producten = ref([
    {product: "rijst", prijs: 1.00, aantal: 0},
    {product: "broccoli", prijs: 0.99, aantal: 0},
    {product: "koekjes", prijs: 1.20, aantal: 0},
    {product: "koekjes", prijs: 2.99, aantal: 0}
  ])
</script>

<template>
    <groceriesTable :producten="producten" />
</template>