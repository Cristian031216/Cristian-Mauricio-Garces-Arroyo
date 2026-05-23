<template>
  <nav class="card-nav">
    <a href="#" 
       :class="['nav-item', { active: modelValue === 'perfil' }]" 
       @click.prevent="$emit('update:modelValue', 'perfil')">
       Perfil
    </a>
    <a href="#" 
       :class="['nav-item', { active: modelValue === 'sobre-mi' }]" 
       @click.prevent="$emit('update:modelValue', 'sobre-mi')">
       Sobre Mí
    </a>
    <a href="#" 
       :class="['nav-item', { active: modelValue === 'contacto' }]" 
       @click.prevent="$emit('update:modelValue', 'contacto')">
       Contáctame
    </a>
    <a href="#" 
       :class="['nav-item', { active: modelValue === 'proyectos' }]" 
       @click.prevent="$emit('update:modelValue', 'proyectos')">
       Proyectos
    </a>
  </nav>
</template>

<script setup>
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
</script>