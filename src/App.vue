<script setup lang="ts">
import Navigation from '@/components/nav/navigation.vue'
</script>

<template>
  <div class="max-w-full-xl mx-auto p-2 lg:ps-16 lg:pe-16 pt-2 ">
    <Navigation />
    <div class="mb-2">
      <RouterView />
    </div>
  </div>


  <!-- Footer -->
  <footer class=" text-slate-300 p-4 text-center text-sm">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8">
      <div class="p-2 bg-green-900"><a href="https://nordeafonden.dk/det-har-vi-stoettet/spis-groent-dage"><img
            src="@/assets/NordeaFonden_Logo_Payoff_White_RGB.png" style="width:400px;height:auto" /></a></div>      
      <div class="p-2"><a href="https://kolding.dk"><img
            src="https://static.moliri.dk/koldingkommune/dist/icons/headerLogo.svg" /></a></div>
      <div class="p-2"><a href="https://gnf.green"><img
            src="https://gnf.green/wp-content/uploads/2024/04/GNF-Horisontal-RGB.svg"></a></div>
      <div class="p-2 bg-green-900"><br/>© 2026 – Gisfuglen</div>
    </div>

  </footer>


</template>