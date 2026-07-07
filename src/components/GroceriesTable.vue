<script setup>
  import { ref, reactive, computed} from 'vue';
  const props = defineProps({producten: Array})

  const calcSubTotals = computed(() => {
    return props.producten.map(product => {
      return (Math.round(product.prijs * product.aantal * 100) / 100).toFixed(2)
    })
  })

  const calcTotal = computed(() => {
    return (Math.round(calcSubTotals.value.reduce((total, value) => total + (Number(value) || 0), 0) * 100) / 100).toFixed(2)
  })
</script>

<template>
  <table id = 'tabel'>
    <tr>
      <th>Product</th>
      <th>Prijs</th>
      <th>Hoeveelheid</th>
      <th>Subtotaal</th>
    </tr>
    <tr v-for="(product, index) in props.producten" :key="index">
      <td>{{ product.product }}</td>
      <td>{{ product.prijs }}</td>
      <td><input type="number" v-model.number="product.aantal" placeholder=0 /></td>
      <td>{{ calcSubTotals[index] }}</td>
    </tr>
    <tr>
      <td>Totaal</td>
      <td></td>
      <td></td>
      <td>{{ calcTotal }}</td>
    </tr>
  </table>
</template>
