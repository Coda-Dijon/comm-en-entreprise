<!--
  La Process Com sur le plan d'un cargo rebelle (inspiré du Faucon Millenium, dessin maison).
  Même vaisseau pour tous : six compartiments, un par type, autour du réacteur.
  Ce qui change d'une personne à l'autre : la répartition de l'énergie.
  - la base : le compartiment branché en direct sur le réacteur (rang 1, ne change jamais)
  - l'ordre : les rangs 1 à 6, du plus au moins alimenté
  - la phase : le compartiment où le pilote est installé en ce moment
  - le stress : les alertes jaune (driver), orange (2e degré), rouge (3e degré)
  Exemple : Leia, base Persévérant, phase Analyseur.
-->
<script setup lang="ts">
const cx = 280
const cy = 222
const rIn = 50
const rOut = 150

// Place fixe de chaque compartiment sur le plan (angle en degrés, 0 = avant du vaisseau, à droite)
const rooms = [
  { key: 'imagineur', type: 'Imagineur', room: 'observatoire', angle: -90, rank: 5, energy: 25 },
  { key: 'promoteur', type: 'Promoteur', room: 'tourelle', angle: -30, rank: 3, energy: 40 },
  { key: 'analyseur', type: 'Analyseur', room: 'machinerie', angle: 30, rank: 2, energy: 75 },
  { key: 'perseverant', type: 'Persévérant', room: 'soute', angle: 90, rank: 1, energy: 100 },
  { key: 'empathique', type: 'Empathique', room: 'infirmerie', angle: 150, rank: 6, energy: 20 },
  { key: 'energiseur', type: 'Énergiseur', room: 'salle de jeux', angle: 210, rank: 4, energy: 30 },
]
const phase = 'analyseur'

const rad = (d: number) => (d * Math.PI) / 180
const pt = (r: number, d: number) => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))]

function sector(angle: number) {
  const a0 = angle - 28
  const a1 = angle + 28
  const [x0, y0] = pt(rOut, a0)
  const [x1, y1] = pt(rOut, a1)
  const [x2, y2] = pt(rIn, a1)
  const [x3, y3] = pt(rIn, a0)
  return `M${x0} ${y0} A${rOut} ${rOut} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${rIn} ${rIn} 0 0 0 ${x3} ${y3} Z`
}

const label = (angle: number) => {
  const [x, y] = pt(102, angle)
  return { x, y }
}
const badge = (angle: number) => {
  const [x, y] = pt(166, angle)
  return { x, y }
}
const [phaseX, phaseY] = pt(150, 30)
const [baseX, baseY] = pt(150, 90)

const alerts = [
  { cls: 'yellow', label: 'Alerte jaune', hint: 'le driver' },
  { cls: 'orange', label: 'Alerte orange', hint: '2e degré' },
  { cls: 'red', label: 'Alerte rouge', hint: '3e degré' },
]
</script>

