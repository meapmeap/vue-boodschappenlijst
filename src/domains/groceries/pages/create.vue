<script setup>
    import GroceryForm from '../components/GroceryForm.vue'
    import { addGrocery } from '../store'
    import { useRoute, useRouter } from 'vue-router'

    const route = useRoute()
    const router = useRouter()

    const nieuwProduct = (product) => {
        addGrocery(product)
        router.push('/')
    }
</script>

<template>
    <GroceryForm @saveGrocery="nieuwProduct" />
</template>