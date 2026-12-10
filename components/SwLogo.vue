<!--
  Titre façon logo de film : capitales géantes en contour jaune, première et dernière lettres
  agrandies. Une évocation dessinée en CSS, sans la police ni le logo officiels.
-->
<script setup lang="ts">
const props = defineProps<{ top: string; bottom: string }>()

const split = (word: string) => {
  const w = word.toUpperCase()
  return { first: w.slice(0, 1), middle: w.slice(1, -1), last: w.slice(-1) }
}
const b = split(props.bottom)
</script>

<template>
  <h1 class="sw-logo">
    <span class="sw-logo__top">{{ top }}</span>
    <span class="sw-logo__bottom"><span class="big">{{ b.first }}</span>{{ b.middle }}<span class="big">{{ b.last }}</span></span>
  </h1>
</template>

<style scoped>
.slidev-layout h1.sw-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  font-family: var(--title);
  font-weight: 900;
  text-transform: uppercase;
  line-height: 0.92;
  color: transparent;
  -webkit-text-stroke: 3px var(--hl);
  filter: drop-shadow(0 0 10px rgba(255, 232, 31, 0.45));
}

.sw-logo__top {
  font-size: 64px;
  letter-spacing: 0.18em;
  margin-right: -0.18em;
}

.sw-logo__bottom {
  font-size: 138px;
  letter-spacing: 0.02em;
  transform: scaleY(1.12);
  transform-origin: top;
}

.big {
  display: inline-block;
  font-size: 1.16em;
  vertical-align: -0.08em;
}
</style>
