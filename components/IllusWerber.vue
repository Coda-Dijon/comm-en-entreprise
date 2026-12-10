<!-- La citation de Werber en signal qui s'affaiblit : dix étapes, dix pertes possibles -->
<script setup lang="ts">
const steps = [
  { who: 'je', text: 'pense' },
  { who: 'je', text: 'veux dire' },
  { who: 'je', text: 'crois dire' },
  { who: 'je', text: 'dis' },
  { who: 'vous', text: "avez envie d'entendre" },
  { who: 'vous', text: 'croyez entendre' },
  { who: 'vous', text: 'entendez' },
  { who: 'vous', text: 'avez envie de comprendre' },
  { who: 'vous', text: 'croyez comprendre' },
  { who: 'vous', text: 'comprenez' },
]
</script>

<template>
  <div class="signal" role="img" aria-label="Les dix étapes de la citation, en barres de signal de plus en plus faibles">
    <div class="signal__head">
      <span>Émetteur</span>
      <span>Signal</span>
    </div>
    <div v-for="(s, i) in steps" :key="i" class="signal__row" :class="`is-${s.who}`">
      <span class="signal__label">{{ s.text }}</span>
      <span class="signal__bar" :style="{ width: `${100 - i * 8.5}%`, opacity: 1 - i * 0.07 }" />
    </div>
    <div class="signal__foot">Récepteur</div>
  </div>
</template>

<style scoped>
.signal {
  font-family: var(--font);
}

.signal__head,
.signal__foot {
  display: flex;
  justify-content: space-between;
  font-family: var(--title);
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

.signal__head {
  margin-bottom: 8px;
}

.signal__foot {
  margin-top: 8px;
}

.signal__row {
  display: grid;
  grid-template-columns: 120px 1fr;
  align-items: center;
  gap: 10px;
  height: 31px;
}

.signal__label {
  font-size: 13px;
  line-height: 1.1;
  text-align: right;
  color: var(--fg);
}

.signal__bar {
  display: block;
  height: 12px;
  background: var(--c);
  box-shadow: 0 0 10px var(--c);
}

.is-je { --c: var(--hl); }
.is-vous { --c: var(--accent); }

/* La frontière entre « je » et « vous » */
.signal__row:nth-child(6) {
  border-top: 1px dashed var(--line);
}
</style>
