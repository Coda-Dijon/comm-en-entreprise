<!-- Une discussion vue comme une ligne de temps : repérer la respiration, entrer avec une amorce -->
<script setup lang="ts">
const rows = [
  { who: 'Leia', bars: [[0, 34], [84, 16]] },
  { who: 'Han', bars: [[37, 17]] },
  { who: 'Luke', bars: [[57, 25]], me: true },
]
</script>

<template>
  <div class="talk" role="img" aria-label="Ligne de temps d'une discussion : Leia et Han parlent, Luke entre dans une pause avec une amorce">
    <div class="talk__bubble">« Je rebondis sur ce que dit Leia… »</div>
    <div class="talk__track">
      <div class="talk__gap" style="left: 54%; width: 5%" />
      <div v-for="r in rows" :key="r.who" class="talk__row" :class="{ 'is-me': r.me }">
        <span class="talk__who">{{ r.who }}</span>
        <div class="talk__line">
          <span v-for="(b, i) in r.bars" :key="i" class="talk__bar" :style="{ left: `${b[0]}%`, width: `${b[1]}%` }" />
        </div>
      </div>
    </div>
    <div class="talk__legend">
      <span class="talk__key talk__key--gap" /> une respiration dans la discussion
    </div>
  </div>
</template>

<style scoped>
.talk {
  position: relative;
  padding: 14px 16px;
  border: 3px solid var(--line);
  background: rgba(5, 7, 13, 0.7);
}

.talk__bubble {
  margin: 0 0 12px 38%;
  padding: 8px 12px;
  border: 2px solid var(--hl);
  color: var(--hl);
  font-size: 15px;
  font-weight: 600;
  position: relative;
}

.talk__bubble::after {
  content: '';
  position: absolute;
  left: 34%;
  bottom: -12px;
  border: 6px solid transparent;
  border-top-color: var(--hl);
}

.talk__track {
  position: relative;
  margin-left: 60px;
}

.talk__gap {
  position: absolute;
  top: -4px;
  bottom: -4px;
  border-left: 2px dashed var(--hl);
  border-right: 2px dashed var(--hl);
  background: rgba(255, 232, 31, 0.08);
}

.talk__row {
  position: relative;
  height: 32px;
}

.talk__who {
  position: absolute;
  left: -60px;
  top: 6px;
  font-family: var(--title);
  font-size: 12px;
  font-weight: 700;
  color: var(--muted);
}

.talk__line {
  position: absolute;
  inset: 13px 0 auto 0;
  height: 2px;
  background: var(--line);
}

.talk__bar {
  position: absolute;
  top: -6px;
  height: 14px;
  background: var(--accent);
}

.is-me .talk__who { color: var(--hl); }
.is-me .talk__bar {
  background: var(--hl);
  box-shadow: 0 0 10px var(--hl);
}

.talk__legend {
  margin-top: 10px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}

.talk__key {
  display: inline-block;
  width: 14px;
  height: 10px;
  margin-right: 6px;
  border: 2px dashed var(--hl);
  vertical-align: middle;
}
</style>
