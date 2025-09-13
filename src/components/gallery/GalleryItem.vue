<template>
  <div class="card" style="aspect-ratio:4/5;overflow:hidden;cursor:pointer" @click="$emit('open')">
    <img :src="src" alt="work" style="width:100%;height:100%;object-fit:cover"/>
  </div>
</template>
<script setup>
defineProps({src: String})
</script>
