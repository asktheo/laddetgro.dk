<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  title: 'DET GROR! - LAD DET GRO',
  meta: [
    { name: 'description', content: 'Velkommen til LAD DET GRO - Et projekt om at få grønt til at gro i Kolding' },
    { name: 'keywords', content: 'grønt, have, havedyrkning, kolding, bæredygtighed, lokalsamfund' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://laddetgro.dk/' },
    { property: 'og:title', content: 'DET GROR! - LAD DET GRO' },
    { property: 'og:description', content: 'Velkommen til LAD DET GRO - Et projekt om at få grønt til at gro i Kolding' },
    { property: 'og:image', content: 'https://laddetgro.dk/og-image-home.jpg' },
    { property: 'og:locale', content: 'da_DK' },
    { name: 'bluesky:title', content: 'DET GROR! - LAD DET GRO' },
    { name: 'bluesky:description', content: 'Velkommen til LAD DET GRO - Et projekt om at få grønt til at gro i Kolding' },
    { name: 'bluesky:image', content: 'https://laddetgro.dk/og-image-home.jpg' }
  ]
})
</script>

<template>
    <article id="laddetgro">

        <h1 class="text-3xl">DET GROR!</h1>

        <section id="sect_nyt" class="mb-4">
            Fredag d. 28. august afholder vi Spis Grønt Dag #3, og inden længe åbner vi for salg af billetter til #4! <button class="inline-flex bg-gray-200 border-0 py-1 px-4 focus:outline-none hover:bg-cyan-200 rounded text-lg">
                <a href="spisgroentdage">Se kalenderen</a>
            </button>
        </section>

        <section id="sect_seneste" class="mb-4">
                  <figure class="image-row pb-4">
          <img src="../assets/home.jpg" alt="Drivhuset i maj | Line i haven i maj" />
          <figcaption class="text-sm">
            Drivhuset i maj | Line i haven i maj
          </figcaption>
      </figure>

        </section>



    </article>


</template>