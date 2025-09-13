<template>
  <section class="section">
    <div class="container">
      <h1 class="h2">Услуги</h1>
      <div class="grid" style="grid-template-columns:repeat(3,1fr)">
        <article v-for="s in services" :key="s.title" class="card" style="padding:16px">
          <h3 style="margin:0 0 8px">{{ s.title }}</h3>
          <p class="lead">{{ s.desc }}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
            <span class="badge">от {{ s.price }} ₽</span>
            <a class="btn ghost" href="#consult">Записаться</a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
<script setup>
const services = [
  {title: 'Веки', desc: 'Блефаропластика, коррекция', price: '90 000'},
  {title: 'Грудь', desc: 'Аугментация, подтяжка', price: '250 000'},
  {title: 'Лицо', desc: 'Лифтинг, контурная пластика', price: '120 000'},
  {title: 'Нос', desc: 'Ринопластика', price: '180 000'},
  {title: 'Тело', desc: 'Липосакция, абдоминопластика', price: '150 000'},
  {title: 'Инъекции', desc: 'Ботулинотерапия, филлеры', price: '15 000'},
]
</script>
