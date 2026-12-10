<!-- Le bonhomme OSBD : yeux = Observation, cœur = Sentiment, ventre = Besoin, main = Demande -->
<template>
  <svg class="osbd" viewBox="0 0 560 360" role="img" aria-label="Le bonhomme OSBD : les yeux observent, le cœur ressent, le ventre porte le besoin, la main tendue fait la demande">
    <!-- Corps -->
    <g class="body">
      <circle cx="280" cy="78" r="46" />
      <path d="M280 124 L280 250" />
      <path d="M280 250 L240 336 M280 250 L320 336" />
      <path d="M280 150 L222 222" />
      <path d="M280 150 L352 176 L410 168" />
    </g>

    <!-- O : les yeux -->
    <g class="part part--o">
      <ellipse cx="262" cy="72" rx="11" ry="7" />
      <ellipse cx="298" cy="72" rx="11" ry="7" />
      <circle class="fill" cx="262" cy="72" r="3.5" />
      <circle class="fill" cx="298" cy="72" r="3.5" />
      <path class="lead" d="M248 68 L196 56" />
      <text x="20" y="32" class="key">O</text>
      <text x="50" y="32" class="label">OBSERVATION</text>
      <text x="50" y="52" class="hint">Je vois, j'entends…</text>
    </g>

    <!-- S : le cœur -->
    <g class="part part--s">
      <path class="fill" d="M280 196 C 262 182, 256 166, 268 160 C 274 156, 280 162, 280 166 C 280 162, 286 156, 292 160 C 304 166, 298 182, 280 196 Z" />
      <path class="lead" d="M262 176 L156 160" />
      <text x="20" y="142" class="key">S</text>
      <text x="50" y="142" class="label">SENTIMENT</text>
      <text x="50" y="162" class="hint">Je me sens…</text>
    </g>

    <!-- B : le ventre -->
    <g class="part part--b">
      <circle cx="280" cy="232" r="15" />
      <circle class="fill" cx="280" cy="232" r="5" />
      <path class="lead" d="M264 236 L130 262" />
      <text x="20" y="260" class="key">B</text>
      <text x="50" y="260" class="label">BESOIN</text>
      <text x="50" y="280" class="hint">Parce que j'ai besoin de…</text>
    </g>

    <!-- D : la main tendue -->
    <g class="part part--d">
      <circle class="fill" cx="418" cy="167" r="10" />
      <path class="lead" d="M432 158 L456 122" />
      <text x="430" y="78" class="key">D</text>
      <text x="460" y="78" class="label">DEMANDE</text>
      <text x="430" y="100" class="hint">Serais-tu d'accord…</text>
    </g>
  </svg>
</template>

<style scoped>
.osbd {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.body * {
  fill: none;
  stroke: var(--fg);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.part ellipse,
.part circle {
  fill: none;
  stroke-width: 4;
  stroke-linecap: round;
}

.part .fill {
  stroke: none;
}

.lead {
  fill: none;
  stroke-width: 2;
  stroke-dasharray: 4 5;
}

.key {
  font-family: var(--title);
  font-size: 26px;
  font-weight: 900;
}

.label {
  font-family: var(--title);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.hint {
  font-family: var(--font);
  font-size: 15px;
  font-style: italic;
  fill: var(--muted);
}

.part--o { --c: var(--accent); }
.part--s { --c: var(--sith); }
.part--b { --c: var(--saber-purple); }
.part--d { --c: var(--hl); }

.part ellipse, .part circle, .part .lead { stroke: var(--c); }
.part .fill, .part .key, .part .label { fill: var(--c); }
</style>
