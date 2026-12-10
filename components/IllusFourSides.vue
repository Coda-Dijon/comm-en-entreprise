<!-- Le carré de Schulz von Thun : un message à quatre faces, un récepteur à quatre oreilles -->
<template>
  <svg class="four" viewBox="0 0 640 330" role="img" aria-label="Un message carré à quatre faces : fait en haut, appel à droite, relation en bas, révélation de soi à gauche. L'émetteur parle avec quatre bouches, le récepteur écoute avec quatre oreilles">
    <defs>
      <marker id="fs-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" fill="var(--muted)" />
      </marker>
    </defs>

    <!-- Émetteur -->
    <g class="person">
      <circle cx="60" cy="118" r="26" />
      <path d="M60 144 L60 216 M60 160 L28 196 M60 160 L92 196 M60 216 L36 266 M60 216 L84 266" />
      <path d="M92 104 q10 -6 18 0 M94 114 q10 -6 18 0 M94 124 q10 -6 18 0 M92 134 q10 -6 18 0" class="mouths" />
      <text x="60" y="290" class="who">ÉMETTEUR</text>
      <text x="60" y="310" class="hint">4 bouches</text>
    </g>

    <path d="M130 150 L188 150" class="flow" marker-end="url(#fs-arrow)" />
    <path d="M452 150 L510 150" class="flow" marker-end="url(#fs-arrow)" />

    <!-- Le message -->
    <rect x="200" y="40" width="240" height="220" class="msg" />
    <text x="320" y="156" class="msg__title">MESSAGE</text>

    <line x1="200" y1="40" x2="440" y2="40" class="side side--fait" />
    <line x1="440" y1="40" x2="440" y2="260" class="side side--appel" />
    <line x1="200" y1="260" x2="440" y2="260" class="side side--relation" />
    <line x1="200" y1="40" x2="200" y2="260" class="side side--soi" />

    <text x="320" y="72" class="face face--fait">FAIT</text>
    <text x="320" y="242" class="face face--relation">RELATION</text>
    <text x="226" y="150" class="face face--soi" transform="rotate(-90 226 150)">RÉVÉLATION DE SOI</text>
    <text x="414" y="150" class="face face--appel" transform="rotate(90 414 150)">APPEL</text>

    <!-- Récepteur -->
    <g class="person">
      <circle cx="580" cy="118" r="26" />
      <path d="M580 144 L580 216 M580 160 L548 196 M580 160 L612 196 M580 216 L556 266 M580 216 L604 266" />
      <path d="M552 98 a7 7 0 0 0 0 14" class="ear ear--fait" />
      <path d="M552 114 a7 7 0 0 0 0 14" class="ear ear--soi" />
      <path d="M608 98 a7 7 0 0 1 0 14" class="ear ear--relation" />
      <path d="M608 114 a7 7 0 0 1 0 14" class="ear ear--appel" />
      <text x="580" y="290" class="who">RÉCEPTEUR</text>
      <text x="580" y="310" class="hint">4 oreilles</text>
    </g>
  </svg>
</template>

<style scoped>
.four {
  display: block;
  width: 100%;
  height: auto;
}

text { text-anchor: middle; }

.person circle,
.person path {
  fill: none;
  stroke: var(--fg);
  stroke-width: 4;
  stroke-linecap: round;
}

.person .mouths {
  stroke: var(--muted);
  stroke-width: 3;
}

.who {
  font-family: var(--title);
  font-size: 14px;
  font-weight: 700;
  fill: var(--fg);
}

.hint {
  font-family: var(--font);
  font-size: 14px;
  font-style: italic;
  fill: var(--muted);
}

.flow {
  stroke: var(--muted);
  stroke-width: 3;
}

.msg {
  fill: rgba(255, 255, 255, 0.03);
}

.msg__title {
  font-family: var(--title);
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 0.12em;
  fill: var(--fg);
}

.side {
  stroke: var(--c);
  stroke-width: 10;
  stroke-linecap: square;
  filter: drop-shadow(0 0 5px var(--c));
}

.face {
  font-family: var(--title);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  fill: var(--c);
}

.person .ear {
  stroke: var(--c);
  stroke-width: 5;
}

.side--fait, .face--fait, .ear--fait { --c: var(--accent); }
.side--soi, .face--soi, .ear--soi { --c: var(--saber-purple); }
.side--relation, .face--relation, .ear--relation { --c: var(--sith); }
.side--appel, .face--appel, .ear--appel { --c: var(--hl); }
</style>
