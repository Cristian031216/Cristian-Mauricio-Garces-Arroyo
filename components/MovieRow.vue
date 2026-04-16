<template>
  <div class="row">
    <h2>{{ title }}</h2>
    <div class="posters">
      <slot /> <!-- Aquí irán las MovieCards -->
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String
})
</script>

<style scoped>
.row { padding: 20px 50px; }
.row h2 { font-size: 20px; margin-bottom: 10px; color: white; }
.posters { 
    display: flex; 
    overflow-x: scroll; 
    gap: 10px; 
    scrollbar-width: none; /* Oculta scroll en Firefox */
}
.posters::-webkit-scrollbar { display: none; } /* Oculta scroll en Chrome/Safari */
</style>