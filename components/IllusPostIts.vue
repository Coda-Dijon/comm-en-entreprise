<!-- Un mur de post-its rangés par type : une couleur par type, une idée par post-it -->
<script setup lang="ts">
const groups = [
  { name: 'Étapes', kind: 'step', notes: ['DÉCOLLER DE HOTH', 'PASSER LA CEINTURE', 'REJOINDRE LA FLOTTE'] },
  { name: 'Obstacles', kind: 'risk', notes: ["PATROUILLE À L'EST", 'HYPERDRIVE HS'] },
  { name: 'Décisions', kind: 'decision', notes: ['PARTIR À 6H'] },
]
</script>

<template>
  <div class="wall" role="img" aria-label="Un mur de post-its en trois groupes : étapes en jaune, obstacles en rouge, décisions en bleu">
    <div v-for="g in groups" :key="g.name" class="wall__group" :class="`is-${g.kind}`">
      <div class="wall__name">{{ g.name }}</div>
      <div class="wall__notes">
        <span v-for="n in g.notes" :key="n" class="wall__note">{{ n }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wall {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px;
  border: 3px solid var(--line);
  background: rgba(5, 7, 13, 0.7);
}

.wall__name {
  margin-bottom: 6px;
  font-family: var(--title);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--c);
}

.wall__notes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.wall__note {
  display: flex;
  align-items: flex-end;
  min-height: 74px;
  padding: 8px;
  background: var(--c);
  color: var(--ink);
  font-weight: 800;
  font-size: 13px;
  line-height: 1.15;
  box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.5);
}

.wall__note:nth-child(odd) { transform: rotate(-1.5deg); }
.wall__note:nth-child(even) { transform: rotate(1.2deg); }

.is-step { --c: var(--hl); --ink: var(--onhl); }
.is-risk { --c: var(--sith); --ink: #fff; }
.is-decision { --c: var(--accent); --ink: var(--onhl); }
</style>
