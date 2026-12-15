<!-- Illustrations de la facilitation (06) : question fermée / ouverte, et une petite scène par outil de la boîte à outils -->
<script setup lang="ts">
defineProps<{ kind: 'question' | 'solo' | 'un-deux-quatre' | 'baton' | 'timebox' | 'parking' | 'vote' | 'poing' | 'main', n?: number }>()

// Une personne vue de face : tête et épaules, posée sur (x, y) = bas des épaules
const person = (x: number, y: number, s = 1) =>
  `M${x - 9 * s} ${y} q0 ${-11 * s} ${9 * s} ${-11 * s} q${9 * s} 0 ${9 * s} ${11 * s} Z M${x - 5 * s} ${y - 17 * s} a${5 * s} ${5 * s} 0 1 0 ${10 * s} 0 a${5 * s} ${5 * s} 0 1 0 ${-10 * s} 0`

// Doigts levés ou repliés (index 0 à 3 de gauche à droite), selon la note de 0 à 5
const raised = (n: number) => (n >= 4 ? [0, 1, 2, 3] : [0, 1, 2].slice(0, n))
const folded = (n: number) => [0, 1, 2, 3].filter(f => !raised(n).includes(f))

const ring = (cx: number, cy: number, r: number, n: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) + 7 }
  })
</script>

