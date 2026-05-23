<template>
  <div class="tab-content active-content">
    <h2 class="contact-title">Cuéntame sobre tu proyecto</h2>
    
    <!-- SOLO muestra éxito cuando realmente terminó -->
    <p v-if="enviado && !cargando" class="success-msg">
      ¡Datos guardados en Google Sheets con éxito!
    </p>

    <form v-else class="contact-form" @submit.prevent="enviarFormulario">
      <label>Nombre</label>
      <input v-model="form.nombre" type="text" placeholder="Tu nombre" required>
      
      <label>Teléfono</label>
      <input v-model="form.telefono" type="text" placeholder="Tu teléfono" required>
      
      <label>Correo electrónico</label>
      <input v-model="form.correo" type="email" placeholder="Tu correo@email.com" required>
      
      <label>Proyecto</label>
      <textarea v-model="form.proyecto" placeholder="Háblame de tu proyecto..." required></textarea>
      
      <button type="button" class="btn-send" @click="enviarFormulario">
  PROBAR CLICK DIRECTO
  </button>
  </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({
  nombre: '',
  telefono: '',
  correo: '',
  proyecto: ''
});

const cargando = ref(false);
const enviado = ref(false);

const enviarFormulario = async () => {
  // PRUEBA DE CONTROL: Si esto no sale en consola, nada más funcionará
  console.log("--- INTENTANDO ENVIAR ---");
  alert("La función se activó correctamente");

  if (cargando.value) return;
  cargando.value = true;

  try {
    const formData = new FormData();
    formData.append('nombre', form.value.nombre);
    formData.append('telefono', form.value.telefono);
    formData.append('correo', form.value.correo);
    formData.append('proyecto', form.value.proyecto);

    console.log("Payload listo:", Object.fromEntries(formData));

    await fetch("https://script.google.com/macros/s/AKfycbyFfvixgcruucP3sv3LpYMuCNMU2WfM-8mxolHcPx5uTPVf4qoe-SYU4kHJ7fSm98m96w/exec", {
      method: "POST",
      mode: "no-cors", 
      body: formData
    });

    enviado.value = true;
    form.value = { nombre: '', telefono: '', correo: '', proyecto: '' };
    console.log("¡Petición enviada!");

  } catch (err) {
    console.error("Error detectado:", err);
  } finally {
    cargando.value = false;
  }
};
</script>