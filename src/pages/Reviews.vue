<template>
  <section class="section">
    <div class="container">
      <h1 class="h2">Отзывы</h1>
      <div class="grid" style="grid-template-columns:1fr 1fr">
        <article v-for="i in 6" :key="i" class="card" style="padding:16px">
          <p>«Замечательный доктор! Всё чётко объяснил, результат превосходный.»</p>
          <div class="badge">Пациентка №{{ i }}</div>
        </article>
      </div>
    </div>
  </section>
</template>
<script setup>
</script>
