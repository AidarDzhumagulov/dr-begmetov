<template>
  <section class="section" style="padding:24px 0">
    <div class="container card"
         style="padding:16px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
        <div class="badge">Москва</div>
        <div class="badge">с 9:00 до 21:00</div>
        <a class="nav" style="margin-left:8px" :href="tgLink" target="_blank">@{{ handle }}</a>
      </div>
      <div style="display:flex;gap:12px;align-items:center">
        <a class="btn mint" href="#consult">Записаться на приём</a>
        <a class="btn ghost" :href="tgLink" target="_blank">Telegram</a>
      </div>
    </div>
  </section>
</template>
<script setup>
import {computed} from 'vue'

const handle = 'drbegmetov'
const tgLink = computed(() => `https://t.me/${handle}`)
</script>
