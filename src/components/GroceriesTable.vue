<script setup>
  import { ref, computed} from 'vue';
  const props = defineProps({producten: Array})

  const calcSubTotals = computed(() => {
    return props.producten.map(product => product.prijs * product.aantal)
  })

  const calcTotal = computed(() => {
    return calcSubTotals.value.reduce((total, value) => total + value)
  })
</script>

<template>
  <table>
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
      <td>{{ calcSubTotals[index].toFixed(2) }}</td>
    </tr>
    <tr>
      <td>Totaal</td>
      <td></td>
      <td></td>
      <td>{{ calcTotal.toFixed(2) }}</td>
    </tr>
  </table>
</template>
