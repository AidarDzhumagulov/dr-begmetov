<template>
  <section id="works" class="section">
    <div class="container">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px">
        <h2 class="h2">Мои работы</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button v-for="t in tabs" :key="t"
                  class="btn ghost" :class="{ active: t===tab }"
                  @click="switchTab(t)">{{ t }}
          </button>
        </div>
      </div>

      <div class="grid" style="grid-template-columns: repeat(3, 1fr)">
        <GalleryItem
            v-for="(src,i) in shown"
            :key="`${tab}-${i}`"
            :src="src"
            @open="open(src)"
        />
      </div>

      <div v-if="hasMore" style="display:flex;justify-content:center;margin-top:16px">
        <button class="btn ghost" @click="loadMore">Показать больше</button>
      </div>

      <LightboxModal v-if="modal" :src="modalSrc" @close="modal=false"/>
    </div>
  </section>
</template>

<script setup>
import {ref, computed} from 'vue'
import GalleryItem from './gallery/GalleryItem.vue'
import LightboxModal from './gallery/LightboxModal.vue'

const categories = {
  'Омоложение': ['/works/rejuvenation/1.jpg', '/works/rejuvenation/2.jpg', '/works/rejuvenation/3.jpg'],
  'Грудь': ['/works/breast/1.jpg', '/works/breast/2.jpg', '/works/breast/3.jpg'],
  'Лицо': ['/works/face/1.jpg', '/works/face/2.jpg', '/works/face/3.jpg'],
  'Живот': ['/works/belly/1.jpg', '/works/belly/2.jpg', '/works/belly/3.jpg'],
  'Тело': ['/works/body/1.jpg', '/works/body/2.jpg', '/works/body/3.jpg'],
}

const tabs = Object.keys(categories)
const tab = ref(tabs[0])

const limit = ref(9)
const currentList = computed(() => categories[tab.value] ?? [])
const shown = computed(() => currentList.value.slice(0, limit.value))
const hasMore = computed(() => currentList.value.length > limit.value)

function loadMore() {
  limit.value += 6
}

function switchTab(t) {
  tab.value = t;
  limit.value = 9
}

const modal = ref(false)
const modalSrc = ref('')

function open(src) {
  modalSrc.value = src;
  modal.value = true
}
</script>

<style scoped>
.btn.ghost.active {
  border-color: var(--brand);
  color: var(--brand)
}
</style>