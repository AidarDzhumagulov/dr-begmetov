<template>
  <section class="section">
    <div class="container hero">
      <div>
        <h1 class="h1">Здравствуйте!<br>Меня зовут Бегметов Бахрам Алишерович.<br>Я капитальный черт.</h1>
        <p class="lead" style="max-width:680px">
          На моём сайте я собрал всё самое важное: краткое <a href="#" style="color:var(--brand)">описание операций</a>,
          цены,
          <a href="#" style="color:var(--brand)">первые шаги</a>, <a href="#" style="color:var(--brand)">как
          подготовиться</a>, и мои работы.
          Больше информации — в <a :href="tgLink" target="_blank" style="color:var(--brand)">Telegram‑канале</a>.
        </p>
        <div style="display:flex;gap:12px;margin-top:16px;flex-wrap:wrap">
          <a class="btn mint" href="#consult">Записаться на консультацию</a>
          <a class="btn ghost" :href="tgLink" target="_blank">Связаться в Telegram</a>
        </div>
      </div>
      <div class="hero-figure">
        <img src="/src/assets/doctor-placeholder.jpeg" alt="Доктор" style="width:100%;max-width:460px"/>
      </div>
    </div>
  </section>
</template>
<script setup>
import {computed} from 'vue'

const handle = 'drbegmetov'
const tgLink = computed(() => `https://t.me/${handle}`)
</script>
