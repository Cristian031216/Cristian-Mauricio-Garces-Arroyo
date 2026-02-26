<template>
<body>
    <div class="card">
        <!-- Círculo para la foto -->
        <div class="profile-img">
           <img src="" alt="Foto de Cristian">
        </div>
        <h1>ING. Cristian Mauricio Garces Arroyo</h1>
        <h2>Mis habilidades</h2>
        <div class="skills">
            <p>1. Modelado 3D Básico</p>
            <p>2. Configuración de Router</p>
            <p>3. Trabajo en equipo</p>
            <p>4. Inglés Escrito Básico-Intermedio</p>
            <p>5. Resolución de problemas técnicos</p>
        </div>
        <button @click="toggleTheme"> {{ darkMode ? '☀️ Modo Día' : '🌙 Modo Noche' }} </button>
    </div>
</body>
</template>

<script setup>
import { ref } from 'vue'

const darkMode = ref(false)

const toggleTheme = () => {
  darkMode.value = !darkMode.value
  document.body.classList.toggle('dark-mode')
}
</script>