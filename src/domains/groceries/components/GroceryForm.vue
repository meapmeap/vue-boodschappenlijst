<script setup>
    import { ref, computed, watch } from 'vue';

    const emit = defineEmits(['saveGrocery'])
    const props = defineProps({ product: Object })
    
    const newProduct = ref("")
    const newPrice = ref("")
    const newAmount = ref("")

    const saveGrocery = () => {
        emit('saveGrocery', {
            product: newProduct.value,
            prijs: Number(newPrice.value),
            aantal: Number(newAmount.value)
        })
        newProduct.value = ""
        newPrice.value = ""
        newAmount.value = ""
    }

</script>

<template>
    <input v-model="newProduct" placeholder="product" />
    <input v-model="newPrice" placeholder="prijs" />
    <input v-model="newAmount" placeholder="aantal" />
    <button @click="saveGrocery">opslaan</button>
</template>

