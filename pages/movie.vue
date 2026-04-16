<template>
  <div class="video-page">
    <nav class="top-nav">
      <NuxtLink to="/" class="back-link">← Volver al Catálogo</NuxtLink>
    </nav>

    <div class="content-wrapper" v-if="movieId">
      <!-- Sección del Video -->
      <div class="player-section">
        <iframe
  v-if="currentMovie && currentMovie.trailerId"
  width="100%"
  height="500"
  :src="`https://youtube.com/embed/${currentMovie.trailerId}`"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
></iframe>
        <div v-else class="no-video">Cargando trailer...</div>
      </div>

      <!-- Información de la Película -->
      <div class="info-section">
        <h1>{{ currentMovie.title }}</h1>
        <div class="badges">
          <span class="year">{{ currentMovie.year }}</span>
          <span class="quality">4K Ultra HD</span>
          <span class="genre">Terror / Supernatural</span>
        </div>
        <p class="description">{{ currentMovie.description }}</p>
      </div>
      <hr class="separator" />
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();
const movieId = route.query.id; 

const moviesDB = {
  'el_conjuro': {
    title: 'El Conjuro',
    year: '2013',
    img: 'Conjuro.jpg',
    trailerId: 'k10ETZ41q5o',
    description: 'Los Warren ayudan a una familia aterrorizada por una presencia oscura en su granja de Rhode Island.'
  },
  'El_Conjuro_2': {
    title: 'El Conjuro 2',
    year: '2016',
    img: 'Conjuro 2.jpg',
    trailerId: 'VFsmuRPClr4',
    description: 'Ed y Lorraine viajan a Londres para investigar una actividad poltergeist en una casa de familia en Enfield.'
  },
  'el_conjuro_3': {
    title: 'El Conjuro 3',
    year: '2021',
    img: 'Conjuro 3.jpg',
    trailerId: 'h9Q4zZS2v1k',
    description: 'Los Warren investigan un asesinato que el sospechoso afirma haber cometido bajo posesión demoníaca.'
  },
  'el_conjuro_4': {
    title: 'El Conjuro 4: Últimos Ritos',
    year: '2025',
    img: 'Conjuro 4.jpg',
    trailerId: 'v8Z_E3m3_f0',
    description: 'El capítulo final de la saga principal, donde Ed y Lorraine enfrentan su caso más aterrador hasta la fecha.'
  }
};

const currentMovie = moviesDB[movieId] || { title: 'No encontrada', description: 'Sin detalles.', trailerId: '' };
</script>

<style scoped>
.video-page { background: #050505; min-height: 100vh; color: white; font-family: 'Segoe UI', Tahoma, sans-serif; }
.top-nav { padding: 20px 40px; background: rgba(0,0,0,0.8); }
.back-link { color: #e50914; text-decoration: none; font-weight: bold; }
.content-wrapper { max-width: 1200px; margin: 0 auto; padding: 20px; }
.player-section { background: #000; border-radius: 10px; overflow: hidden; box-shadow: 0 0 30px rgba(0,0,0,0.8); }

.info-section { margin-top: 30px; }
.info-section h1 { font-size: 3rem; margin-bottom: 10px; }
.badges { margin-bottom: 20px; }
.badges span { background: #222; padding: 5px 12px; border-radius: 4px; margin-right: 10px; font-size: 0.9rem; color: #00ff00; border: 1px solid #333; }
.description { font-size: 1.2rem; line-height: 1.6; color: #bbb; max-width: 900px; }

.separator { border: 0; height: 1px; background: #333; margin: 50px 0; }

.related-section h2 { margin-bottom: 25px; color: #eee; }
.related-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 20px; }
.related-card { text-decoration: none; color: white; text-align: center; }
.related-card img { width: 100%; border-radius: 5px; transition: 0.3s; }
.related-card:hover img { transform: translateY(-10px); }
.related-card p { margin-top: 10px; font-size: 0.9rem; color: #aaa; }
</style>