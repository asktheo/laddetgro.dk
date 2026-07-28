<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  title: 'Spis Grønt Dage - LAD DET GRO',
  meta: [
    { name: 'description', content: 'Spis Grønt Dage - Grøn madlavning og fællesspisning i Kolding' },
    { name: 'keywords', content: 'spis grønt, beredskab, bæredygtighed, kolding, fællesspisning, maddannelse, madkultur, fødevarer' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://laddetgro.dk/spisgroentdage' },
    { property: 'og:title', content: 'Spis Grønt Dage - LAD DET GRO' },
    { property: 'og:description', content: 'Spis Grønt Dage - Grøn madlavning og fællesspisning i Kolding' },
    { property: 'og:image', content: 'https://laddetgro.dk/og-image-spisgroentdage.jpg' },
    { property: 'og:locale', content: 'da_DK' },
    { name: 'bluesky:title', content: 'Spis Grønt Dage - LAD DET GRO' },
    { name: 'bluesky:description', content: 'Spis Grønt Dage - Grøn madlavning og fællesspisning i Kolding' },
    { name: 'bluesky:image', content: 'https://laddetgro.dk/og-image-spisgroentdage.jpg' }
  ]
})
</script>
<template>
  <article id="spis-groent-dage">

    <h1 class="text-3xl">Spis Grønt Dage</h1>

    <section id="sect_go_to">
      <p class="p-2">Hver sidste fredag i måneden er Spis Grønt Dag! <br />Arrangementerne planlægges et ad gangen ca.
        14 dage i forvejen, og du kan straks herefter købe billet via et link til <a
          href="fairbillet.dk">Fairbillet.dk</a>. <br />Prisen for
        billetten kan variere fra gang til gang (regn med 80 - 120 kr).</p>
        
        <h2 class="text-2xl">Kalender</h2>

        <ul class="p-2 space-y-2">
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 1 fredag d. 29. maj 2026.</span>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="#nr1">Menu</a>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Sommerpause i juni...<i class="fa fa-umbrella-beach text-green-500 ml-2"></i></span>
          <span class="w-24"></span>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 2 fredag d. 31. juli 2026</span>
          <span class="inline-flex rounded bg-red-200 px-2 text-lg">Udsolgt</span>
        </li>
        <li class="flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 3 fredag d. 28. aug 2026</span>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="https://fairbillet.dk/t572/Spis_Gr%C3%B8nt_Dag_nr_3">Køb</a>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 4 fredag d. 25. sep 2026</span>
          <span class="w-24"></span>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 5 fredag d. 30. okt 2026</span>
          <span class="w-24"></span>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 6 forv d. 26. marts 2027</span>
          <span class="w-24"></span>
        </li>
      </ul>
      <p>Menuen kan ændre sig helt frem til arrangementsdatoen, da den er afhængig af
        udbuddet af grønt, og hvem der svinger skeen på dagen</p>

    </section>

    <section id="sect_spis-groent-dage" class="mb-4">

      <p>
        <strong>Spis Grønt Dage</strong> er et lokalt, praksisnært mad- og
        fællesskabsprojekt forankret i LAD DET GRO-haven på <a href="/fgu#amap">FGU</a>.
        Projektet løber fra <strong>april 2026 til november 2027</strong> og
        består af månedlige jord‑til‑bord‑begivenheder, hvor deltagerne høster
        grøntsager i sæson, laver mad sammen og spiser i fællesskab.
      </p>
    </section>

    <section id="sect_spgr_purpose" class="mb-4">

      <h2 class="text-2xl">Formål og mål</h2>

      <p class="pt-4">
        Projektets formål er at styrke <strong>maddannelse</strong> gennem
        praktisk erfaring, fremme en mere
        <strong>bæredygtig og plantebaseret madkultur</strong> og opbygge
        <strong>lokale fællesskaber</strong>, der kan fungere som grønne
        nabofællesskaber og et lokalt beredskab.
      </p>

      <!-- Billeder fra haven og aktiviteter -->

      <figure class="image-row pb-4">
          <img src="../assets/spgd1.jpg" alt="Spis Grønt Dag #1 i solskin" />
          <figcaption class="text-sm">
          God stemning, eminent samarbejde og fint vejr til premieren på Spis Grønt Dage!
          </figcaption>
      </figure>


      <p class="pt-4">
        Hver begivenhed vil være en sanselig oplevelse, hvor deltagerne høster fra haven, lærer råvarerne at kende og
        laver enkle, velsmagende
        retter. Erfaringerne skal kunne tages direkte med hjem i køkkenet og bruges til hverdag.
      </p>

      <p class="pt-4">
        Projektet har som mål over 2 år at lave omkring
        <strong>20 arrangementer</strong> med <strong>20 deltagere pr. gang</strong> og at inspirere deltagerne til
        varige ændringer i madvaner, indkøb og forholdet til lokale råvarer.
      </p>
    </section>

    <section id="spgr_1" class="mb-4">
      <p style="text-align: center;"><a name="nr1">Spis Grønt Dag nr. 1</a><br />MENU</p>
      <hr />
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">
        Sprøde grøntsagsfritter med grønkål<br />
        Cremet forårssuppe med urter fra haven<br />
        Ciabatta grillbrød<br />
        Cashewnødde-smør med urter<br />
      </p>
      <hr />
    </section>
  </article>
</template>