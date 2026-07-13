<script setup>
    import GroceryForm from '../components/GroceryForm.vue'
    import { addGrocery } from '../store'
    import { useRouter } from 'vue-router'

    const nieuwProduct = (product) => {addGrocery(product)}
</script>

<template>
    <GroceryForm @saveGrocery="nieuwProduct" />
</template>