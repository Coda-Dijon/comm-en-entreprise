<!-- L'immeuble de personnalité de la Process Com : six étages, la base, la phase (l'ascenseur) et la descente vers le stress -->
<script setup lang="ts">
const floors = [
  { type: 'Empathique', who: 'Chewbacca', key: 'empathique', energy: 20 },
  { type: 'Imagineur', who: 'Luke', key: 'imagineur', energy: 25 },
  { type: 'Énergiseur', who: 'Han', key: 'energiseur', energy: 30 },
  { type: 'Promoteur', who: 'Lando', key: 'promoteur', energy: 40 },
  { type: 'Analyseur', who: 'C-3PO', key: 'analyseur', energy: 75 },
  { type: 'Persévérant', who: 'Leia', key: 'perseverant', energy: 100 },
]
const stress = [
  { label: 'Driver', hint: 'plusieurs fois par jour' },
  { label: '2e degré', hint: 'besoins non nourris' },
  { label: '3e degré', hint: 'dépression' },
]
const top = 104
const h = 34
const barX = 345
const barMax = 135
const phase = 4 // Leia vit en ce moment sa phase Analyseur
</script>

<template>
  <svg class="condo" viewBox="-40 0 600 470" role="img" aria-label="L'immeuble de Leia : Persévérant à la base, puis Analyseur, Promoteur, Énergiseur, Imagineur et Empathique en haut. L'ascenseur de la phase est à l'étage Analyseur. Sous l'immeuble, la descente vers le stress : driver, deuxième degré, troisième degré.">
    <defs>
      <marker id="c-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" class="tip" />
      </marker>
    </defs>

    <!-- Axe : du facile au difficile, puis la descente vers le stress -->
    <line x1="64" y1="300" x2="64" y2="116" class="axis axis--up" marker-end="url(#c-arrow)" />
    <text x="50" y="112" class="side side--end">difficile</text>
    <text x="50" y="128" class="side side--end">à solliciter</text>
    <text x="50" y="290" class="side side--end">facile</text>
    <text x="50" y="306" class="side side--end">à solliciter</text>
    <line x1="64" y1="326" x2="64" y2="410" class="axis axis--down" marker-end="url(#c-arrow)" />
    <text x="50" y="360" class="side side--end">descente</text>
    <text x="50" y="376" class="side side--end">vers le</text>
    <text x="50" y="392" class="side side--end">stress</text>

    <!-- L'immeuble -->
    <path d="M110 100 L330 22 L550 100" class="roof" />
    <rect x="110" y="100" width="440" height="210" class="wall" />
    <text x="330" y="88" class="hint">six types en chacun de nous</text>

    <g v-for="(f, i) in floors" :key="f.key" :data-pcm="f.key">
      <text x="150" :y="top + i * h + 19" class="type">{{ f.type }}</text>
      <text x="258" :y="top + i * h + 19" class="who">{{ f.who }}</text>
      <rect :x="barX" :y="top + i * h + 2" :width="barMax * f.energy / 100" height="24" class="bar" />
    </g>
    <text x="544" :y="top + 5 * h + 19" class="tag">BASE</text>

    <!-- L'ascenseur : la phase -->
    <rect x="118" :y="top + phase * h" width="24" height="28" class="lift" />
    <path :d="`M124 ${top + phase * h + 12} L130 ${top + phase * h + 6} L136 ${top + phase * h + 12}`" class="lift__arrow" />
    <path :d="`M124 ${top + phase * h + 17} L130 ${top + phase * h + 23} L136 ${top + phase * h + 17}`" class="lift__arrow" />
    <text x="104" :y="top + phase * h + 19" class="phase">phase</text>

    <!-- Sous l'immeuble : la descente vers le stress -->
    <g v-for="(s, i) in stress" :key="s.label">
      <rect :x="barX" :y="324 + i * 32" width="135" height="24" class="stress" :class="`stress--${i}`" />
      <text :x="barX + 67" :y="341 + i * 32" class="stress__label">{{ s.label }}</text>
      <text :x="barX - 10" :y="341 + i * 32" class="stress__hint">{{ s.hint }}</text>
    </g>

    <text x="330" y="456" class="hint">l'immeuble de Leia · base Persévérant, phase Analyseur</text>
  </svg>
</template>

<style scoped>
.condo {
  display: block;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
  height: auto;
}
.roof, .wall {
  fill: rgba(5, 7, 13, 0.7);
  stroke: var(--line);
  stroke-width: 3;
}
.axis { stroke-width: 3; }
.axis--up { stroke: var(--accent); }
.axis--down { stroke: var(--muted); }
.tip { fill: var(--muted); }
.side {
  fill: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
}
.side--end { text-anchor: end; }
.type {
  fill: var(--fg);
  font-family: var(--font);
  font-weight: 700;
  font-size: 16px;
}
.who {
  fill: var(--muted);
  font-family: var(--font);
  font-size: 14px;
}
.bar {
  fill: var(--pcm);
  filter: drop-shadow(0 0 6px var(--pcm));
}
.tag {
  fill: var(--hl);
  font-family: var(--mono);
  font-weight: 700;
  font-size: 13px;
  text-anchor: end;
}
.lift {
  fill: none;
  stroke: var(--hl);
  stroke-width: 2;
}
.lift__arrow {
  fill: none;
  stroke: var(--hl);
  stroke-width: 2;
}
.phase {
  fill: var(--hl);
  font-family: var(--mono);
  font-weight: 700;
  font-size: 12px;
  text-anchor: end;
}
.stress { fill: #3a3e45; }
.stress--1 { fill: #2c2f35; }
.stress--2 { fill: #1f2126; }
.stress__label {
  fill: var(--fg);
  font-family: var(--font);
  font-size: 14px;
  text-anchor: middle;
}
.stress__hint {
  fill: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
  text-anchor: end;
}
.hint {
  fill: var(--muted);
  font-family: var(--mono);
  font-size: 13px;
  text-anchor: middle;
}
</style>
