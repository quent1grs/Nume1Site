<template>
  <div class="flex flex-col min-h-screen bg-white">
    
    <HeaderSection />
    
    <main class="flex-grow">
      <NuxtPage />
    </main>
    
    <FooterSection />
    
  </div>
</template>

<script setup lang="ts">
import HeaderSection from '~/components/sections/HeaderSection.vue'
import FooterSection from '~/components/sections/FooterSection.vue'
</script>