<!-- Un petit sabre laser : poignée d'acier, lame blanche, halo coloré -->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  color?: 'blue' | 'green' | 'purple' | 'red' | 'yellow'
  length?: number
  flip?: boolean
}>(), { length: 160 })

const glow = props.color ? `var(--saber-${props.color})` : 'var(--saber, var(--saber-blue))'
</script>

<template>
  <span class="saber" :class="{ 'is-flip': flip }" :style="{ '--glow': glow, '--len': `${length}px` }" aria-hidden="true">
    <span class="saber__hilt" />
    <span class="saber__blade" />
  </span>
</template>

<style scoped>
.saber {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}

.saber.is-flip {
  flex-direction: row-reverse;
}

.saber__hilt {
  width: calc(var(--len) * 0.22);
  min-width: 26px;
  height: 11px;
  border-radius: 2px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.45), transparent 45%, rgba(0, 0, 0, 0.45)),
    repeating-linear-gradient(90deg, #c8ccd2 0 5px, #3b3f46 5px 7px);
}

.saber__blade {
  width: var(--len);
  height: 5px;
  border-radius: 0 4px 4px 0;
  background: #fff;
  box-shadow:
    0 0 2px #fff,
    0 0 6px var(--glow),
    0 0 14px var(--glow),
    0 0 28px var(--glow);
}

.is-flip .saber__blade {
  border-radius: 4px 0 0 4px;
}
</style>
