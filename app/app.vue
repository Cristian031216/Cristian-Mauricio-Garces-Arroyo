<script setup lang="ts">
useHead({
  title: 'CrisDev', 
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' } 
  ],
  htmlAttrs: {
    lang: 'es' 
  }
})
</script>

<template>
  <div class="sitio-completo">
    <AppHeader />

    <div class="contenedor-principal">
        <div class="tarjeta">
                
            <div class="boton-posicion">
                <ColorModeButton />
            </div>

            <div class="foto-perfil">
                <img src="/C.M.G.A.jpeg" alt="Ing. Cristian Garcés">
            </div>

            <h1>ING. Cristian Mauricio Garces Arroyo</h1>            
            <div class="habilidades-seccion">
                <p>Ingeniero en tecnologias de la Informacion y Comunicaciones
                con especialidad en desarrollo de aplicaciones Web Inteligentes</p>
                <h3>Mis habilidades</h3>
                <ul>
                    <li>Modelado 3D Básico</li>
                    <li>Configuración de Router para servidores</li>
                    <li>HTML5 Basico</li>
                    <li>Pythin Basico</li>
                    <li>Trabajo en equipo</li>
                    <li>Inglés Escrito Básico-Intermedio</li>
                    <li>Resolución de problemas técnicos</li>
                </ul>
            </div>
        </div>
    </div>

    <AppFooter />
  </div>
</template>

<style>
.area-control {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  margin-bottom: 10px;
}

body {
    margin: 0;
    background-color: #1a2a6c; 
    font-family: Arial, sans-serif;
}

.sitio-completo {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.contenedor-principal {
    flex: 1; 
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px 0;
}

.tarjeta {
    background-color: white;
    padding: 30px;
    border-radius: 20px; 
    box-shadow: 0 10px 30px rgba(0,0,0,0.3); 
    text-align: center;
    max-width: 400px;
    width: 90%;
}

.foto-perfil img {
    width: 150px;
    height: 150px;
    border-radius: 50%; 
    object-fit: cover; 
    border: 5px solid #1a2a6c;
    margin-bottom: 15px;
}

ul {
    text-align: left;
    display: inline-block;
    color: #333;
}

h1 {
    color: #1a2a6c;
    font-size: 1.5rem;
}
</style>