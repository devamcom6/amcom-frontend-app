<script setup lang="ts">
import logoUrl from '@/assets/images/logo.png'
import wordmarkUrl from '@/assets/images/logo-wordmark.svg'

/**
 * Amcom logo.
 * - Default: the square icon only (admin and auth layouts).
 * - `wordmark`: icon + "AMCOM · Asset Management Company", as in the Figma header and footer.
 *   It is 38px tall on desktop and 25px on phones (sizes taken from the Figma design).
 */
withDefaults(defineProps<{ size?: number; link?: boolean; wordmark?: boolean }>(), { size: 52, link: true, wordmark: false })
</script>

<template>
  <component :is="link ? 'RouterLink' : 'span'" :to="link ? '/' : undefined" class="logo" :aria-label="link ? 'Amcom home' : undefined">
    <img v-if="wordmark" :src="wordmarkUrl" width="178" height="38" alt="Amcom" decoding="async" class="logo__wordmark" />
    <img v-else :src="logoUrl" :width="size" :height="size" alt="Amcom" decoding="async" />
  </component>
</template>

<style scoped>
.logo {
  display: inline-flex;
  flex-shrink: 0;
}

.logo__wordmark {
  width: auto;
  height: 38px;
}

@media (max-width: 767px) {
  .logo__wordmark {
    height: 25px;
  }
}
</style>
