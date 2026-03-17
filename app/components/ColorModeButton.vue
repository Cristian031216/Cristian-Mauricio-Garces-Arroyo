<script setup lang="ts">
const colorMode = useColorMode()

const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set(v: boolean) {
    colorMode.preference = v ? 'dark' : 'light'
  }
})
</script>

<template>
  <div class="boton-posicion">
    <label class="switch">
      <!-- v-model es la clave para que el setter funcione -->
      <input type="checkbox" v-model="isDark">
      <span class="slider">
        <span class="icon">{{ isDark ? '🌙' : '☀️' }}</span>
      </span>
    </label>
  </div>
</template>

<style scoped>
.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}
.switch input { opacity: 0; width: 0; height: 0; }
.slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 34px;
  transition: 0.4s;
  display: flex;
  align-items: center;
  padding: 4px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}
.icon {
  transition: 0.4s;
  font-size: 14px;
  transform: translateX(0);
}
/* Cuando isDark es true, movemos el icono */
input:checked + .slider .icon {
  transform: translateX(22px);
}
</style>