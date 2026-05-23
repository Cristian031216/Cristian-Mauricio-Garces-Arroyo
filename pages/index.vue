<template>
  <main class="card">
    <CardNav v-model="activeTab" />

    <div class="theme-switch-wrapper">
      <label class="theme-switch" for="checkbox">
        <input type="checkbox" id="checkbox" v-model="isDarkMode" />
        <div class="slider round"></div>
      </label>
    </div>

    <CardHeader />

    <!-- SECCIÓN PERFIL -->
    <div v-if="activeTab === 'perfil'" class="tab-content active-content">
      <p class="description">
        Ingeniero en Tecnologías de la Información y Comunicaciones con especialidad en desarrollo de aplicaciones Web Inteligentes
      </p>
      <div class="skills-section">
        <h2>Mis habilidades</h2>
        <ul class="skills-list">
          <li>Modelado 3D Básico</li>
          <li>Configuración de Router para servidores</li>
          <li>HTML5 Básico</li>
          <li>Python Básico</li>
        </ul>
      </div>
    </div>

    <!-- SECCIÓN SOBRE MÍ -->
    <div v-else-if="activeTab === 'sobre-mi'" class="tab-content active-content">
      <h2>Sobre Mí</h2>
      <p class="text-block">Ingeniero apasionado por la tecnología y el desarrollo de software escalable. Cuento con experiencia en soluciones inteligentes y gestión de redes.</p>
    </div>

    <!-- SECCIÓN CONTACTO -->
    <div v-else-if="activeTab === 'contacto'" class="tab-content active-content">
      <h2 class="contact-title">proyecto</h2>
      <form class="contact-form" @submit.prevent="handleForm">
        <label>Nombre</label>
        <input type="text" placeholder="Tu nombre">
        <label>Telefono</label>
        <input type="text" placeholder="Tu telefono">
        <label>Correo electrónico</label>
        <input type="email" placeholder="Tu correo@email.com">
        <label>Mensaje</label>
        <textarea placeholder="Cuéntame sobre tu proyecto..."></textarea>
        <button type="submit" class="btn-send">Enviar mensaje</button>
      </form>
    </div>

    <!-- SECCIÓN PROYECTOS -->
    <TabProyectos v-else-if="activeTab === 'proyectos'" />

  </main>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const activeTab = ref('perfil')
const isDarkMode = ref(false)

const updateTheme = (isLight) => {
  const theme = isLight ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', theme)
  if (theme === 'dark') document.body.classList.add('dark-theme')
  else document.body.classList.remove('dark-theme')
}

watch(isDarkMode, (val) => updateTheme(val))
onMounted(() => updateTheme(isDarkMode.value))

const handleForm = () => alert('¡Mensaje enviado con éxito!')
</script>