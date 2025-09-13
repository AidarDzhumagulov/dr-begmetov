<template>
  <div style="position:fixed;inset:0;background:rgba(0,0,0,.7);display:grid;place-items:center;z-index:80"
       @click.self="$emit('close')">
    <div class="card" style="max-width:90vw;max-height:90vh;overflow:hidden">
      <img :src="src" alt="preview" style="display:block;max-width:90vw;max-height:90vh;object-fit:contain"/>
    </div>
  </div>
</template>
<script setup>
defineProps({src: String})
</script>
