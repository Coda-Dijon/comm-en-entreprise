<!-- Émetteur → canal bruité → récepteur, avec la boucle de feedback que Shannon n'avait pas -->
<script setup lang="ts">
// Un signal propre au départ, déformé après le passage du bruit
const points: string[] = []
for (let x = 150; x <= 490; x += 4) {
  const noisy = x > 320
  const jitter = noisy ? Math.sin(x * 1.7) * 7 + Math.cos(x * 0.9) * 5 : 0
  const y = 130 + Math.sin((x - 150) / 14) * 16 + jitter
  points.push(`${x},${y.toFixed(1)}`)
}
const wave = `M${points.join(' L')}`
</script>

<template>
  <svg class="shannon" viewBox="0 0 640 310" role="img" aria-label="Un émetteur encode un message, le signal traverse un canal où le bruit le déforme, le récepteur le décode, et une boucle de feedback revient vers l'émetteur">
    <defs>
      <marker id="sh-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 Z" class="arrowhead" />
      </marker>
      <marker id="sh-arrow-hl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 Z" class="arrowhead arrowhead--hl" />
      </marker>
    </defs>

    <!-- Émetteur -->
    <rect x="10" y="90" width="130" height="80" class="box" />
    <text x="75" y="128" class="title">ÉMETTEUR</text>
    <text x="75" y="152" class="small">encode</text>

    <!-- Canal -->
    <path :d="wave" class="wave" marker-end="url(#sh-arrow)" />
    <text x="235" y="96" class="small">message</text>
    <text x="420" y="96" class="small small--sith">message déformé</text>

    <!-- Bruit -->
    <rect x="270" y="8" width="110" height="40" class="box box--sith" />
    <text x="325" y="34" class="title title--sith">BRUIT</text>
    <path d="M325 50 L315 72 L333 76 L322 104" class="bolt" />

    <!-- Récepteur -->
    <rect x="500" y="90" width="130" height="80" class="box" />
    <text x="565" y="128" class="title">RÉCEPTEUR</text>
    <text x="565" y="152" class="small">décode</text>

    <!-- Feedback -->
    <path d="M565 172 L565 250 L75 250 L75 174" class="feedback" marker-end="url(#sh-arrow-hl)" />
    <text x="320" y="278" class="title title--hl">FEEDBACK</text>
    <text x="320" y="300" class="small">« Qu'as-tu compris ? » · absent du schéma de 1948</text>
  </svg>
</template>

<style scoped>
.shannon {
  display: block;
  width: 100%;
  height: auto;
}

text {
  text-anchor: middle;
}

.box {
  fill: rgba(79, 216, 255, 0.06);
  stroke: var(--accent);
  stroke-width: 3;
}

.box--sith {
  fill: rgba(255, 59, 59, 0.08);
  stroke: var(--sith);
}

.title {
  font-family: var(--title);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.06em;
  fill: var(--fg);
}

.title--sith { fill: var(--sith); }
.title--hl { fill: var(--hl); }

.small {
  font-family: var(--font);
  font-size: 14px;
  font-style: italic;
  fill: var(--muted);
}

.small--sith { fill: var(--sith); }

.wave {
  fill: none;
  stroke: var(--accent);
  stroke-width: 3;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 4px var(--accent));
}

.bolt {
  fill: none;
  stroke: var(--sith);
  stroke-width: 3;
  stroke-linejoin: round;
}

.feedback {
  fill: none;
  stroke: var(--hl);
  stroke-width: 3;
  stroke-dasharray: 10 7;
}

.arrowhead { fill: var(--accent); }
.arrowhead--hl { fill: var(--hl); }
</style>
