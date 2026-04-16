<template>
  <div class="hero">
    <div class="hero-content">
        <h1>{{ platformName }}</h1>
        <h2>Película Destacada</h2>
        <NuxtLink :to="`/movie?id=${movieId}`">
            <img :src="image" alt="Featured Movie">
            <button class="play-btn">Reproducir</button>
        </NuxtLink>
    </div>
  </div>
</template>

<script setup>
defineProps({
    platformName: String,
    movieId: String,
    image: String
})
</script>

<style scoped>
.hero { 
    height: 80vh; 
    background: linear-gradient(to right, rgba(0,0,0,0.8), transparent), url('https://placeholder.com'); 
    background-size: cover;
    display: flex; 
    align-items: center; 
    padding-left: 50px;
}
.hero-content { width: 100%; }
.play-btn { 
    padding: 10px 20px; 
    cursor: pointer; 
    background-color: white; 
    border: none; 
    font-weight: bold; 
    border-radius: 4px;
}
</style>