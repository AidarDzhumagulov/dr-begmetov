<template>
  <section id="consult" class="section">
    <div class="container">
      <div class="card" style="padding:24px">
        <h2 class="h2">Записаться на консультацию</h2>
        <div class="grid" style="grid-template-columns:1.1fr .9fr;align-items:center">
          <form @submit.prevent="goTelegram" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <input class="input" style="min-width:260px" v-model="phone" placeholder="+7" required>
            <button class="btn" type="submit" aria-label="Отправить">Отправить</button>
          </form>
          <div>
            <p class="lead">Или свяжитесь по телефону <strong>8 (800) 775‑25‑86</strong><br><span class="badge">с 9:00 до 19:00, по МСК</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {ref} from 'vue'

const handle = 'drbegmetov'
const phone = ref('')

function goTelegram() {
  const text = `Здравствуйте! Хочу записаться на консультацию. Телефон: ${phone.value}`
  const shareUrl = `https://t.me/share/url?url=${encodeURIComponent('https://t.me/' + handle)}&text=${encodeURIComponent(text)}`
  window.open(shareUrl, '_blank')
}
</script>
