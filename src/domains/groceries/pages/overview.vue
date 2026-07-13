<script setup>
    import { getProducten, addGrocery } from '../store';
    import groceriesTable from '../../../components/GroceriesTable.vue'
    import GroceryForm from '../components/GroceryForm.vue';

    const producten = getProducten;
</script>

<template>
    <groceriesTable :producten="producten" />
</template>