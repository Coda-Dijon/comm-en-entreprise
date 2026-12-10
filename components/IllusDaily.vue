<!-- Un daily classique vu de dessus : l'équipe debout devant son tableau, 15 minutes chrono -->
<template>
  <svg class="daily" viewBox="0 0 460 330" role="img" aria-label="Vue de dessus : l'équipe debout en arc de cercle devant le tableau, avec un minuteur de quinze minutes">
    <!-- Le tableau -->
    <rect x="70" y="14" width="320" height="96" class="board" />
    <line x1="150" y1="14" x2="150" y2="110" class="col" />
    <line x1="230" y1="14" x2="230" y2="110" class="col" />
    <line x1="310" y1="14" x2="310" y2="110" class="col" />
    <rect x="84" y="30" width="50" height="22" class="note" />
    <rect x="84" y="60" width="50" height="22" class="note" />
    <rect x="164" y="30" width="50" height="22" class="note" />
    <rect x="244" y="30" width="50" height="22" class="note note--blocked" />
    <rect x="324" y="30" width="50" height="22" class="note" />
    <rect x="324" y="60" width="50" height="22" class="note" />

    <!-- L'équipe en arc de cercle -->
    <g class="team">
      <circle cx="80" cy="190" r="20" />
      <circle cx="140" cy="240" r="20" />
      <circle cx="230" cy="262" r="20" class="is-talking" />
      <circle cx="320" cy="240" r="20" />
      <circle cx="380" cy="190" r="20" />
    </g>
    <path d="M230 236 L230 128" class="look" />

    <!-- Le minuteur -->
    <circle cx="420" cy="290" r="30" class="timer" />
    <text x="420" y="300" class="timer__txt">15'</text>

    <text x="40" y="306" class="hint">debout, devant le tableau</text>
  </svg>
</template>

<style scoped>
.daily {
  display: block;
  width: 100%;
  max-width: 380px;
  margin: 0 auto;
  height: auto;
}

.board {
  fill: rgba(5, 7, 13, 0.7);
  stroke: var(--line);
  stroke-width: 3;
}

.col {
  stroke: var(--line);
  stroke-width: 2;
  stroke-dasharray: 5 4;
}

.note { fill: var(--hl); }
.note--blocked { fill: var(--sith); }

.team circle {
  fill: rgba(79, 216, 255, 0.12);
  stroke: var(--accent);
  stroke-width: 4;
}

.team .is-talking {
  fill: var(--hl);
  stroke: var(--hl);
  filter: drop-shadow(0 0 8px var(--hl));
}

.look {
  stroke: var(--hl);
  stroke-width: 2;
  stroke-dasharray: 4 5;
}

.timer {
  fill: none;
  stroke: var(--hl);
  stroke-width: 3;
}

.timer__txt {
  text-anchor: middle;
  font-family: var(--title);
  font-size: 16px;
  font-weight: 900;
  fill: var(--fg);
}

.hint {
  font-family: var(--font);
  font-size: 14px;
  font-style: italic;
  fill: var(--muted);
}
</style>
