<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
    title: 'LAD DET GRO - Mere Information',
    meta: [
        { name: 'description', content: 'Læs mere om LAD DET GRO projektet og vores mission om grøn udvikling' },
        { name: 'keywords', content: 'grønt, kolding, bæredygtighed, miljø, nabofællesskab' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://laddetgro.dk/more' },
        { property: 'og:title', content: 'LAD DET GRO - Mere Information' },
        { property: 'og:description', content: 'Læs mere om LAD DET GRO projektet og vores mission om grøn udvikling' },
        { property: 'og:image', content: 'https://laddetgro.dk/og-image-more.jpg' },
        { property: 'og:locale', content: 'da_DK' },
        { name: 'bluesky:title', content: 'LAD DET GRO - Mere Information' },
        { name: 'bluesky:description', content: 'Læs mere om LAD DET GRO projektet og vores mission om grøn udvikling' },
        { name: 'bluesky:image', content: 'https://laddetgro.dk/og-image-more.jpg' }
    ]
})
</script>
<template>
    <article id="laddetgro">

        <h1 class="text-3xl">Mere ...</h1>

        <section id="sct_laddetgro" class="mb-4">
            <p>
                LAD DET GRO er et dyrkningsfællesskab med en stor have på FGU's grund i
                Kolding/Harte. Haven er startet i 2025 af Line, som med hjælp fra frivillige dyrker ca. 600
                m<sup>2</sup> bede med grøntsager og urter.
            </p>
            <figure class="image-row pb-4">
                <img src="../assets/20260731_haven_m_net.jpg" alt="Haven i ult. juli med net over bedene" />
                <figcaption class="text-sm">
                    Haven i ult. juli med net over bedene!
                </figcaption>
            </figure>
            <p>
            I april '26 har skolen opført et drivhus, som nu rummer over 100 tomatplanter og meget andet,
            der bedst trives der.<br />
            LAD DET GRO på <a href="https://www.facebook.com/groups/557424813585411">Facebook - privat gruppe</a>
            </p>
        </section>

        <section id="fgu-haven" class="mb-4">
            <h2 class="text-2xl">Haven på FGU</h2>

            <p><strong>FGU Kolding &amp; Vejen har stillet et stort areal til rådighed og skal have en stor tak for hjælp undervejs. Fx har de bygget et drivhus!</strong><br/>FGU får til gengæld en del af grøntsagerne til tilberedning i skolens kantine.</p>
            <p>FGU står for Forberedende Grund Uddannelse – og hjælper unge, der har brug for et samlet uddannelsestilbud efter folkeskolen for at blive klar
                til at starte på en ungdomsuddannelse eller et job.
            </p>
            <p><a href="https://fgukoldingvejen.dk/">Mere om uddannelsesstedet FGU</a></p>
        </section>        

        <section id="sect_selvforsyning" class="mb-4">
            <h2 class="text-2xl">Om selvforsyning og Line Øskov Knudsen</h2>

            <p>
                Line Øskov Knudsen bor i Harte nær Kolding og er kendt for at have forvandlet sin helt almindelige
                parcelhushave til et stort og funktionelt spisekammer. Hendes mål er at blive så selvforsynende
                som muligt, og hun har gennem 10 år udviklet haven til et sted fyldt med højbede, drivhus,
                orangeri og et hønsehus med 10–11 høns.
                <br />
                Gennem Facebook-gruppen <a
                    href="https://www.facebook.com/groups/117146212287840/permalink/296467177689075/">Den
                    selvforsynende familie</a> deler hun råd, erfaringer
                og praktiske tips med andre, der ønsker at komme i gang med selvforsyning eller dyrkning i lille
                skala. Gruppen er et aktivt fællesskab, hvor hun besvarer spørgsmål fra medlemmerne og deler
                indblik i sin have året rundt.
                <br />
                Lines arbejde og mission er i flere omgange blevet skildret på bl.a. <a
                    href="https://www.tvsyd.dk/kolding/line-vil-dyrke-al-sin-mad-selv-i-sin-parcelhus-have">TV Syd</a>
                og <a
                    href="https://www.bolius.dk/lines-parcelhushave-blev-forvandlet-til-et-spisekammer-92931">Bolius.dk</a>.
            </p>
        </section>



    </article>


</template>