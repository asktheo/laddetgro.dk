<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  title: 'DET GROR! - LAD DET GRO',
  meta: [
    { name: 'description', content: 'Velkommen til LAD DET GRO - Dyrkningsfælleskab og Spis grønt Dage i Harte v. Kolding' },
    { name: 'keywords', content: 'grøntsager, have, havedyrkning, kolding, bæredygtighed, lokalsamfund, beredskab, fællesskab' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://laddetgro.dk/' },
    { property: 'og:title', content: 'DET GROR! - LAD DET GRO' },
    { property: 'og:description', content: 'Velkommen til LAD DET GRO - Dyrkningsfælleskab og Spis grønt Dage i Harte v. Kolding' },
    { property: 'og:image', content: 'https://laddetgro.dk/og-image-home.jpg' },
    { property: 'og:locale', content: 'da_DK' },
    { name: 'bluesky:title', content: 'DET GROR! - LAD DET GRO' },
    { name: 'bluesky:description', content: 'Velkommen til LAD DET GRO - Dyrkningsfælleskab og Spis grønt Dage i Harte v. Kolding' },
    { name: 'bluesky:image', content: 'https://laddetgro.dk/og-image-home.jpg' }
  ]
})
</script>

<template>
    <article id="laddetgro">

        <h1 class="text-3xl">DET GROR!</h1>

        <section id="sect_nyt" class="mb-4">
            Lørdag d. 31. oktober kl. 10-13:30 bliver Spis Grønt Dag #5 og årets sidste! <button class="inline-flex bg-gray-200 border-0 py-1 px-4 focus:outline-none hover:bg-cyan-200 rounded text-lg">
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