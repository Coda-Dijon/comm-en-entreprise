<!-- Le canevas de préparation d'une réunion (06) : le but au centre, quatre zones autour -->
<script setup lang="ts">
const zones = [
  { key: 'personnes', title: 'Personnes', q: ['Qui doit être là ?', 'Que préparer avant ?'], x: 18, y: 34, anchor: 'start' },
  { key: 'espace', title: 'Espace', q: ['Tables, murs, matériel ?', 'En salle ou en ligne ?'], x: 582, y: 34, anchor: 'end' },
  { key: 'processus', title: 'Processus', q: ['Ouvrir, explorer, décider,', 'clore : quelles étapes ?'], x: 18, y: 262, anchor: 'start' },
  { key: 'moi', title: 'Moi', q: ['Ma voix, mon énergie,', 'ma casquette'], x: 582, y: 262, anchor: 'end' },
]
</script>

<template>
  <svg class="canevas" viewBox="0 -38 600 378" role="img" aria-label="Le canevas de préparation : le but au centre (pourquoi cette réunion, qu'en retirer) ; autour, les personnes, l'espace, le processus et moi, la personne qui anime.">
    <rect x="2" y="-36" width="596" height="40" class="band" />
    <text x="300" y="-9" class="band-title">Canevas de préparation à la facilitation</text>
    <rect x="2" y="2" width="596" height="336" class="frame" />
    <path d="M300 2 C300 90 330 120 300 170" class="cut" />
    <path d="M2 180 C120 190 200 175 240 170" class="cut" />
    <path d="M598 180 C480 190 400 175 360 170" class="cut" />
    <path d="M300 338 C300 260 280 230 300 210" class="cut" />

    <g v-for="z in zones" :key="z.key">
      <text :x="z.x" :y="z.y" class="zone-title" :text-anchor="z.anchor">{{ z.title }}</text>
      <text v-for="(l, i) in z.q" :key="i" :x="z.x" :y="z.y + 22 + i * 17" class="zone-q" :text-anchor="z.anchor">{{ l }}</text>
    </g>

    <!-- Pictogrammes des zones -->
    <g class="ico">
      <!-- Personnes : trois casques de pilote -->
      <g transform="translate(192 22)">
        <g v-for="x in [0, 22, 44]" :key="x" :transform="`translate(${x} 0)`">
          <path d="M-9 4 a9 9 0 0 1 18 0 v7 h-18 z" class="ico-fill" />
          <rect x="-7" y="1" width="14" height="5" rx="1.5" class="ico-hl" />
          <line x1="0" y1="-7" x2="0" y2="-1" class="ico-stripe" />
        </g>
      </g>
      <!-- Espace : le hangar et son chasseur -->
      <g transform="translate(428 10) scale(.8)">
        <path d="M0 36 V14 L23 2 L46 14 V36" class="ico-line" />
        <path d="M23 15 l4 13 h-8 z" class="ico-hl" />
        <line x1="11" y1="27" x2="35" y2="27" class="ico-line" />
        <line x1="-4" y1="36" x2="50" y2="36" class="ico-line" />
      </g>
      <!-- Processus : une route d'hyperespace, étape par étape -->
      <g transform="translate(180 252)">
        <path d="M0 14 L14 -4 L32 6" class="ico-route" />
        <circle cx="0" cy="14" r="4" class="ico-fill" /><circle cx="14" cy="-4" r="4" class="ico-fill" /><circle cx="32" cy="6" r="6" class="ico-hl" />
        <path d="M40 -10 v6 M37 -7 h6 M-6 -8 v4 M-8 -6 h4" class="ico-star" />
      </g>
      <!-- Moi : le sabre laser -->
      <g transform="translate(512 244) rotate(-35)">
        <line x1="0" y1="2" x2="0" y2="-30" class="ico-blade" />
        <rect x="-3.5" y="2" width="7" height="17" rx="1.5" class="ico-fill" />
        <rect x="-5" y="2" width="10" height="3" class="ico-fill" />
      </g>
    </g>

    <circle cx="300" cy="170" r="82" class="goal" />
    <g transform="translate(300 128)">
      <circle r="12" class="target" /><path d="M0 -18 v10 M0 18 v-10 M-18 0 h10 M18 0 h-10" class="target" /><circle r="2.8" class="target-dot" />
    </g>
    <text x="300" y="170" class="goal-title">But</text>
    <text x="300" y="194" class="goal-q">Pourquoi ? Pour</text>
    <text x="300" y="211" class="goal-q">obtenir quoi ?</text>
  </svg>
</template>

<style scoped>
.canevas { display: block; width: 100%; height: auto; }
.band { fill: var(--hl); }
.band-title { fill: var(--onhl); font-family: var(--title); font-weight: 900; font-size: 19px; text-anchor: middle; text-transform: uppercase; letter-spacing: .03em; }
.frame { fill: rgba(255, 255, 255, .03); stroke: var(--line); stroke-width: 3; }
.cut { fill: none; stroke: var(--line); stroke-width: 3; }
.zone-title { fill: var(--accent); font-family: var(--title); font-weight: 900; font-size: 19px; text-transform: uppercase; letter-spacing: .04em; }
.zone-q { fill: var(--fg); font-family: var(--font); font-size: 14px; }
.goal { fill: var(--hl); }
.goal-title { fill: var(--onhl); font-family: var(--title); font-weight: 900; font-size: 22px; text-anchor: middle; text-transform: uppercase; }
.goal-q { fill: var(--onhl); font-family: var(--font); font-weight: 700; font-size: 14px; text-anchor: middle; }
.target { fill: none; stroke: var(--onhl); stroke-width: 2.5; }
.target-dot { fill: var(--sith); }
.ico-fill { fill: var(--muted); }
.ico-stripe { stroke: var(--sith); stroke-width: 2.5; }
.ico-route { fill: none; stroke: var(--accent); stroke-width: 2.5; stroke-dasharray: 4 4; }
.ico-star { stroke: var(--fg); stroke-width: 1.8; stroke-linecap: round; }
.ico-blade { stroke: var(--hl); stroke-width: 4.5; stroke-linecap: round; filter: drop-shadow(0 0 4px var(--hl)); }
.ico-line { fill: none; stroke: var(--muted); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
.ico-hl { fill: var(--hl); }
</style>
