<template>
  <TresPoints v-if="isReady" ref="pointsRef" :geometry="nativeGeometry">
    <TresPointsMaterial :size="0.06" color="#00f3ff" :size-attenuation="true" />
  </TresPoints>
</template>

<script setup>
import { ref, shallowRef, onMounted, onBeforeUnmount, watch } from 'vue'
import * as THREE from 'three'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader'
import { useLoop } from '@tresjs/core' 
import { gsap } from 'gsap'

const props = defineProps({
  activeModelIndex: Number
})

const { onBeforeRender } = useLoop()

const pointsRef = ref(null)
const mouse = ref({ x: 0, y: 0 })
const isReady = ref(false)
const nativeGeometry = shallowRef(new THREE.BufferGeometry())

// Variables para el control de rotación por Drag con clic sostenido
const isDragging = ref(false)
const previousMousePosition = { x: 0, y: 0 }
const targetRotation = ref({ x: 0, y: 0 })

let cachedGeometries = []

const modelPaths = [
  '/Gato.stl',
  '/Gato_2.stl',
  '/Gato_3.stl',
  '/Gato_Fantasma.stl'
]

const MAX_PARTICLES = 15000 

const createFallbackGeometry = () => {
  const arr = new Float32Array(MAX_PARTICLES * 3)
  for (let i = 0; i < arr.length; i++) {
    arr[i] = (Math.random() - 0.5) * 2.5
  }
  return arr
}

const loadSTLGeometry = (path) => {
  const loader = new STLLoader()
  return new Promise((resolve) => {
    loader.load(path, 
      (geometry) => {
        if (geometry && geometry.attributes.position) {
          geometry.center()
          
          // Orientación de frente estándar
          geometry.rotateX(-Math.PI / 2) 
          
          geometry.computeBoundingSphere()
          const radius = geometry.boundingSphere.radius
          const scaleFactor = 2.2 / (radius || 1)
          geometry.scale(scaleFactor, scaleFactor, scaleFactor)
          
          const originalArray = geometry.attributes.position.array
          const totalCoords = MAX_PARTICLES * 3
          const optimizedArray = new Float32Array(totalCoords)
          
          const step = Math.max(1, Math.floor(originalArray.length / totalCoords))
          
          for (let i = 0; i < totalCoords; i += 3) {
            const origIndex = Math.floor((i / 3) * step) * 3
            optimizedArray[i] = originalArray[origIndex % originalArray.length] || 0
            optimizedArray[i + 1] = originalArray[(origIndex + 1) % originalArray.length] || 0
            optimizedArray[i + 2] = originalArray[(origIndex + 2) % originalArray.length] || 0
          }
          
          geometry.dispose()
          resolve(optimizedArray)
        } else {
          resolve(createFallbackGeometry())
        }
      },
      undefined,
      () => resolve(createFallbackGeometry())
    )
  })
}

// Bucle de renderizado nativo coordinado
onBeforeRender(() => {
  const pointsMesh = pointsRef.value
  if (pointsMesh) {
    if (isDragging.value) {
      // Rotación directa por arrastre de clic
      pointsMesh.rotation.y = targetRotation.value.y
      pointsMesh.rotation.x = targetRotation.value.x
    } else {
      // Retorno e inercia sutil siguiendo al mouse
      pointsMesh.rotation.y += (mouse.value.x * 0.3 + targetRotation.value.y - pointsMesh.rotation.y) * 0.05
      pointsMesh.rotation.x += (-mouse.value.y * 0.2 + targetRotation.value.x - pointsMesh.rotation.x) * 0.05
    }
  }
})

const transitionState = { factor: 0 }
let previousModelData = null

// Escuchador de eventos para transiciones fluidas de desintegración
watch(() => props.activeModelIndex, (newIndex) => {
  if (!cachedGeometries[newIndex]) return

  previousModelData = new Float32Array(nativeGeometry.value.attributes.position.array)
  const targetModelData = cachedGeometries[newIndex]

  gsap.killTweensOf(transitionState)
  transitionState.factor = 0

  // Regresamos suavemente la vista al frente al cambiar de modelo
  gsap.to(targetRotation.value, { x: 0, y: 0, duration: 0.8, ease: 'power2.out' })

  gsap.to(transitionState, {
    factor: 1,
    duration: 1.2,
    ease: 'power2.inOut',
    onUpdate: () => {
      const geo = nativeGeometry.value
      if (!geo || !geo.attributes.position) return
      
      const currentArray = geo.attributes.position.array
      
      for (let i = 0; i < currentArray.length; i++) {
        const start = previousModelData[i] || 0
        const end = targetModelData[i] || 0
        const nextVal = start + (end - start) * transitionState.factor
        
        // Blindaje contra valores no numéricos (NaN)
        currentArray[i] = isNaN(nextVal) ? 0 : nextVal
      }
      
      geo.attributes.position.needsUpdate = true
    }
  })
})

onMounted(async () => {
  try {
    cachedGeometries = await Promise.all(modelPaths.map(path => loadSTLGeometry(path)))
    
    const totalLength = MAX_PARTICLES * 3
    const initialPositions = new Float32Array(totalLength)
    
    const firstGeo = (cachedGeometries && cachedGeometries[0]) ? cachedGeometries[0] : createFallbackGeometry()
    
    for (let i = 0; i < totalLength; i++) {
      const val = firstGeo[i % firstGeo.length]
      initialPositions[i] = (isNaN(val) || val === undefined) ? 0 : val
    }
    
    const positionAttribute = new THREE.BufferAttribute(initialPositions, 3)
    nativeGeometry.value.setAttribute('position', positionAttribute)
    
    isReady.value = true
    nativeGeometry.value.attributes.position.needsUpdate = true

  } catch (error) {
    console.error("Error en la inicialización de mallas:", error)
  }

  if (process.client) {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
  }
})

const onMouseDown = (event) => {
  isDragging.value = true
  previousMousePosition.x = event.clientX
  previousMousePosition.y = event.clientY
}

const onMouseMove = (event) => {
  if (!process.client) return

  // Coordenadas universales de seguimiento
  mouse.value.x = (event.clientX / window.innerWidth) * 2 - 1
  mouse.value.y = -(event.clientY / window.innerHeight) * 2 + 1

  // Cálculo incremental del arrastre
  if (isDragging.value) {
    const deltaX = event.clientX - previousMousePosition.x
    const deltaY = event.clientY - previousMousePosition.y

    targetRotation.value.y += deltaX * 0.007
    targetRotation.value.x += deltaY * 0.007

    previousMousePosition.x = event.clientX
    previousMousePosition.y = event.clientY
  }
}

const onMouseUp = () => {
  isDragging.value = false
}

onBeforeUnmount(() => {
  if (process.client) {
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('mousedown', onMouseDown)
    window.removeEventListener('mouseup', onMouseUp)
  }
  if (nativeGeometry.value) {
    nativeGeometry.value.dispose()
  }
})
</script>