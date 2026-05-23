<template>
  <div class="tab-content active-content" :class="{ 'modo-particulas-activo': mostrarParticulas }">
    <p class="projects-intro">Algunos trabajos y proyectos personales.</p>
    
    <div class="projects-container">
      <!-- Proyecto 1 (Pagina web) -->
      <div class="project-item">
        <h3>Proyecto 1</h3>
        <p>Creacion de una pagina Web para el Streaming de puras peliculas de terror.</p>
        <div class="tags">
          <span class="tag">Vue</span>
          <span class="tag">Nuxt</span>
          <span class="tag">CSS</span>
        </div>
        <a href="https://mistreamgorifico.netlify.app/" class="project-link" target="_blank">Ver proyecto →</a>
      </div>

      <!-- Proyecto 2 (Con el Visor 3D) -->
      <div class="project-item">
        <h3>Proyecto 2</h3>
        <p>Creacion de un modelo 3D de mi mascota.</p>
        <div class="tags">
          <span class="tag">Vue</span>
          <span class="tag">Nuxt</span>
          <span class="tag">CSS</span>
        </div>
        <div class="tags">
          <span class="tag">Splitting</span>
          <span class="tag">Splitting</span>
          <span class="tag">Lazy Loading</span>
          <span class="tag">3D STL</span>
        </div>

        <!-- Botón que cambia el estado -->
        <button 
          @click="mostrarGato = !mostrarGato" 
          class="project-link-btn"
        >
          {{ mostrarGato ? 'Cerrar vista 3D ↑' : 'Ver proyecto →' }}
        </button>

        <!-- El visor con Lazy Loading -->
        <div v-if="mostrarGato" class="visor-3d-container">
          <LazyFigura3D />
        </div>
      </div>

      <!-- Proyecto 3 (Ajedrez interactivo 3D) -->
      <div class="project-item">
        <h3>Proyecto 3</h3>
        <p>Creacion de un ajedrez interactivo 3D.</p>
        <div class="tags">
          <span class="tag">Vue</span>
          <span class="tag">Nuxt</span>
          <span class="tag">CSS</span>
        </div>
        <div class="tags">
          <span class="tag">Splitting</span>
          <span class="tag">Splitting</span>
          <span class="tag">Lazy Loading</span>
          <span class="tag">3D STL</span>
        </div>
        <a href="https://elaborate-douhua-44372f.netlify.app/" class="project-link" target="_blank">Ver proyecto →</a>
      </div>

      <!-- Proyecto 4 (Particulas en modelos 3D) -->
      <div class="project-item">
      <h3>Proyecto 4</h3>
      <p>Creacion de dispersion de particulas en modelos 3D.</p>
      <div class="tags">
      <span class="tag">Vue</span>
      <span class="tag">Nuxt</span>
      <span class="tag">CSS</span>
      </div>
      <div class="tags">
      <span class="tag">Splitting</span>
      <span class="tag">Splitting</span>
      <span class="tag">Lazy Loading</span>
      <span class="tag">3D STL</span>
      </div>
      
      <button @click="mostrarParticulas = !mostrarParticulas" class="project-link-btn">
      {{ mostrarParticulas ? 'Cerrar vista de partículas ↑' : 'Ver proyecto →' }}
      </button>
      
      <!-- El visor ahora contiene el canvas de forma segura -->
      <div v-if="mostrarParticulas" class="visor-3d-container">
      <LazyMorphScene />
      </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Estados independientes para controlar cada visor 3D de manera limpia
const mostrarGato = ref(false)
const mostrarParticulas = ref(false)
</script>

<style scoped>
/* Cuando las partículas se abren, transparentamos los fondos sólidos para dejar ver el fondo 3D */
.modo-particulas-activo {
  background: transparent !important;
}

/* Forzamos a que el recuadro del proyecto 4 sea un marco invisible */
.modo-particulas-activo .visor-3d-placeholder {
  background: rgba(0, 0, 0, 0.2) !important; /* Deja pasar la luz de las partículas del fondo */
  backdrop-filter: blur(4px);
}

.visor-3d-container {
  margin-top: 20px;
  width: 100%;
  height: 450px;
  background-color: #050505;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #333;
  position: relative;
  display: block;
}

/* Fuerza al lienzo de TresJS a rellenar el contenedor */
.visor-3d-container :deep(canvas) {
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  width: 100% !important;
  height: 100% !important;
  display: block !important;
}

.canvas-scroll-target {
  overflow-y: auto;
}

/* Estilo unificado para los botones interactivos */
.project-link-btn {
  background: none; 
  border: none; 
  padding: 0;
  cursor: pointer; 
  color: #4facfe; 
  font-family: inherit; 
  font-size: 1rem;
  text-decoration: underline;
  display: inline-block;
  margin-top: 10px;
  transition: color 0.2s ease;
}

.project-link-btn:hover {
  color: #00f3ff;
}

.project-link {
  display: inline-block;
  margin-top: 10px;
  color: #4facfe;
  text-decoration: underline;
}

/* Clases originales restauradas exactamente a como las tenías */
.project-item {
  margin-bottom: 20px;
  padding: 20px;
  border: 1px solid #444;
  border-radius: 8px;
}

.tag {
  margin-right: 5px;
  background: #333;
  padding: 2px 8px;
  border-radius: 4px;
}
</style>