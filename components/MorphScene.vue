<template>
  <div class="morph-scene-wrapper">
    <div class="canvas-container">
      <!-- El lienzo contenedor de TresJS -->
      <TresCanvas clear-color="#050505">
        <TresPerspectiveCamera :position="[0, 0, 5]" :look-at="[0, 0, 0]" :fov="45" />
        
        <!-- Pasamos el índice reactivo mediante props al componente de partículas -->
        <MorphParticles :active-model-index="currentModelIndex" />
        
        <TresAmbientLight :intensity="2.0" />
      </TresCanvas>

      <!-- Letrero dinámico del modelo actual -->
      <div class="model-indicator">
        <h3>{{ modelNames[currentModelIndex] }}</h3>
      </div>

      <!-- Botones de navegación (Flechas) -->
      <div class="navigation-controls">
        <button @click="prevModel" :disabled="currentModelIndex === 0" class="nav-btn">
          ← Anterior
        </button>
        <button @click="nextModel" :disabled="currentModelIndex === modelNames.length - 1" class="nav-btn">
          Siguiente →
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const currentModelIndex = ref(0)
const modelNames = [
  'Modelo 1: Gato',
  'Modelo 2: Gato 2',
  'Modelo 3: Gato 3',
  'Modelo 4: Gato Fantasma'
]

const nextModel = () => {
  if (currentModelIndex.value < modelNames.length - 1) {
    currentModelIndex.value++
  }
}

const prevModel = () => {
  if (currentModelIndex.value > 0) {
    currentModelIndex.value--
  }
}
</script>

<style scoped>
.morph-scene-wrapper {
  position: relative;
  width: 100%;
  height: 450px;
  display: block;
  border-radius: 10px;
  overflow: hidden;
  background-color: #050505;
}

.canvas-container {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 5; /* Forzamos a que el Canvas esté al frente para capturar los eventos del ratón */
}

.canvas-container :deep(canvas) {
  width: 100% !important;
  height: 100% !important;
  display: block !important;
}

.model-indicator {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 2;
  pointer-events: none;
}

.model-indicator h3 {
  color: rgba(255, 255, 255, 0.85);
  font-family: monospace;
  font-size: 1rem;
  margin: 0;
  background: rgba(0, 0, 0, 0.6);
  padding: 6px 12px;
  border-radius: 4px;
  border: 1px solid #333;
}

.navigation-controls {
  position: absolute;
  bottom: 20px;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 20px;
  z-index: 10; /* Un nivel arriba para que los botones sigan respondiendo perfectamente */
}

.nav-btn {
  background: rgba(0, 243, 255, 0.1);
  color: #00f3ff;
  border: 1px solid #00f3ff;
  padding: 8px 16px;
  font-family: monospace;
  font-size: 0.9rem;
  font-weight: bold;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s ease;
  pointer-events: auto;
}

.nav-btn:hover:not(:disabled) {
  background: #00f3ff;
  color: #050505;
  box-shadow: 0 0 12px #00f3ff;
}

.nav-btn:disabled {
  border-color: #444;
  color: #555;
  background: transparent;
  cursor: not-allowed;
}
</style>