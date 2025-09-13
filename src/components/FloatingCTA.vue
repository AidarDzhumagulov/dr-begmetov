<template>
  <div class="floating-cta">
    <a :href="tgLink" target="_blank" class="btn" aria-label="Написать в Telegram">Написать в Telegram</a>
  </div>
</template>
<script setup>
import {computed} from 'vue'

const handle = 'drbegmetov'
const tgLink = computed(() => `https://t.me/${handle}`)
</script>