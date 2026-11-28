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

    <h1 class="text-3xl">Tak for i år!</h1>


        <div class="flex flex-col lg:flex-row lg:gap-4">
        <section id="sect_kontakt_kok" class="mb-4 flex-1">
            <h2 class="text-2xl">Vil du være vores kok for en dag?</h2>
            <p class="pt-4">En del af vores støtte fra Nordea-fonden skal gå til at hyre en professionel kok og/eller engageret
                madunderviser og dygtig formidler til at stå for undervisning og dele sin begejstring for selv at lave
                mad. Du vil udover et honorar få transport og andre udgifter betalt.

                <br />Skriv til <a href="mailto:info@laddetgro.dk">info@laddetgro.dk</a>, hvis du er interesseret.
            </p>
        </section>

        <section id="sect_hero" class="mb-4 flex-1">

            <!-- Hero / stemningsfoto -->
            <figure class="hero-image">
                <img src="../assets/spis-groent-dage-hero.jpg"
                    alt="Jord-til-bord fællesskab i LAD DET GRO-haven ved FGU Kolding & Vejen" width="100%"/>
                <figcaption class="text-sm">
                    Projekt Spis Grønt Dage siger tak for i år! Vi glæder os til at se jer igen i 2027. <br />
                </figcaption>
            </figure>

        </section>
        </div>

        <section id="sect_kontakt_iovrigt" class="mb-4">
            <h2>Vil du være med på anden vis?</h2>
            <p>Vi har brug for flere frivillige til Spis Grønt Dage og til at hjælpe til i haven.<br /> Skriv til
                <a href="mailto:info@laddetgro.dk">info@laddetgro.dk</a>, hvis du er interesseret.</p>
        </section>

    <section id="sect_seneste" class="mb-4">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <figure>
          <img class="aspect-[4/3] w-full rounded object-cover" src="../assets/spgd5_flatbroed.jpg"
            alt="Fladbrød bliver bagt på grillen til Spis Grønt Dag nr. 5" />
          <figcaption class="text-sm">Fladbrød på grillen</figcaption>
        </figure>
        <figure>
          <img class="aspect-[4/3] w-full rounded object-cover" src="../assets/spgd5_haven.jpg"
            alt="Deltagere samles i haven til Spis Grønt Dag nr. 5" />
          <figcaption class="text-sm">Spis Grønt lørdag d. 31. oktober</figcaption>
        </figure>
        <figure>
          <img class="aspect-[4/3] w-full rounded object-cover" src="../assets/spgd5_wok.jpg"
            alt="Grøntsager tilberedes i en stor wok til Spis Grønt Dag nr. 5" />
          <figcaption class="text-sm">Grøntsagswok over åben ild</figcaption>
        </figure>
      </div>
    </section>



  </article>


</template>