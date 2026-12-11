<!-- Le triangle dramatique de Karpman : trois rôles qui tournent, et qui les joue dans l'équipage -->
<template>
  <svg class="karpman" viewBox="0 0 460 400" role="img" aria-label="Triangle pointe en bas. En haut à gauche le Persécuteur (Boba Fett), en haut à droite le Sauveur (Leia), en bas la Victime (Lando). Des flèches montrent que les rôles tournent.">
    <defs>
      <marker id="k-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" class="tip" />
      </marker>
    </defs>
    <path d="M80 100 L380 100 L230 340 Z" class="tri" />
    <!-- Les rôles tournent, à l'intérieur du triangle -->
    <path d="M128 118 Q230 140 332 118" class="turn" marker-end="url(#k-arrow)" />
    <path d="M352 134 Q272 222 246 298" class="turn" marker-end="url(#k-arrow)" />
    <path d="M214 298 Q188 222 108 134" class="turn" marker-end="url(#k-arrow)" />

    <circle cx="80" cy="100" r="12" class="node node--p" />
    <circle cx="380" cy="100" r="12" class="node node--s" />
    <circle cx="230" cy="340" r="12" class="node node--v" />

    <text x="80" y="54" class="role">Persécuteur</text>
    <text x="80" y="76" class="who">Boba Fett</text>
    <text x="380" y="54" class="role">Sauveur</text>
    <text x="380" y="76" class="who">Leia</text>
    <text x="230" y="376" class="role">Victime</text>
    <text x="230" y="396" class="who">Lando</text>

    <text x="230" y="172" class="hint">les rôles tournent</text>
  </svg>
</template>

<style scoped>
.karpman {
  display: block;
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
  height: auto;
}
.tri {
  fill: rgba(255, 43, 43, 0.06);
  stroke: var(--line);
  stroke-width: 3;
}
.turn {
  fill: none;
  stroke: var(--muted);
  stroke-width: 2;
  stroke-dasharray: 5 5;
}
.tip { fill: var(--muted); }
.node { stroke-width: 3; }
.node--p { fill: var(--sith); stroke: var(--sith); filter: drop-shadow(0 0 8px var(--sith)); }
.node--s { fill: var(--saber-purple); stroke: var(--saber-purple); filter: drop-shadow(0 0 8px var(--saber-purple)); }
.node--v { fill: var(--accent); stroke: var(--accent); filter: drop-shadow(0 0 8px var(--accent)); }
.role {
  fill: var(--fg);
  font-family: var(--title);
  font-weight: 700;
  font-size: 18px;
  text-anchor: middle;
  text-transform: uppercase;
}
.who {
  fill: var(--muted);
  font-family: var(--font);
  font-size: 16px;
  text-anchor: middle;
}
.hint {
  fill: var(--muted);
  font-family: var(--mono);
  font-size: 13px;
  text-anchor: middle;
}
</style>
