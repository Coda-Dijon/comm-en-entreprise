<!--
Minuteur à tours pour les ateliers en rotation (Specifier and Artist, Troika Consulting).
Chaque tour a un rôle et une durée ; à zéro, une mini alarme sonne (Web Audio, sans fichier)
et un bandeau dit qui change. Le tour suivant démarre au clic.
Par tour, facultatif : group (remplace « Tour n/N » dans l'en-tête), stop et then (messages de fin de tour).
Les boutons arrêtent la propagation du clic pour ne pas faire avancer le slide.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useNav } from '@slidev/client'

interface Round { role: string; action: string; seconds: number; group?: string; stop?: string; then?: string }

const props = withDefaults(defineProps<{
  rounds?: Round[]
  handoff?: string
  doneStop?: string
  doneThen?: string
  compact?: boolean
  nextLabel?: string
}>(), {
  rounds: () => [
    { role: 'Artist', action: 'Dessinez le mot', seconds: 45 },
    { role: 'Specifier', action: 'Écrivez le mot', seconds: 20 },
    { role: 'Artist', action: 'Dessinez le mot', seconds: 45 },
    { role: 'Specifier', action: 'Écrivez le mot', seconds: 20 },
    { role: 'Artist', action: 'Dessinez le mot', seconds: 45 },
    { role: 'Specifier', action: "Écrivez le mot d'arrivée", seconds: 20 },
  ],
  handoff: 'Pliez, puis passez le carnet à la personne à votre gauche',
  nextLabel: 'Tour suivant',
  doneStop: 'Dépliez les carnets.',
  doneThen: "Comparez le mot de départ et le mot d'arrivée.",
})

const { isPrintMode } = useNav()

const index = ref(0)
const left = ref(props.rounds[0].seconds)
const state = ref<'idle' | 'running' | 'paused' | 'ring' | 'done'>('idle')
let timer: ReturnType<typeof setInterval> | undefined
let audio: AudioContext | undefined

