<template>
  <div ref="container" class="three-container"></div>
</template>

<script setup>
import { onMounted, ref, onBeforeUnmount } from 'vue'
import * as THREE from 'three'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

const container = ref(null)
let animationId = null

onMounted(() => {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xeeeeee) // Fondo gris claro para ver el contraste
  
  const camera = new THREE.PerspectiveCamera(75, container.value.clientWidth / 400, 0.1, 1000)
  camera.position.set(0, 5, 55) // Alejamos más la cámara

  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setSize(container.value.clientWidth, 400)
  container.value.appendChild(renderer.domElement)

  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.05
  controls.target.set(0, 0, 0)

  // Luces potentes por si acaso
  const light1 = new THREE.DirectionalLight(0xffffff, 1)
  light1.position.set(1, 1, 5)
  scene.add(light1)
  scene.add(new THREE.AmbientLight(0xffffff, 0.8))

  const loader = new STLLoader()
  
  // ASEGÚRATE DE QUE EL NOMBRE SEA EXACTO: Gato_Fantasma.stl o gato_fantasma.stl
  loader.load('/Gato_Fantasma.stl', (geometry) => {
    // Usamos MeshNormalMaterial porque no depende de luces (siempre se ve colorido)
    const material = new THREE.MeshNormalMaterial() 
    const mesh = new THREE.Mesh(geometry, material)
    
    geometry.center() // Centra el gato en el 0,0,0
    
    // Ajustar escala por si el modelo es gigante o minúsculo
    mesh.scale.set(0.4, 0.4, 0.4) 
    
    mesh.rotation.x = -Math.PI / 2 
    scene.add(mesh)

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      controls.update() 
      renderer.render(scene, camera)
    }
    animate()
  }, 
  (xhr) => {
    console.log((xhr.loaded / xhr.total * 100) + '% cargado')
  }, 
  (error) => {
    console.error('Error al cargar el STL:', error)
  })
})

onBeforeUnmount(() => {
  if (animationId) cancelAnimationFrame(animationId)
})
</script>

<style scoped>
.three-container {
  width: 100%;
  height: 400px;
  background-color: #eee;
}
</style>