<!-- Le daily qui tourne mal : l'équipage debout devant son tableau, chaque personnage joue sa carte -->
<script setup lang="ts">
// Buste vu de face, posé au sol (y = 238) : le haut des épaules est en y
const FLOOR = 238
const body = (x: number, y: number, w = 18) =>
  `M${x - w} ${FLOOR} L${x - w} ${y + 14} Q${x - w} ${y} ${x} ${y} Q${x + w} ${y} ${x + w} ${y + 14} L${x + w} ${FLOOR} Z`
</script>

<template>
  <svg class="hell" viewBox="0 0 360 244" role="img" aria-label="Six personnages debout devant le tableau de mission : une silhouette encapuchonnée, un droïde, un petit maître aux grandes oreilles, une personne qui monopolise la parole, une qui dort et une sur son téléphone. Le minuteur affiche 32 minutes au lieu de 15.">
    <!-- Le tableau de mission -->
    <rect x="14" y="8" width="300" height="118" rx="4" class="board" />
    <line x1="114" y1="8" x2="114" y2="126" class="col" />
    <line x1="214" y1="8" x2="214" y2="126" class="col" />
    <text x="64" y="24" class="head">À FAIRE</text>
    <text x="164" y="24" class="head">EN COURS</text>
    <text x="264" y="24" class="head">FAIT</text>
    <rect x="30" y="34" width="34" height="22" class="note" />
    <rect x="72" y="36" width="34" height="22" class="note" />
    <rect x="34" y="64" width="34" height="22" class="note" />
    <rect x="128" y="34" width="34" height="22" class="note" />
    <rect x="170" y="38" width="34" height="22" class="note note--blocked" transform="rotate(8 187 49)" />
    <rect x="136" y="70" width="34" height="22" class="note" transform="rotate(-14 153 81)" />
    <rect x="234" y="96" width="34" height="22" class="note note--fallen" transform="rotate(32 251 107)" />

    <!-- Le minuteur explose -->
    <circle cx="326" cy="40" r="26" class="timer" />
    <text x="326" y="34" class="timer__old">15'</text>
    <line x1="315" y1="34" x2="337" y2="26" class="timer__strike" />
    <text x="326" y="56" class="timer__txt">32'</text>

    <!-- 1 · La silhouette encapuchonnée -->
    <path :d="body(40, 200)" class="fig fig--sith" />
    <path d="M26 192 Q25 168 40 165 Q55 168 54 192 Z" class="hood" />
    <circle cx="40" cy="185" r="8" class="face--dark" />

    <!-- 2 · Le droïde -->
    <path :d="body(96, 200, 16)" class="fig" />
    <rect x="85" y="172" width="22" height="24" rx="6" class="droid" />
    <circle cx="91" cy="182" r="2.6" class="eye" />
    <circle cx="101" cy="182" r="2.6" class="eye" />
    <line x1="96" y1="172" x2="96" y2="163" class="antenna" />
    <circle cx="96" cy="162" r="2" class="eye" />

    <!-- 3 · Le petit maître aux grandes oreilles -->
    <path :d="body(150, 214, 14)" class="fig fig--accent" />
    <path d="M141 200 L124 192 L140 207 Z M159 200 L176 192 L160 207 Z" class="ears" />
    <circle cx="150" cy="202" r="10" class="fig fig--accent" />

    <!-- 4 · Celle ou celui qui monopolise la parole -->
    <path :d="body(208, 200)" class="fig fig--hl" />
    <circle cx="208" cy="186" r="11" class="fig fig--hl" />
    <path d="M218 170 L240 156 Q236 134 256 134 L332 134 Q350 134 350 146 L350 154 Q350 166 332 166 L256 166 Q246 166 242 162 Z" class="bubble" />
    <text x="296" y="155" class="bubble__txt">BLA BLA BLA…</text>

    <!-- 5 · Celle ou celui qui dort -->
    <path :d="body(266, 200)" class="fig" />
    <circle cx="272" cy="190" r="11" class="fig" />
    <text x="284" y="182" class="zzz">z</text>
    <text x="292" y="174" class="zzz zzz--big">Z</text>

    <!-- 6 · Celle ou celui qui regarde son téléphone -->
    <path :d="body(322, 200)" class="fig" />
    <circle cx="320" cy="190" r="11" class="fig" />
    <rect x="312" y="210" width="12" height="18" rx="2" class="phone" />

    <line x1="6" y1="239" x2="354" y2="239" class="floor" />
  </svg>
</template>

<style scoped>
.hell { display: block; width: 100%; height: auto; }

.board { fill: rgba(5, 7, 13, .7); stroke: var(--line); stroke-width: 3; }
.col { stroke: var(--line); stroke-width: 2; stroke-dasharray: 5 4; }
.head { fill: var(--muted); font: 700 10px var(--mono); text-anchor: middle; letter-spacing: .08em; }
.note { fill: var(--hl); }
.note--blocked { fill: var(--sith); }
.note--fallen { opacity: .55; }

.timer { fill: #05070d; stroke: var(--sith); stroke-width: 3; filter: drop-shadow(0 0 6px var(--sith)); }
.timer__old { fill: var(--muted); font: 700 11px var(--mono); text-anchor: middle; }
.timer__strike { stroke: var(--sith); stroke-width: 2; }
.timer__txt { fill: var(--sith); font: 700 17px var(--mono); text-anchor: middle; }

.fig { fill: rgba(255, 255, 255, .08); stroke: var(--fg); stroke-width: 3; stroke-linejoin: round; }
.fig--sith { stroke: var(--sith); fill: rgba(255, 43, 43, .12); }
.fig--accent { stroke: var(--accent); fill: rgba(75, 213, 238, .14); }
.fig--hl { stroke: var(--hl); fill: var(--hl); filter: drop-shadow(0 0 6px var(--hl)); }
.hood { fill: #05070d; stroke: var(--sith); stroke-width: 3; stroke-linejoin: round; }
.face--dark { fill: #000; }
.droid { fill: rgba(255, 232, 31, .16); stroke: var(--fg); stroke-width: 3; }
.eye { fill: var(--accent); }
.antenna { stroke: var(--fg); stroke-width: 2; }
.ears { fill: rgba(75, 213, 238, .14); stroke: var(--accent); stroke-width: 3; stroke-linejoin: round; }

.bubble { fill: var(--hl); }
.bubble__txt { fill: var(--onhl); font: 700 12px var(--mono); text-anchor: middle; }
.zzz { fill: var(--muted); font: 700 12px var(--mono); }
.zzz--big { font-size: 16px; }
.phone { fill: var(--accent); filter: drop-shadow(0 0 6px var(--accent)); }

.floor { stroke: var(--line); stroke-width: 2; }
</style>