<template>
  <!-- Question fermée : deux réponses possibles. Question ouverte : plusieurs pistes -->
  <svg v-if="kind === 'question'" class="outil outil--wide" viewBox="0 0 440 230" role="img" aria-label="Une question fermée mène à oui ou non. Une question ouverte ouvre plusieurs routes : la ceinture, la nébuleuse, le saut court, une autre idée.">
    <defs>
      <marker id="o-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" class="tip" />
      </marker>
    </defs>
    <circle cx="40" cy="44" r="26" class="bubble bubble--muted" />
    <text x="40" y="54" class="qmark qmark--muted">?</text>
    <text x="40" y="92" class="lbl lbl--mid lbl--muted">fermée</text>
    <line x1="72" y1="36" x2="150" y2="22" class="arrow arrow--muted" marker-end="url(#o-arrow)" />
    <line x1="72" y1="52" x2="150" y2="66" class="arrow arrow--muted" marker-end="url(#o-arrow)" />
    <rect x="156" y="8" width="64" height="26" class="answer--muted" /><text x="188" y="26" class="lbl lbl--mid lbl--muted">OUI</text>
    <rect x="156" y="54" width="64" height="26" class="answer--muted" /><text x="188" y="72" class="lbl lbl--mid lbl--muted">NON</text>
    <line x1="0" y1="110" x2="440" y2="110" class="sep" />
    <circle cx="40" cy="170" r="26" class="bubble" />
    <text x="40" y="180" class="qmark">?</text>
    <text x="40" y="218" class="lbl lbl--mid lbl--hl">ouverte</text>
    <g v-for="(r, i) in ['CEINTURE', 'NÉBULEUSE', 'SAUT COURT', '…']" :key="r">
      <line x1="72" :y1="160 + i * 7" x2="196" :y2="130 + i * 30" class="arrow" marker-end="url(#o-arrow)" />
      <rect x="202" :y="118 + i * 30" :width="i === 3 ? 40 : 118" height="24" class="note" />
      <text x="210" :y="135 + i * 30" class="lbl lbl--onhl">{{ r }}</text>
    </g>
  </svg>

  <!-- Une main seule, de 0 à 5 doigts (échelle du ROTI) -->
  <svg v-else-if="kind === 'main'" class="outil outil--main" viewBox="-21 8 42 42" aria-hidden="true">
    <g :class="`hand hand--${n ?? 0}`">
      <template v-if="n !== 5">
        <rect x="-8" y="30" width="16" height="17" rx="4" class="palm" />
        <rect v-for="f in raised(n ?? 0)" :key="f" :x="-8 + f * 4.2" :y="[16, 12, 13, 17][f]" width="3.6" height="20" rx="1.8" class="palm" />
        <circle v-for="f in folded(n ?? 0)" :key="`k${f}`" :cx="-6.2 + f * 4.2" cy="30" r="2.2" class="palm" />
      </template>
      <!-- 5 : la main grande ouverte, doigts écartés -->
      <g v-else>
        <rect x="-8" y="30" width="16" height="17" rx="4" class="palm" />
        <rect v-for="(a, f) in [-16, -6, 6, 16]" :key="`s${f}`" :x="-8 + f * 4.2" :y="[16, 12, 13, 17][f]" width="3.6" height="20" rx="1.8" class="palm" :transform="`rotate(${a} ${-6.2 + f * 4.2} 34)`" />
        <rect x="-10.5" y="27" width="4.6" height="16" rx="2.3" class="palm" transform="rotate(-42 -8.2 42)" />
      </g>
    </g>
  </svg>

  <!-- Scènes 160 × 80 -->
  <svg v-else class="outil" :viewBox="kind === 'un-deux-quatre' || kind === 'poing' ? '0 0 220 80' : '0 0 160 80'" aria-hidden="true">
    <defs>
      <marker :id="`t-arrow-${kind}`" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" class="tip" />
      </marker>
    </defs>

    <!-- Individuel, puis collectif : chaque personne écrit seule, puis on partage autour du tableau -->
    <g v-if="kind === 'solo'">
      <g v-for="(x, i) in [14, 40, 66]" :key="i">
        <path :d="person(x, 44)" class="fig" />
        <rect :x="x - 7" y="50" width="14" height="12" class="note" :transform="`rotate(${i % 2 ? 4 : -4} ${x} 56)`" />
      </g>
      <text x="40" y="76" class="lbl lbl--mid lbl--muted">en silence</text>
      <line x1="84" y1="40" x2="100" y2="40" class="arrow" :marker-end="`url(#t-arrow-${kind})`" />
      <rect x="116" y="18" width="30" height="24" class="board" />
      <rect x="120" y="22" width="9" height="7" class="note" /><rect x="132" y="22" width="9" height="7" class="note" /><rect x="126" y="32" width="9" height="7" class="note" />
      <path v-for="(p, i) in [[110, 62], [131, 66], [152, 62]]" :key="`s${i}`" :d="person(p[0], p[1], .8)" class="fig" />
      <text x="131" y="78" class="lbl lbl--mid lbl--muted">on partage</text>
    </g>

    <!-- 1-2-4-Tous, vu de dessus : seul, à deux, à quatre, puis tout le groupe autour d'une grande table -->
    <g v-else-if="kind === 'un-deux-quatre'">
      <rect x="15" y="30" width="14" height="11" class="note" />
      <circle cx="22" cy="22" r="5" class="head head--hl" />
      <rect x="65" y="29" width="20" height="14" rx="2" class="desk" />
      <circle cx="75" cy="22" r="5" class="head" /><circle cx="75" cy="50" r="5" class="head" />
      <rect x="125" y="26" width="20" height="20" rx="2" class="desk" />
      <circle cx="135" cy="19" r="5" class="head" /><circle cx="135" cy="53" r="5" class="head" />
      <circle cx="118" cy="36" r="5" class="head" /><circle cx="152" cy="36" r="5" class="head" />
      <circle cx="195" cy="36" r="10" class="desk" />
      <circle v-for="(p, i) in ring(195, 29, 17, 9)" :key="i" :cx="p.x" :cy="p.y" r="3.8" class="head" />
      <path v-for="x in [44, 100, 163]" :key="`c${x}`" :d="`M${x} 31 l4 5 -4 5`" class="chevron" />
      <text v-for="(t, i) in ['1', '2', '4', 'Tous']" :key="t" :x="[22, 75, 135, 195][i]" y="76" class="lbl lbl--mid lbl--hl">{{ t }}</text>
    </g>

    <!-- Bâton de parole : en cercle, une seule personne tient le bâton et parle -->
    <g v-else-if="kind === 'baton'">
      <ellipse cx="80" cy="50" rx="58" ry="20" class="table" />
      <path v-for="(p, i) in [[26, 36], [54, 30], [106, 30], [134, 36], [44, 74], [116, 74]]" :key="i" :d="person(p[0], p[1], .8)" class="fig" />
      <path :d="person(80, 74, .9)" class="fig fig--hl" />
      <line x1="90" y1="72" x2="98" y2="50" class="stick" />
      <path d="M62 4 h38 a4 4 0 0 1 4 4 v12 a4 4 0 0 1 -4 4 h-16 l-6 6 v-6 h-16 a4 4 0 0 1 -4 -4 v-12 a4 4 0 0 1 4 -4 z" class="speech" />
      <line x1="68" y1="11" x2="96" y2="11" class="speech-line" /><line x1="68" y1="17" x2="88" y2="17" class="speech-line" />
    </g>

    <!-- Time-box : un minuteur et un ordre du jour minuté -->
    <g v-else-if="kind === 'timebox'">
      <circle cx="34" cy="44" r="26" class="stroke" />
      <rect x="28" y="10" width="12" height="5" class="fill" />
      <path d="M34 44 L34 18 A26 26 0 0 1 58.7 36 Z" class="fill-hl" />
      <line x1="34" y1="44" x2="34" y2="24" class="stroke" />
      <text x="34" y="62" class="lbl lbl--mid">10'</text>
      <g v-for="(r, i) in [['Sujet 1', '10\''], ['Sujet 2', '10\''], ['Sujet 3', '5\'']]" :key="i">
        <rect x="76" :y="16 + i * 20" width="78" height="15" :class="i === 0 ? 'slot slot--hl' : 'slot'" />
        <text x="81" :y="27 + i * 20" :class="i === 0 ? 'lbl lbl--onhl' : 'lbl'">{{ r[0] }}</text>
        <text x="150" :y="27 + i * 20" :class="i === 0 ? 'lbl lbl--end lbl--onhl' : 'lbl lbl--end lbl--muted'">{{ r[1] }}</text>
      </g>
    </g>

    <!-- Parking lot : le hors-sujet part sur un tableau à part -->
    <g v-else-if="kind === 'parking'">
      <rect x="6" y="14" width="56" height="52" class="board" />
      <text x="34" y="10" class="lbl lbl--mid lbl--muted">ordre du jour</text>
      <line x1="14" y1="28" x2="54" y2="28" class="stroke stroke--thin" /><line x1="14" y1="40" x2="54" y2="40" class="stroke stroke--thin" /><line x1="14" y1="52" x2="44" y2="52" class="stroke stroke--thin" />
      <rect x="66" y="22" width="18" height="16" class="note note--red" transform="rotate(-8 75 30)" />
      <path d="M86 30 q14 -14 26 0" class="arrow arrow--curve" :marker-end="`url(#t-arrow-${kind})`" />
      <rect x="104" y="14" width="52" height="52" class="board board--hl" />
      <text x="130" y="36" class="big">P</text>
      <rect x="112" y="44" width="14" height="12" class="note note--red" /><rect x="132" y="46" width="14" height="12" class="note note--red" />
      <text x="130" y="78" class="lbl lbl--mid lbl--muted">on y revient à la fin</text>
    </g>

    <!-- Vote par points : des gommettes sur les post-its, la priorité ressort -->
    <g v-else-if="kind === 'vote'">
      <g v-for="(n, i) in [2, 6, 1, 3]" :key="i">
        <rect :x="8 + i * 38" y="14" width="32" height="32" :class="i === 1 ? 'note' : 'note note--dim'" />
        <circle v-for="k in n" :key="k" :cx="15 + i * 38 + ((k - 1) % 3) * 9" :cy="38 - Math.floor((k - 1) / 3) * 9" r="3.6" class="dot" />
        <text :x="24 + i * 38" y="62" :class="i === 1 ? 'lbl lbl--mid lbl--hl' : 'lbl lbl--mid lbl--muted'">{{ n }}</text>
      </g>
      <text x="80" y="78" class="lbl lbl--mid lbl--muted">3 gommettes par personne</text>
    </g>

    <!-- Fist of Five : six mains, de 0 (poing fermé, je bloque) à 5 (main ouverte, doigts écartés, j'adhère) -->
    <g v-else>
      <g v-for="n in [0, 1, 2, 3, 4, 5]" :key="n" :class="`hand hand--${n}`" :transform="`translate(${22 + n * 35} 0)`">
        <template v-if="n !== 5">
          <rect x="-8" y="30" width="16" height="17" rx="4" class="palm" />
          <rect v-for="f in raised(n)" :key="f" :x="-8 + f * 4.2" :y="[16, 12, 13, 17][f]" width="3.6" height="20" rx="1.8" class="palm" />
          <circle v-for="f in folded(n)" :key="`k${f}`" :cx="-6.2 + f * 4.2" cy="30" r="2.2" class="palm" />
        </template>
          <g v-else>
            <rect x="-8" y="30" width="16" height="17" rx="4" class="palm" />
            <rect v-for="(a, f) in [-16, -6, 6, 16]" :key="`s${f}`" :x="-8 + f * 4.2" :y="[16, 12, 13, 17][f]" width="3.6" height="20" rx="1.8" class="palm" :transform="`rotate(${a} ${-6.2 + f * 4.2} 34)`" />
            <rect x="-10.5" y="27" width="4.6" height="16" rx="2.3" class="palm" transform="rotate(-42 -8.2 42)" />
          </g>
        <text x="0" y="62" class="lbl lbl--mid num">{{ n }}</text>
      </g>
      <text x="22" y="77" class="lbl lbl--mid lbl--red">je bloque</text>
      <text x="197" y="77" class="lbl lbl--mid lbl--hl">j'adhère</text>
    </g>
  </svg>
</template>

<style scoped>
.outil { display: block; width: 100%; height: auto; }
.outil--wide { max-width: 440px; }
.outil--main { width: auto; height: 64px; }
.tip { fill: var(--fg); }
.fig { fill: var(--fg); fill-rule: nonzero; }
.fig--hl { fill: var(--hl); }
.stroke { fill: none; stroke: var(--fg); stroke-width: 3; stroke-linecap: round; }
.stroke--thin { stroke-width: 2; stroke: var(--muted); }
.fill { fill: var(--fg); }
.fill-hl { fill: var(--hl); }
.dot { fill: var(--sith); }
.big { fill: var(--hl); font-family: var(--title); font-weight: 900; font-size: 18px; text-anchor: middle; }
.board { fill: rgba(255, 255, 255, .04); stroke: var(--line); stroke-width: 2; }
.board--hl { stroke: var(--hl); }
.table { fill: rgba(255, 255, 255, .04); stroke: var(--line); stroke-width: 2; }
.stick { stroke: var(--hl); stroke-width: 4; stroke-linecap: round; }
.speech { fill: var(--hl); }
.speech-line { stroke: var(--onhl); stroke-width: 2; }
.slot { fill: none; stroke: var(--line); stroke-width: 1.5; }
.slot--hl { fill: var(--hl); stroke: var(--hl); }

.bubble { fill: var(--hl); }
.bubble--muted { fill: none; stroke: var(--line); stroke-width: 3; }
.qmark { fill: var(--onhl); font-family: var(--title); font-weight: 900; font-size: 28px; text-anchor: middle; }
.qmark--muted { fill: var(--muted); }
.arrow { stroke: var(--fg); stroke-width: 2; fill: none; }
.arrow--muted { stroke: var(--line); }
.answer--muted { fill: none; stroke: var(--line); stroke-width: 2; }
.note { fill: var(--hl); }
.note--red { fill: var(--sith); }
.note--dim { fill: rgba(255, 232, 31, .45); }
.head { fill: var(--fg); }
.head--hl { fill: var(--hl); }
.desk { fill: rgba(255, 255, 255, .06); stroke: var(--muted); stroke-width: 1.5; }
.chevron { fill: none; stroke: var(--muted); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.palm { fill: var(--fg); }
.hand--0 .palm { fill: var(--sith); }
.hand--1 .palm, .hand--2 .palm { fill: var(--muted); }
.hand--4 .palm, .hand--5 .palm { fill: var(--hl); }
.hand--0 .num { fill: var(--sith); }
.hand--4 .num, .hand--5 .num { fill: var(--hl); }
.lbl--red { fill: var(--sith); }
.sep { stroke: var(--line); stroke-dasharray: 4 6; }
.lbl { fill: var(--fg); font-family: var(--mono); font-size: 9.5px; font-weight: 700; }
.outil--wide .lbl { font-size: 13px; }
.lbl--mid { text-anchor: middle; }
.lbl--end { text-anchor: end; }
.lbl--muted { fill: var(--muted); }
.lbl--hl { fill: var(--hl); }
.lbl--onhl { fill: var(--onhl); }
</style>
