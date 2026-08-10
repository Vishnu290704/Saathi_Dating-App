<script setup>
import { RouterView } from 'vue-router'
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'
</script>

<template>
  <div class="main-layout">
    <Navbar />
    <main class="main-layout__content">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <Footer />
  </div>
</template>
