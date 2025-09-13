<template>
  <div>
    <SiteHeader/>
    <router-view/>
    <FloatingCTA/>
    <SiteFooter/>
  </div>
</template>

<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import FloatingCTA from './components/FloatingCTA.vue'
</script>