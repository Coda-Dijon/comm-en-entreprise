<!-- Six croquis d'exemple pour la grammaire visuelle (05) : un par verbe, dessinés comme au paperboard -->
<script setup lang="ts">
defineProps<{ kind: 'metaphore' | 'ordonner' | 'delimiter' | 'relier' | 'grouper' | 'cartographier' }>()

const labels: Record<string, string> = {
  metaphore: "Un voilier : le vent pousse, l'ancre freine, des rochers barrent la route, l'île est le but.",
  ordonner: 'Une frise : briefing, décollage, saut, arrivée, de gauche à droite.',
  delimiter: 'Deux zones : ce que la mission traite, ce qu\'elle laisse de côté.',
  relier: 'Des boîtes et des flèches : le départ attend le carburant, les pilotes et le hangar.',
  grouper: 'Deux familles de post-its entourées et nommées : risques, idées.',
  cartographier: "Trois cercles : qui décide au centre, qui participe autour, qui est à informer au bord.",
}
</script>

<template>
  <svg class="gram" viewBox="0 0 300 110" role="img" :aria-label="labels[kind]">
    <defs>
      <marker :id="`g-arrow-${kind}`" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" class="tip" />
      </marker>
    </defs>

    <!-- Métaphore : le voilier -->
    <g v-if="kind === 'metaphore'">
      <path d="M8 76 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" class="sea" />
      <line x1="10" y1="30" x2="60" y2="30" class="wind" :marker-end="`url(#g-arrow-${kind})`" />
      <line x1="20" y1="44" x2="62" y2="44" class="wind" :marker-end="`url(#g-arrow-${kind})`" />
      <text x="12" y="20" class="lbl lbl--accent">vent</text>
      <path d="M78 70 L132 70 L124 80 L86 80 Z" class="hull" />
      <line x1="104" y1="70" x2="104" y2="18" class="mast" />
      <path d="M106 20 L128 66 L106 66 Z" class="sail" />
      <line x1="96" y1="80" x2="96" y2="100" class="rope" />
      <path d="M90 98 q6 6 12 0 M96 94 v6" class="rope" />
      <text x="40" y="104" class="lbl">ancre</text>
      <path d="M176 76 l10 -16 l8 10 l6 -6 l8 12 Z" class="rock" />
      <text x="174" y="52" class="lbl lbl--red">rochers</text>
      <path d="M240 76 q22 -20 50 0 Z" class="island" />
      <line x1="262" y1="64" x2="262" y2="38" class="mast" />
      <path d="M262 38 q-12 -2 -16 6 M262 38 q12 -2 16 6" class="palm" />
      <text x="246" y="26" class="lbl lbl--hl">but</text>
    </g>

    <!-- Ordonner : la frise -->
    <g v-else-if="kind === 'ordonner'">
      <line x1="10" y1="60" x2="290" y2="60" class="axis" :marker-end="`url(#g-arrow-${kind})`" />
      <g v-for="(s, i) in ['Briefing', 'Décollage', 'Saut', 'Arrivée']" :key="s">
        <circle :cx="40 + i * 72" cy="60" r="7" :class="i === 3 ? 'dot dot--hl' : 'dot'" />
        <text :x="40 + i * 72" :y="i % 2 ? 92 : 38" class="lbl lbl--mid">{{ s }}</text>
        <text :x="40 + i * 72" :y="i % 2 ? 106 : 24" class="lbl lbl--mid lbl--muted">{{ ['5h', '6h', '6h30', '9h'][i] }}</text>
      </g>
    </g>

    <!-- Délimiter : dedans / dehors -->
    <g v-else-if="kind === 'delimiter'">
      <rect x="8" y="8" width="150" height="94" rx="6" class="zone zone--in" />
      <text x="18" y="26" class="lbl lbl--hl">DANS LA MISSION</text>
      <rect x="22" y="38" width="56" height="26" class="note" /><rect x="88" y="38" width="56" height="26" class="note" />
      <rect x="22" y="70" width="56" height="24" class="note" />
      <rect x="170" y="8" width="122" height="94" rx="6" class="zone zone--out" />
      <text x="180" y="26" class="lbl lbl--muted">HORS MISSION</text>
      <rect x="184" y="40" width="48" height="24" class="note note--ghost" /><rect x="238" y="58" width="44" height="24" class="note note--ghost" />
    </g>

    <!-- Relier : les dépendances -->
    <g v-else-if="kind === 'relier'">
      <g v-for="(n, i) in ['Carburant', 'Pilotes', 'Hangar']" :key="n">
        <rect x="8" :y="6 + i * 35" width="92" height="26" rx="4" class="box" />
        <text x="54" :y="24 + i * 35" class="lbl lbl--mid">{{ n }}</text>
        <line x1="102" :y1="19 + i * 35" x2="196" :y2="55" :class="i === 0 ? 'link link--red' : 'link'" :marker-end="`url(#g-arrow-${kind})`" />
      </g>
      <text x="124" y="20" class="lbl lbl--red">bloque</text>
      <rect x="200" y="40" width="92" height="30" rx="4" class="box box--hl" />
      <text x="246" y="60" class="lbl lbl--mid lbl--onhl">Départ</text>
    </g>

    <!-- Grouper : des familles nommées -->
    <g v-else-if="kind === 'grouper'">
      <ellipse cx="72" cy="62" rx="66" ry="44" class="cluster" />
      <text x="72" y="16" class="lbl lbl--mid lbl--red">RISQUES</text>
      <rect x="30" y="38" width="38" height="28" class="note note--red" transform="rotate(-4 49 52)" />
      <rect x="76" y="40" width="38" height="28" class="note note--red" transform="rotate(3 95 54)" />
      <rect x="52" y="72" width="38" height="26" class="note note--red" />
      <ellipse cx="226" cy="62" rx="66" ry="44" class="cluster" />
      <text x="226" y="16" class="lbl lbl--mid lbl--hl">IDÉES</text>
      <rect x="186" y="40" width="38" height="28" class="note" transform="rotate(3 205 54)" />
      <rect x="230" y="38" width="38" height="28" class="note" transform="rotate(-3 249 52)" />
      <rect x="208" y="72" width="38" height="26" class="note" />
    </g>

    <!-- Cartographier : les parties prenantes -->
    <g v-else>
      <circle cx="150" cy="56" r="52" class="ring" />
      <circle cx="150" cy="56" r="34" class="ring" />
      <circle cx="150" cy="56" r="16" class="ring ring--hl" />
      <text x="150" y="60" class="lbl lbl--mid lbl--onhl">Leia</text>
      <circle cx="124" cy="42" r="5" class="dot" /><text x="114" y="46" class="lbl lbl--end">Han</text>
      <circle cx="180" cy="66" r="5" class="dot" /><text x="190" y="70" class="lbl">Chewie</text>
      <circle cx="196" cy="26" r="5" class="dot dot--muted" /><text x="206" y="24" class="lbl lbl--muted">Lando</text>
      <text x="8" y="24" class="lbl lbl--hl">décide</text>
      <text x="8" y="56" class="lbl">participe</text>
      <text x="8" y="88" class="lbl lbl--muted">à informer</text>
    </g>
  </svg>
