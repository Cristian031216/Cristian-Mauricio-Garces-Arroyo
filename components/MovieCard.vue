<template>
  <NuxtLink :to="`/movie?id=${id}`" class="movie-card">
    <img :src="image" :alt="id">
  </NuxtLink>
</template>

<script setup>
defineProps({
  id: String,
  image: String
})
</script>

<style scoped>
.movie-card img { 
    width: 200px; 
    border-radius: 5px; 
    transition: transform 0.3s; 
    cursor: pointer;
}
.movie-card img:hover { 
    transform: scale(1.1); 
}
</style>