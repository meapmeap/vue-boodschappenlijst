import { ref, computed } from "vue";

const producten = ref([
    {product: "rijst", prijs: 1.00, aantal: 0},
    {product: "broccoli", prijs: 0.99, aantal: 0},
    {product: "koekjes", prijs: 1.20, aantal: 0},
    {product: "koekjes", prijs: 2.99, aantal: 0}
]);

export const getProducten = computed(() => producten.value);
export const getproductById = (id) => computed(() => producten.value.find(product => product.id == id));

export const addGrocery = (product) => producten.value.push(product);
export const editGrocery = (product, index) => producten.value.splice(index, 1, product);
export const removeGrocery = (index) => producten.value.splice(index, 1);