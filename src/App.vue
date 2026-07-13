<script setup>
  import { ref, computed } from 'vue'
  import overview from './domains/groceries/pages/overview.vue';
  import { RouterView } from 'vue-router';
</script>

<template>
  <nav>
    <RouterLink to="/">home</RouterLink><br>
    <RouterLink to="/create">add new</RouterLink><br>
  </nav>
  <RouterView />
</template>