<!--
  Musique d'ouverture : joue sur les slides dont le frontmatter porte `music: true`,
  puis s'éteint en fondu dès qu'on en sort. Le fichier n'est pas fourni (droits d'auteur) :
  déposez-le dans public/audio/opening.mp3. Sans fichier, rien ne se passe.
  Ni à l'export, ni dans la vue présentateur (pour ne pas jouer deux fois).
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { useNav } from '@slidev/client'

const { currentPage, currentSlideRoute, isPrintMode, isPresenter } = useNav()

const enabled = computed(() => !isPrintMode.value && !isPresenter.value)
const wanted = computed(() => Boolean(currentSlideRoute.value?.meta?.slide?.frontmatter?.music))

let audio: HTMLAudioElement | undefined
let fade: number | undefined

function player() {
  if (!audio) {
    audio = new Audio(`${import.meta.env.BASE_URL}audio/opening.mp3`)
    audio.preload = 'auto'
  }
  return audio
}

function play() {
  const a = player()
  window.clearInterval(fade)
  a.volume = 1
  if (!a.paused) return
  // Le navigateur refuse la lecture tant qu'on n'a pas touché la page : on passe alors en silence
  a.play().catch(() => {})
}

function fadeOut() {
  if (!audio || audio.paused) return
  const a = audio
  window.clearInterval(fade)
  fade = window.setInterval(() => {
    a.volume = Math.max(0, a.volume - 0.05)
    if (a.volume === 0) {
      window.clearInterval(fade)
      a.pause()
      a.currentTime = 0
    }
  }, 100)
}

// À chaque changement de slide : si la lecture a été refusée sur la couverture, on retente
watch([currentPage, wanted, enabled], () => (wanted.value && enabled.value ? play() : fadeOut()), { immediate: true })

// Sur la couverture, le premier clic ou la première touche lance la musique
function firstGesture() {
  if (wanted.value && enabled.value) play()
}

onMounted(() => {
  window.addEventListener('pointerdown', firstGesture, { once: true })
  window.addEventListener('keydown', firstGesture, { once: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointerdown', firstGesture)
  window.removeEventListener('keydown', firstGesture)
  window.clearInterval(fade)
  audio?.pause()
})
</script>

<template>
  <span hidden />
</template>
