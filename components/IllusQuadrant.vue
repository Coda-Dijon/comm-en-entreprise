<!-- Le quadrant Process Com : orienté relation ou tâche, motivation interne ou externe, et l'équipage placé dessus -->
<script setup lang="ts">
const pilots = [
  { key: 'empathique', type: 'Empathique', who: 'Chewbacca', tag: 'Ch', traits: 'Chaleur, sensibilité, compassion', x: 100, y: 96 },
  { key: 'analyseur', type: 'Analyseur', who: 'C-3PO', tag: '3PO', traits: 'Responsabilité, organisation, logique', x: 450, y: 76 },
  { key: 'perseverant', type: 'Persévérant', who: 'Leia', tag: 'Le', traits: 'Dévouement, conscience, observation', x: 450, y: 170 },
  { key: 'promoteur', type: 'Promoteur', who: 'Lando', tag: 'La', traits: 'Adaptabilité, charme, débrouillardise', x: 100, y: 300 },
  { key: 'energiseur', type: 'Énergiseur', who: 'Han', tag: 'Ha', traits: 'Humour, créativité, spontanéité', x: 100, y: 396 },
  { key: 'imagineur', type: 'Imagineur', who: 'Luke', tag: 'Lu', traits: 'Calme, réflexion, imagination', x: 470, y: 350 },
]
</script>

<template>
  <svg class="quadrant" viewBox="0 0 760 470" role="img" aria-label="Quadrant : à gauche orienté relation, à droite orienté tâche ; en haut motivation interne, en bas motivation externe. Empathique (Chewbacca) en haut à gauche, Analyseur (C-3PO) et Persévérant (Leia) en haut à droite, Promoteur (Lando) et Énergiseur (Han) en bas à gauche, Imagineur (Luke) en bas à droite.">
    <defs>
      <marker id="q-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 Z" class="tip" />
      </marker>
    </defs>
    <rect x="10" y="20" width="370" height="430" class="zone zone--relation" />
    <rect x="380" y="20" width="370" height="430" class="zone zone--task" />

    <line x1="16" y1="235" x2="744" y2="235" class="axis" marker-start="url(#q-arrow)" marker-end="url(#q-arrow)" />
    <line x1="380" y1="14" x2="380" y2="456" class="axis" marker-start="url(#q-arrow)" marker-end="url(#q-arrow)" />

    <text x="390" y="38" class="axis-label">motivation interne</text>
    <text x="390" y="442" class="axis-label">motivation externe</text>
    <text x="30" y="226" class="axis-label">orienté relation</text>
    <text x="730" y="226" class="axis-label axis-label--end">orienté tâche</text>

    <text class="side" transform="translate(30 128) rotate(-90)">en groupe</text>
    <text class="side" transform="translate(30 345) rotate(-90)">en marge du groupe</text>
    <text class="side" transform="translate(736 128) rotate(90)">en solo ou à deux</text>
    <text class="side" transform="translate(736 345) rotate(90)">en solo</text>

    <g v-for="p in pilots" :key="p.key" :data-pcm="p.key">
      <circle :cx="p.x" :cy="p.y" r="24" class="avatar" />
      <text :x="p.x" :y="p.y + 5" class="tag">{{ p.tag }}</text>
      <text :x="p.x + 34" :y="p.y - 4" class="type">{{ p.type }} <tspan class="who">· {{ p.who }}</tspan></text>
      <text :x="p.x + 34" :y="p.y + 16" class="traits">{{ p.traits }}</text>
    </g>
  </svg>
</template>

<style scoped>
.quadrant {
  display: block;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  height: auto;
}
.zone--relation { fill: rgba(255, 232, 31, 0.05); }
.zone--task { fill: rgba(47, 184, 255, 0.06); }
.axis { stroke: var(--fg); stroke-width: 3; }
.tip { fill: var(--fg); }
.axis-label {
  fill: var(--fg);
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 700;
}
.axis-label--end { text-anchor: end; }
.side {
  fill: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
  text-anchor: middle;
}
.avatar {
  fill: rgba(5, 7, 13, 0.9);
  stroke: var(--pcm);
  stroke-width: 4;
  filter: drop-shadow(0 0 8px var(--pcm));
}
.tag {
  fill: var(--pcm);
  font-family: var(--title);
  font-weight: 900;
  font-size: 13px;
  text-anchor: middle;
}
.type {
  fill: var(--pcm);
  font-family: var(--font);
  font-weight: 700;
  font-size: 17px;
}
.who { fill: var(--fg); font-weight: 400; }
.traits {
  fill: var(--muted);
  font-family: var(--font);
  font-size: 14px;
}
</style>
