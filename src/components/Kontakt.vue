<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  title: 'Kontakt os - LAD DET GRO',
  meta: [
    { name: 'description', content: 'Kontakt LAD DET GRO for spørgsmål eller samarbejde' },
    { name: 'keywords', content: 'kontakt, kokketjans, kok, kolding, samarbejde, projekt' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://laddetgro.dk/kontakt' },
    { property: 'og:title', content: 'Kontakt os - LAD DET GRO' },
    { property: 'og:description', content: 'Kontakt LAD DET GRO for spørgsmål eller samarbejde' },
    { property: 'og:image', content: 'https://laddetgro.dk/og-image-kontakt.jpg' },
    { property: 'og:locale', content: 'da_DK' },
    { name: 'bluesky:title', content: 'Kontakt os - LAD DET GRO' },
    { name: 'bluesky:description', content: 'Kontakt LAD DET GRO for spørgsmål eller samarbejde' },
    { name: 'bluesky:image', content: 'https://laddetgro.dk/og-image-kontakt.jpg' }
  ]
})
</script>

<template>
    <article id="kontakt">

        <h1 class="text-3xl">Kontakt</h1>

        <section id="sect_kontakt_kok" class="mb-4">
            <h2 class="text-2xl">Vil du være kok?</h2>
            <p class="pt-4">En del af vores støtte fra Nordea-fonden skal gå til at hyre en professionel kok og/eller engageret
                madunderviser og dygtig formidler til at stå for undervisning og dele sin begejstring for selv at lave
                mad. Du vil udover et honorar få transport og andre udgifter betalt.

                <br />Skriv til info_at_laddetgro.dk, hvis du er interesseret og vil høre nærmere
            </p>
        </section>

        <section id="sect_hero" class="mb-4">

            <!-- Hero / stemningsfoto -->
            <figure class="hero-image">
                <img src="../assets/spis-groent-dage-hero.png"
                    alt="Jord-til-bord fællesskab i LAD DET GRO-haven ved FGU Kolding & Vejen" />
                <figcaption class="text-sm">
                    Projektgruppen består af Gitte, Line, Theo og Stefan
                </figcaption>
            </figure>

        </section>


        <section id="sect_kontakt_iovrigt" class="mb-4">
            <h2>Vil du være med på anden vis?</h2>
            <p>Vi har brug for flere frivillige til Spis Grønt Dage og til at hjælpe til i haven.<br /> Skriv til
                info_at_laddetgro.dk</p>
        </section>

    </article>


</template>