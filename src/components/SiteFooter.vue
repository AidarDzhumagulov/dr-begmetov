<template>
  <footer class="footer">
    <div class="container" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <div>© {{ new Date().getFullYear() }} Бегметов Б.А.</div>
      <div>
        Telegram: <a :href="tgLink" target="_blank">@{{ handle }}</a>
      </div>
    </div>
  </footer>
</template>
<script setup>
import {computed} from 'vue'

const handle = 'drbegmetov'
const tgLink = computed(() => `https://t.me/${handle}`)
</script>
