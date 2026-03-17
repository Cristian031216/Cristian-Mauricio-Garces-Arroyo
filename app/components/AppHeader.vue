<script setup lang="ts"></script>

<template>
  <header class="header-profesional">
    <div class="nav-container">
      <div class="logo"></div>
    </div>
  </header>
</template>

<style scoped>
.header-profesional {
  width: 100%;
  background-color: #1a2a6c; /* Tu azul original */
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding: 15px 0;
}
.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  align-items: center;
}
.logo { color: white; font-weight: bold; font-size: 1.2rem; }
.links a { color: white; margin-left: 20px; text-decoration: none; font-size: 0.9rem; }
</style>