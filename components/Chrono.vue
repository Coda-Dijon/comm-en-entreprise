<!--
Chronomètre (temps qui monte) pour les défis « combien de temps faut-il pour… ».
« Trouvé ! » arrête le temps, fait sonner une mini alarme (Web Audio, sans fichier) et garde le temps affiché.
Les boutons arrêtent la propagation du clic pour ne pas faire avancer le slide.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useNav } from '@slidev/client'

const props = withDefaults(defineProps<{ label?: string; found?: string }>(), {
  label: 'Chronomètre',
  found: 'Trouvé en',
})

const { isPrintMode } = useNav()

const elapsed = ref(0)
const state = ref<'idle' | 'running' | 'paused' | 'found'>('idle')
let timer: ReturnType<typeof setInterval> | undefined
let audio: AudioContext | undefined

const clock = computed(() => {
  const m = Math.floor(elapsed.value / 60)
  const s = elapsed.value % 60
  return `${m}:${String(s).padStart(2, '0')}`
})

function beep(at: number, freq: number, length = 0.16) {
  if (!audio) return
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = 'square'
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(0.18, at + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(gain).connect(audio.destination)
  osc.start(at)
  osc.stop(at + length + 0.02)
}

function alarm() {
  if (!audio) return
  const t = audio.currentTime
  ;[0, 0.22, 0.44].forEach(d => beep(t + d, 880))
  beep(t + 0.7, 1175, 0.35)
}

function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}

function run() {
  audio ??= new AudioContext()
  audio.resume()
  stop()
  state.value = 'running'
  timer = setInterval(() => { elapsed.value += 1 }, 1000)
}

function primary() {
  if (state.value === 'running') { stop(); state.value = 'paused'; return }
  if (state.value === 'found') reset()
  run()
}

function foundIt() {
  stop()
  alarm()
  state.value = 'found'
}

function reset() {
  stop()
  elapsed.value = 0
  state.value = 'idle'
}

const primaryLabel = computed(() => ({
  idle: 'Démarrer',
  running: 'Pause',
  paused: 'Reprendre',
  found: 'Recommencer',
}[state.value]))

watch(isPrintMode, v => v && reset())
onBeforeUnmount(() => { stop(); audio?.close() })
</script>

<template>
  <div class="chrono" :class="`is-${state}`">
    <div class="chrono__head">
      <span>{{ state === 'found' ? props.found : props.label }}</span>
    </div>
    <div class="chrono__clock">{{ clock }}</div>
    <div class="chrono__btns">
      <button class="chrono__btn is-main" @click.stop="primary">{{ primaryLabel }}</button>
      <button v-if="state === 'running' || state === 'paused'" class="chrono__btn is-found" @click.stop="foundIt">Trouvé !</button>
      <button class="chrono__btn" title="Remettre à zéro" @click.stop="reset">↺</button>
    </div>
  </div>
</template>

<style scoped>
.chrono { display: inline-flex; flex-direction: column; gap: 4px; min-width: 300px; border: 1px solid var(--saber-blue); border-radius: 12px; padding: 10px 14px; background: rgba(47, 184, 255, .06); box-shadow: 0 0 16px rgba(47, 184, 255, .18); }
.chrono__head { font-family: var(--title); text-transform: uppercase; letter-spacing: .08em; font-size: 13px; color: var(--muted); }
.chrono__clock { font-family: var(--title); font-size: 52px; line-height: 1.1; text-align: center; color: var(--fg); font-variant-numeric: tabular-nums; }
.is-running .chrono__clock { text-shadow: 0 0 14px rgba(47, 184, 255, .6); }
.is-found { border-color: var(--accent); animation: chrono-flash .45s ease-in-out 4 alternate; }
.is-found .chrono__head { color: var(--accent); }
.is-found .chrono__clock { color: var(--accent); }
@keyframes chrono-flash { from { background: rgba(255, 232, 31, .04); } to { background: rgba(255, 232, 31, .22); } }
.chrono__btns { display: flex; gap: 8px; margin-top: 4px; }
.chrono__btn { font: 700 14px var(--font); padding: 5px 12px; border-radius: 8px; border: 1px solid var(--line); background: transparent; color: var(--fg); cursor: pointer; }
.chrono__btn.is-main { flex: 1; background: var(--hl); color: var(--onhl); border-color: var(--hl); }
.chrono__btn.is-found { flex: 1; border-color: var(--saber-blue); color: var(--saber-blue); }
.chrono__btn:hover { filter: brightness(1.1); }
</style>
