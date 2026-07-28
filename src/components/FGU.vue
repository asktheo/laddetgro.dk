<script setup lang="ts">
import Map from './Map.vue'
import { useHead } from '@unhead/vue'

useHead({
  title: 'Haven på FGU - LAD DET GRO',
  meta: [
    { name: 'description', content: 'FGU haven er en central del af LAD DET GRO projektet' },
    { name: 'keywords', content: 'fgu, haven, uddannelse, kolding, grønt, dyrkning, grønsag, grøntsagsdyrkning' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://laddetgro.dk/fgu' },
    { property: 'og:title', content: 'Haven på FGU - LAD DET GRO' },
    { property: 'og:description', content: 'FGU haven er en central del af LAD DET GRO projektet' },
    { property: 'og:image', content: 'https://laddetgro.dk/og-image-fgu.jpg' },
    { property: 'og:locale', content: 'da_DK' },
    { name: 'bluesky:title', content: 'Haven på FGU - LAD DET GRO' },
    { name: 'bluesky:description', content: 'FGU haven er en central del af LAD DET GRO projektet' },
    { name: 'bluesky:image', content: 'https://laddetgro.dk/og-image-fgu.jpg' }
  ]
})
</script>

<template>
    <article id="fgu">

        <h1 class="text-3xl">Haven på FGU</h1>

        <section id="fgu-haven" class="mb-4">
            <h2 class="text-2xl">Vores uundværlige ven og vært</h2>

            <p><strong>FGU Kolding &amp; Vejen har stillet et stort areal til rådighed og skal have en stor tak for hjælp undervejs. Fx har de bygget et drivhus!</strong><br/>FGU får til gengæld en del af grøntsagerne til tilberedning i skolens kantine.</p>
            <p>FGU står for Forberedende Grund Uddannelse – og hjælper unge, der har brug for et samlet uddannelsestilbud efter folkeskolen for at blive klar
                til at starte på en ungdomsuddannelse eller et job.
            </p>
            <p><a href="https://fgukoldingvejen.dk/">Mere om uddannelsesstedet FGU</a></p>
        </section>


        <section id="kort-over-haven" class="mb-4">
            <a name="amap"></a>
            <Map></Map>
        </section>

    </article>


</template>