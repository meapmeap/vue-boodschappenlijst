<script setup>
    import GroceryForm from '../components/GroceryForm.vue'
    import { editGrocery, getProducten } from '../store'
    import { useRoute, useRouter } from 'vue-router'

    const route = useRoute()
    const router = useRouter()

    const index = Number(route.params.id)
    const producten = getProducten
    const product = producten.value[index]

    const editProduct = (product) => {
        editGrocery(product, index)
        router.push('/')
    }
</script>

<template>
    <GroceryForm :product="product" @saveGrocery="editProduct" />
</template>