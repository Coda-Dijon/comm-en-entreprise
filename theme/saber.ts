// Couleur de sabre laser par partie du cours : bleu, vert, violet… et rouge pour les freins
import { computed, type Ref } from 'vue'
import { useNav } from '@slidev/client'

const byPart: Record<string, string> = {
  'Embarquement': 'blue',
  'Fondamentaux': 'green',
  'Types de communication': 'blue',
  'Adapter sa communication': 'purple',
  'Process Com': 'yellow',
  'Visual management': 'green',
  'Prendre la parole': 'blue',
  'Retour sur le Jour 1': 'green',
  'Facilitation': 'purple',
  'Feedback': 'green',
  'Freins et inconfort': 'red',
  'Clôture': 'blue',
}

/** La partie est héritée : dernière slide jusqu'à `page` qui déclare `part` */
export function useSaber(page: Ref<number>) {
  const { slides } = useNav()
  return computed(() => {
    const part = slides.value
      .slice(0, page.value)
      .map(route => route.meta?.slide?.frontmatter?.part)
      .filter(Boolean)
      .at(-1) as string | undefined
    return `var(--saber-${byPart[part ?? ''] ?? 'blue'})`
  })
}
