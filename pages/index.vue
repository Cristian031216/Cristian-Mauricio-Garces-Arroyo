<template>
  <div>
    <!-- Banner Principal -->
    <HeroBanner 
      platform-name="MI STREAMGORIFICO"
      movie-id="El_Conjuro_2"
      image="/images/Conjuro 2.jpg"
    />

    <!-- Fila de Tendencias -->
    <MovieRow title="Tendencias">
      <MovieCard id="el_conjuro" image="/images/Conjuro.jpg" />
      <MovieCard id="El_Conjuro_2" image="/images/Conjuro 2.jpg" />
      <MovieCard id="el_conjuro_3" image="/images/Conjuro 3.jpg" />
      <MovieCard id="el_conjuro_4" image="/images/Conjuro 4.jpg" />
    </MovieRow>
  </div>
</template>

<style>
/* Estilos globales que afectan a toda la página */
body { 
    background-color: #111; 
    color: white; 
    font-family: Arial, sans-serif; 
    margin: 0; 
}
</style>