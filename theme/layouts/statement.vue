<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { useSaber } from '../saber'
defineProps<{ eyebrow?: string }>()
const { $page } = useSlideContext()
const saber = useSaber($page)
</script>
<!-- Une phrase forte, seule à l'écran -->
<template>
  <div class="slidev-layout gc-dark gc-statement" :style="{ '--saber': saber }">
    <div>
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <slot />
    </div>
  </div>
</template>