</template>

<style scoped>
.gram { display: block; width: 100%; height: auto; }
.lbl { fill: var(--fg); font-family: var(--mono); font-size: 11px; font-weight: 700; }
.lbl--mid { text-anchor: middle; }
.lbl--end { text-anchor: end; }
.lbl--hl { fill: var(--hl); }
.lbl--accent { fill: var(--accent); }
.lbl--red { fill: var(--sith); }
.lbl--muted { fill: var(--muted); }
.lbl--onhl { fill: var(--onhl); }
.tip { fill: var(--fg); }

.sea { fill: none; stroke: var(--accent); stroke-width: 2; opacity: .7; }
.wind { stroke: var(--accent); stroke-width: 2.5; }
.hull { fill: var(--fg); }
.mast { stroke: var(--fg); stroke-width: 2.5; }
.sail { fill: var(--hl); }
.rope { fill: none; stroke: var(--muted); stroke-width: 2; }
.rock { fill: var(--sith); }
.island { fill: var(--hl); }
.palm { fill: none; stroke: var(--fg); stroke-width: 2.5; }

.axis { stroke: var(--fg); stroke-width: 3; }
.dot { fill: var(--fg); }
.dot--hl { fill: var(--hl); }
.dot--muted { fill: var(--muted); }

.zone { fill: rgba(255, 255, 255, .03); stroke-width: 3; }
.zone--in { stroke: var(--hl); }
.zone--out { stroke: var(--line); stroke-dasharray: 7 5; }
.note { fill: var(--hl); }
.note--ghost { fill: var(--line); }
.note--red { fill: var(--sith); }

.box { fill: rgba(5, 7, 13, .9); stroke: var(--fg); stroke-width: 2; }
.box--hl { fill: var(--hl); stroke: var(--hl); }
.link { stroke: var(--fg); stroke-width: 2; }
.link--red { stroke: var(--sith); stroke-width: 3; }

.cluster { fill: none; stroke: var(--muted); stroke-width: 2; stroke-dasharray: 5 4; }

.ring { fill: none; stroke: var(--line); stroke-width: 2.5; }
.ring--hl { fill: var(--hl); stroke: var(--hl); }
</style>