const round = computed(() => props.rounds[index.value])
const next = computed(() => props.rounds[index.value + 1])
const isLast = computed(() => index.value === props.rounds.length - 1)
const progress = computed(() => left.value / round.value.seconds)
const clock = computed(() => {
  const m = Math.floor(left.value / 60)
  const s = left.value % 60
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

function tick() {
  left.value -= 1
  if (left.value > 0 && left.value <= 3 && audio) beep(audio.currentTime, 440, 0.06)
  if (left.value <= 0) {
    stop()
    alarm()
    state.value = isLast.value ? 'done' : 'ring'
  }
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
  timer = setInterval(tick, 1000)
}

function primary() {
  if (state.value === 'running') { stop(); state.value = 'paused'; return }
  if (state.value === 'ring') { index.value += 1; left.value = round.value.seconds }
  if (state.value === 'done') { reset(); return }
  run()
}

function reset() {
  stop()
  index.value = 0
  left.value = props.rounds[0].seconds
  state.value = 'idle'
}

const label = computed(() => ({
  idle: 'Démarrer',
  running: 'Pause',
  paused: 'Reprendre',
  ring: props.nextLabel,
  done: 'Recommencer',
}[state.value]))

watch(isPrintMode, v => v && reset())
onBeforeUnmount(() => { stop(); audio?.close() })
</script>

<template>
  <div class="rtimer" :class="[`is-${state}`, { 'is-compact': compact }]">
    <div class="rtimer__head">
      <span class="rtimer__round">{{ round.group ?? `Tour ${index + 1}/${rounds.length}` }}</span>
      <span class="rtimer__role">{{ round.role }}</span>
    </div>

    <template v-if="state === 'ring' && next">
      <p class="rtimer__alert"><strong>Stop !</strong> {{ round.stop ?? `${handoff}.` }}</p>
      <p v-if="round.then" class="rtimer__next" v-html="round.then" />
      <p v-else class="rtimer__next">Au tour des <strong>{{ next.role }}s</strong> : {{ next.action.toLowerCase() }}</p>
    </template>
    <template v-else-if="state === 'done'">
      <p class="rtimer__alert"><strong>Stop !</strong> {{ doneStop }}</p>
      <p class="rtimer__next">{{ doneThen }}</p>
    </template>
    <template v-else>
      <div class="rtimer__body">
        <div class="rtimer__clock">{{ clock }}</div>
        <div class="rtimer__bar"><span :style="{ transform: `scaleX(${progress})` }" /></div>
        <p class="rtimer__action">{{ round.action }}</p>
      </div>
    </template>

    <div class="rtimer__btns">
      <button class="rtimer__btn is-main" @click.stop="primary">{{ label }}</button>
      <button class="rtimer__btn" @click.stop="reset" title="Remettre à zéro">↺</button>
    </div>
  </div>
</template>

<style scoped>
.rtimer { border: 1px solid var(--saber-blue); border-radius: 12px; padding: 10px 14px; background: rgba(47, 184, 255, .06); box-shadow: 0 0 16px rgba(47, 184, 255, .18); }
.rtimer__head { display: flex; justify-content: space-between; align-items: baseline; font-family: var(--title); text-transform: uppercase; letter-spacing: .08em; font-size: 13px; }
.rtimer__round { color: var(--muted); }
.rtimer__role { color: var(--accent); font-size: 15px; }
.rtimer__clock { font-family: var(--title); font-size: 46px; line-height: 1.1; text-align: center; color: var(--fg); font-variant-numeric: tabular-nums; }
.is-running .rtimer__clock { text-shadow: 0 0 14px rgba(47, 184, 255, .6); }
.rtimer__bar { height: 6px; border-radius: 3px; background: var(--line); overflow: hidden; }
.rtimer__bar span { display: block; height: 100%; background: var(--saber-blue); box-shadow: 0 0 8px var(--saber-blue); transform-origin: left; transition: transform 1s linear; }
.rtimer__action { margin: 6px 0 0; text-align: center; font-size: 15px; color: var(--muted); }
.rtimer__alert, .rtimer__next { margin: 6px 0 0; font-size: 16px; line-height: 1.35; }
.rtimer__alert strong { color: var(--accent); font-family: var(--title); text-transform: uppercase; }
.rtimer__next strong { color: var(--saber-blue); }
.is-ring, .is-done { border-color: var(--accent); animation: rtimer-flash .45s ease-in-out 4 alternate; }
@keyframes rtimer-flash { from { background: rgba(255, 232, 31, .04); } to { background: rgba(255, 232, 31, .22); } }
.rtimer__btns { display: flex; gap: 8px; margin-top: 8px; }
.rtimer__btn { font: 700 14px var(--font); padding: 5px 12px; border-radius: 8px; border: 1px solid var(--line); background: transparent; color: var(--fg); cursor: pointer; }
.rtimer__btn.is-main { flex: 1; background: var(--hl); color: var(--onhl); border-color: var(--hl); }
.is-compact { padding: 8px 12px; }
.is-compact .rtimer__body { display: grid; grid-template-columns: auto 1fr; grid-template-areas: "clock action" "bar bar"; align-items: center; column-gap: 14px; margin-top: 2px; }
.is-compact .rtimer__body .rtimer__clock { grid-area: clock; }
.is-compact .rtimer__body .rtimer__action { grid-area: action; }
.is-compact .rtimer__body .rtimer__bar { grid-area: bar; margin-top: 4px; }
.is-compact .rtimer__clock { font-size: 34px; }
.is-compact .rtimer__action { margin: 0; text-align: left; font-size: 14px; line-height: 1.3; }
.is-compact .rtimer__alert, .is-compact .rtimer__next { font-size: 14px; margin-top: 3px; }
.is-compact .rtimer__btns { margin-top: 6px; }
.is-compact .rtimer__btn { padding: 3px 10px; font-size: 13px; }
.rtimer__btn:hover { filter: brightness(1.1); }
</style>
