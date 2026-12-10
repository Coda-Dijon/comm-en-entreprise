<!-- Un tableau de mission façon kanban : on voit l'avancée et les blocages d'un coup d'œil -->
<script setup lang="ts">
const columns = [
  { title: 'À faire', cards: [{ t: 'Ravitailler la base' }, { t: 'Cartographier la ceinture' }] },
  { title: 'En cours', limit: '2 max', cards: [{ t: 'Décoder les plans', who: 'L' }, { t: "Réparer l'hyperdrive", who: 'C' }] },
  { title: 'Bloqué', blocked: true, cards: [{ t: "Autorisation d'atterrir", who: 'H', note: 'attend Lando' }] },
  { title: 'Fait', cards: [{ t: 'Évacuer Yavin' }, { t: 'Briefer les pilotes' }] },
]
</script>

<template>
  <div class="board" role="img" aria-label="Tableau en quatre colonnes : à faire, en cours avec une limite de deux, bloqué en rouge, fait">
    <div v-for="col in columns" :key="col.title" class="board__col" :class="{ 'is-blocked': col.blocked }">
      <div class="board__head">
        <span>{{ col.title }}</span>
        <small v-if="col.limit">{{ col.limit }}</small>
      </div>
      <div v-for="card in col.cards" :key="card.t" class="board__card">
        <span>{{ card.t }}</span>
        <em v-if="card.note">{{ card.note }}</em>
        <b v-if="card.who">{{ card.who }}</b>
      </div>
    </div>
  </div>
</template>

<style scoped>
.board {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border: 3px solid var(--line);
  background: rgba(5, 7, 13, 0.7);
}

.board__col {
  padding: 10px 12px 14px;
  min-height: 190px;
}

.board__col + .board__col {
  border-left: 2px dashed var(--line);
}

.board__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
  font-family: var(--title);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.board__head small {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}

.board__card {
  position: relative;
  margin-bottom: 10px;
  padding: 8px 30px 8px 10px;
  background: var(--hl);
  color: var(--onhl);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.5);
}

.board__card:nth-child(odd) { transform: rotate(-1deg); }
.board__card:nth-child(even) { transform: rotate(0.8deg); }

.board__card em {
  display: block;
  font-weight: 400;
  font-size: 13px;
}

.board__card b {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--onhl);
  color: var(--hl);
  font-size: 11px;
  line-height: 20px;
  text-align: center;
}

.is-blocked {
  background: rgba(255, 59, 59, 0.1);
}

.is-blocked .board__head {
  color: var(--sith);
}

.is-blocked .board__card {
  background: var(--sith);
  color: #fff;
}

.is-blocked .board__card b {
  color: var(--sith);
}
</style>