<template>
  <svg class="ship" viewBox="0 0 760 474" role="img" aria-label="Plan d'un cargo rebelle vu de dessus. Six compartiments entourent le réacteur, un par type. Pour Leia, la soute (Persévérant) est branchée en direct sur le réacteur : c'est sa base, rang 1. Viennent ensuite la machinerie (Analyseur, rang 2, où le pilote est installé : c'est sa phase), la tourelle (Promoteur, 3), la salle de jeux (Énergiseur, 4), la observatoire (Imagineur, 5) et l'infirmerie (Empathique, 6). Sous stress, les alertes s'allument : jaune pour le driver, orange pour le deuxième degré, rouge pour le troisième.">
    <defs>
      <radialGradient id="v-core">
        <stop offset="0" stop-color="#FFF6A8" />
        <stop offset=".55" stop-color="var(--hl)" />
        <stop offset="1" stop-color="var(--hl)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- La coque : contour d'abord, puis le remplissage par-dessus pour fusionner les formes -->
    <g class="hull hull--stroke">
      <circle :cx="cx" :cy="cy" r="182" />
      <rect x="370" y="150" width="172" height="52" rx="10" />
      <rect x="370" y="242" width="172" height="52" rx="10" />
      <rect x="350" y="70" width="112" height="30" rx="12" transform="rotate(-18 350 85)" />
      <circle cx="470" cy="58" r="24" />
    </g>
    <g class="hull hull--fill">
      <circle :cx="cx" :cy="cy" r="182" />
      <rect x="370" y="150" width="172" height="52" rx="10" />
      <rect x="370" y="242" width="172" height="52" rx="10" />
      <rect x="350" y="70" width="112" height="30" rx="12" transform="rotate(-18 350 85)" />
      <circle cx="470" cy="58" r="24" />
    </g>
    <path d="M462 52 a10 10 0 0 1 18 4" class="glass" />
    <text x="470" y="22" class="hint">cockpit</text>
    <text x="548" y="226" class="hint hint--start">avant</text>

    <!-- Les moteurs, à l'arrière -->
    <path :d="`M${pt(188, 140)[0]} ${pt(188, 140)[1]} A188 188 0 0 1 ${pt(188, 220)[0]} ${pt(188, 220)[1]}`" class="engine" />

    <!-- Les six compartiments -->
    <g v-for="r in rooms" :key="r.key" :data-pcm="r.key">
      <path :d="sector(r.angle)" class="room" :class="{ 'room--base': r.rank === 1 }" :style="{ fillOpacity: 0.12 + 0.5 * r.energy / 100 }" />
      <text :x="label(r.angle).x" :y="label(r.angle).y - 4" class="type">{{ r.type }}</text>
      <text :x="label(r.angle).x" :y="label(r.angle).y + 12" class="room-name">{{ r.room }}</text>
      <circle :cx="badge(r.angle).x" :cy="badge(r.angle).y" r="11" class="rank" />
      <text :x="badge(r.angle).x" :y="badge(r.angle).y + 4.5" class="rank__n">{{ r.rank }}</text>
    </g>

    <!-- Le réacteur -->
    <circle :cx="cx" :cy="cy" r="40" fill="url(#v-core)" />
    <text :x="cx" :y="cy + 4" class="core">RÉACTEUR</text>

    <!-- La phase : le pilote -->
    <path :d="`M${phaseX} ${phaseY} L596 340`" class="callout callout--phase" />
    <text x="602" y="336" class="call call--phase">PHASE</text>
    <text x="602" y="352" class="call__hint">le pilote est ici</text>
    <text x="602" y="366" class="call__hint">en ce moment</text>

    <!-- La base -->
    <path :d="`M${baseX} ${baseY + 28} L${baseX} 418`" class="callout" />
    <text :x="baseX" y="434" class="call call--base">BASE · branchée en direct sur le réacteur</text>

    <!-- Les rangs -->
    <text x="0" y="22" class="legend">1 → 6</text>
    <text x="0" y="40" class="legend__hint">du compartiment le plus alimenté</text>
    <text x="0" y="56" class="legend__hint">au moins alimenté</text>

    <!-- Les alertes -->
    <text x="602" y="110" class="legend">Sous stress</text>
    <g v-for="(a, i) in alerts" :key="a.cls">
      <circle cx="612" :cy="138 + i * 34" r="9" class="lamp" :class="`lamp--${a.cls}`" />
      <text x="630" :y="135 + i * 34" class="lamp__label">{{ a.label }}</text>
      <text x="630" :y="150 + i * 34" class="legend__hint">{{ a.hint }}</text>
    </g>

    <text x="380" y="464" class="hint">le vaisseau de Leia · base Persévérant, phase Analyseur</text>
  </svg>
</template>

<style scoped>
.ship {
  display: block;
  width: 100%;
  max-width: 620px;
  margin: 0 auto;
  height: auto;
}
.hull--stroke * {
  fill: none;
  stroke: var(--line);
  stroke-width: 6;
}
.hull--fill * {
  fill: #0B0E15;
  stroke: none;
}
.glass {
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
}
.engine {
  fill: none;
  stroke: var(--accent);
  stroke-width: 8;
  stroke-linecap: round;
  filter: drop-shadow(0 0 8px var(--accent));
}
.room {
  fill: var(--pcm);
  stroke: var(--pcm);
  stroke-width: 1.5;
}
.room--base {
  stroke: var(--hl);
  stroke-width: 4;
}
.type {
  fill: var(--fg);
  font-family: var(--font);
  font-weight: 700;
  font-size: 15px;
  text-anchor: middle;
}
.room-name {
  fill: var(--fg);
  opacity: .75;
  font-family: var(--font);
  font-size: 11.5px;
  text-anchor: middle;
}
.rank {
  fill: #05070B;
  stroke: var(--pcm);
  stroke-width: 2;
}
.rank__n {
  fill: var(--fg);
  font-family: var(--mono);
  font-weight: 700;
  font-size: 13px;
  text-anchor: middle;
}
.core {
  fill: #000;
  font-family: var(--mono);
  font-weight: 700;
  font-size: 10px;
  text-anchor: middle;
}
.callout {
  stroke: var(--hl);
  stroke-width: 2;
}
.callout--phase { stroke-dasharray: 4 4; }
.call {
  fill: var(--hl);
  font-family: var(--mono);
  font-weight: 700;
  font-size: 14px;
}
.call--base { text-anchor: middle; font-size: 13px; }
.call__hint, .legend__hint {
  fill: var(--muted);
  font-family: var(--mono);
  font-size: 12px;
}
.legend {
  fill: var(--fg);
  font-family: var(--mono);
  font-weight: 700;
  font-size: 14px;
}
.lamp { stroke: #000; stroke-width: 1; }
.lamp--yellow { fill: #FFE81F; filter: drop-shadow(0 0 5px #FFE81F); }
.lamp--orange { fill: #FF8A2B; filter: drop-shadow(0 0 5px #FF8A2B); }
.lamp--red { fill: #FF2B2B; filter: drop-shadow(0 0 5px #FF2B2B); }
.lamp__label {
  fill: var(--fg);
  font-family: var(--font);
  font-weight: 700;
  font-size: 14px;
}
.hint {
  fill: var(--muted);
  font-family: var(--mono);
  font-size: 13px;
  text-anchor: middle;
}
.hint--start { text-anchor: start; }
</style>
