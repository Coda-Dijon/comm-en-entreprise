<!-- Troika Consulting (Liberating Structures) : les quatre temps d'un tour, vus de profil.
     Le client en jaune à gauche, les deux consultants en bleu à droite.
     Au 3e temps, le client tourne le dos et écoute les consultants parler entre eux. -->
<template>
  <svg class="troika" viewBox="0 0 1000 280" role="img"
    aria-label="Quatre temps. 1 : le client raconte ce qu'il a vécu en CNV, 2 minutes. 2 : les consultants posent des questions, sans conseiller, 1 minute. 3 : le client tourne le dos et écoute, les consultants en parlent entre eux, 5 minutes. 4 : le client se retourne et dit ce qu'il garde, 2 minutes.">
    <g v-for="(p, i) in panels" :key="i" :transform="`translate(${i * 250} 0)`">
      <rect x="6" y="6" width="238" height="268" rx="14" class="panel" :class="{ 'panel--key': i === 2 }" />
      <text x="24" y="38" class="num">{{ i + 1 }}</text>
      <text x="226" y="38" class="dur">{{ p.dur }}</text>

      <line x1="22" y1="196" x2="228" y2="196" class="ground" />

      <!-- Personnages de profil : face = 1 regarde à droite, -1 à gauche -->
      <g v-for="(m, j) in p.people" :key="j" :transform="`translate(${m.x} 196) scale(${m.face} 1)`"
        :class="['person', m.role === 'k' ? 'person--k' : 'person--c']">
        <path d="M-17 0 L-17 -27 Q-17 -44 0 -44 Q17 -44 17 -27 L17 0 Z" />
        <circle cy="-58" r="13" />
        <path d="M11 -62 Q17 -58 12 -53 Z" />
        <circle cx="5" cy="-61" r="2.4" class="eye" />
      </g>

      <!-- Bulles -->
      <g v-for="(b, j) in p.bubbles" :key="`b${j}`" :class="['bubble', b.hl ? 'bubble--hl' : '']">
        <path :d="`M${b.tail[0] - 7} ${b.y + b.h - 1} L${b.tail[1]} ${b.tail[2]} L${b.tail[0] + 7} ${b.y + b.h - 1}`" class="bubble__tail" />
        <rect :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="10" class="bubble__box" />
        <path :d="`M${b.tail[0] - 6} ${b.y + b.h} L${b.tail[0] + 6} ${b.y + b.h}`" class="bubble__seam" />
        <text :x="b.x + b.w / 2" :y="b.y + b.h / 2 + 5" class="bubble__txt" :class="{ 'bubble__txt--s': b.small }">{{ b.text }}</text>
      </g>

      <!-- Au 3e temps : le client écoute, de dos -->
      <template v-if="i === 2">
        <path d="M84 128 Q90 138 84 148" class="ear" />
        <path d="M93 122 Q102 138 93 154" class="ear" />
      </template>

      <text x="125" y="232" class="label">{{ p.label }}</text>
      <text x="125" y="254" class="sub">{{ p.sub }}</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const client = (face: number) => ({ x: 62, face, role: 'k' })
const facing = [{ x: 158, face: -1, role: 'c' }, { x: 208, face: -1, role: 'c' }]

const panels = [
  {
    dur: "2'", label: 'Le client raconte', sub: "ce qu'il a vécu, en CNV",
    people: [client(1), ...facing],
    bubbles: [{ x: 22, y: 58, w: 120, h: 40, text: 'O · S · B · D', hl: true, tail: [60, 64, 124] }],
  },
  {
    dur: "1'", label: 'Les consultants', sub: 'questionnent, sans conseiller',
    people: [client(1), ...facing],
    bubbles: [
      { x: 138, y: 64, w: 38, h: 38, text: '?', tail: [160, 154, 124] },
      { x: 190, y: 64, w: 38, h: 38, text: '?', tail: [210, 204, 124] },
    ],
  },
  {
    dur: "5'", label: 'Le client écoute', sub: 'dos tourné, sans répondre',
    people: [client(-1), { x: 154, face: 1, role: 'c' }, { x: 210, face: -1, role: 'c' }],
    bubbles: [
      { x: 100, y: 58, w: 66, h: 36, text: 'rôle ?', small: true, tail: [148, 152, 124] },
      { x: 170, y: 58, w: 70, h: 36, text: 'besoin ?', small: true, tail: [208, 210, 124] },
    ],
  },
  {
    dur: "2'", label: 'Le client revient', sub: "et dit ce qu'il garde",
    people: [client(1), ...facing],
    bubbles: [{ x: 22, y: 58, w: 120, h: 40, text: 'Je garde…', hl: true, tail: [60, 64, 124] }],
  },
]
</script>

<style scoped>
.troika { display: block; width: 100%; max-height: 255px; height: auto; margin: 0 auto; }
.panel { fill: rgba(255, 255, 255, .03); stroke: var(--line); stroke-width: 2; }
.panel--key { stroke: var(--hl); filter: drop-shadow(0 0 8px rgba(255, 232, 31, .35)); }
.num { fill: var(--accent); font-family: var(--title); font-weight: 700; font-size: 22px; }
.dur { fill: var(--hl); font-family: var(--title); font-weight: 700; font-size: 22px; text-anchor: end; }
.ground { stroke: var(--line); stroke-width: 2; }
.person--c { fill: var(--accent); filter: drop-shadow(0 0 5px rgba(75, 213, 238, .55)); }
.person--k { fill: var(--hl); filter: drop-shadow(0 0 5px rgba(255, 232, 31, .55)); }
.person .eye { fill: #05070B; }
.bubble__box, .bubble__tail { fill: #0B1018; stroke: var(--accent); stroke-width: 2; stroke-linejoin: round; }
.bubble__seam { stroke: #0B1018; stroke-width: 3; }
.bubble--hl .bubble__box, .bubble--hl .bubble__tail { stroke: var(--hl); }
.bubble__txt { fill: var(--accent); font-family: var(--title); font-weight: 700; font-size: 17px; text-anchor: middle; }
.bubble__txt--s { font-family: var(--font); font-size: 14px; }
.bubble--hl .bubble__txt { fill: var(--hl); }
.ear { fill: none; stroke: var(--hl); stroke-width: 3; stroke-linecap: round; }
.label { fill: var(--fg); font-family: var(--title); font-weight: 700; font-size: 14px; text-anchor: middle; text-transform: uppercase; letter-spacing: .04em; }
.sub { fill: var(--muted); font-family: var(--font); font-size: 14px; text-anchor: middle; }
</style>
