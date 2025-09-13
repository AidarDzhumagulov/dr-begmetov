<template>
  <div>
    <div class="topbar">
      <div class="container"
           style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0">
        <div style="display:flex;align-items:center;gap:14px">
          <router-link to="/" style="font-weight:700; text-decoration:none; color:inherit">
            БАХРАМ АЛИШЕРОВИЧ
          </router-link>
          <span class="badge">Принимаю в Москве • «Госпиталь Мира»</span>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <a :href="tgLink" target="_blank" class="nav">@{{ handle }}</a>
          <a class="btn mint" href="#consult">Запись на приём</a>
        </div>
      </div>
    </div>
    <div class="mintbar">
      <div class="container"
           style="display:flex;align-items:center;gap:18px;justify-content:space-between;padding:12px 0">
        <nav class="nav" style="display:flex;gap:20px;flex-wrap:wrap">
          <router-link to="/uslugi">Услуги</router-link>
          <a href="#">Блог</a>
          <a href="#">База знаний</a>
          <a href="#">Видео‑пособие</a>
          <router-link to="/o-doktore">О докторе</router-link>
          <router-link to="/otzyvy">Отзывы</router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed} from 'vue'

const handle = 'drbegmetov'
const tgLink = computed(() => `https://t.me/${handle}`)
</script>
