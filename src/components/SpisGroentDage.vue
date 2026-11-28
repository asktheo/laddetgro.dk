<script setup lang="ts">
import { useHead } from '@unhead/vue'
import axios from 'axios'
import { onMounted, ref } from 'vue'

import type { meanScoreType } from '../types/meanScoreType'

const meanScoreByEvent = ref<Record<number, meanScoreType | null>>({})

const getMeanScore = async (eventNr: number): Promise<meanScoreType | null> => {
  const apiUrl = import.meta.env.VITE_VUE_API_BASE_URL
  if (!apiUrl) {
    console.error('API base URL is not defined')
    return null
  }

  try {
    const response = await axios.get<meanScoreType>(`${apiUrl}stat/mean/${eventNr}`)
    meanScoreByEvent.value[eventNr] = response.data
    return response.data
  } catch (error) {
    console.error(`Failed to load mean score for event ${eventNr}:`, error)
    meanScoreByEvent.value[eventNr] = null
    return null
  }
}

onMounted(async () => {
  await getMeanScore(0)
  await getMeanScore(3)
  await getMeanScore(4)  
  await getMeanScore(5)  
})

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

    <section id="sect_kommende" class="mb-4">
      <p class="p-2">Hver sidste fredag i måneden er Spis Grønt Dag! <br />4-5 uger før kan du købe billet via et link
        til <a href="https://fairbillet.dk">Fairbillet.dk</a>. <br />Billetprisen kan variere fra gang til gang og har indtil
        videre været 94 kr.</p>

      <h2 class="text-2xl mt-4">Kommende arrangementer</h2>

      <ul class="p-2 space-y-2">
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 6 fredag d. 26. marts 2027 (forventet)</span>
          <span class="w-24"></span>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 7 fredag d. 30. april 2027 (forventet)</span>
          <span class="w-24"></span>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 8 fredag d. 28. maj 2027 (forventet)</span>
          <span class="w-24"></span>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 9 fredag d. 25. juni 2027 (forventet)</span>
          <span class="w-24"></span>
        </li>                        
      </ul>
      <p>Menuen kan ændre sig helt frem til arrangementsdatoen, da den er afhængig af
        udbuddet af grønt, og hvem der svinger skeen på dagen.</p>
    </section>

    <section id="sect_tidligere" class="mb-4">

      <h2 class="text-2xl">Tidligere</h2>

      <ul class="p-2 space-y-2">
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 0 fredag d. 24. april 2026.</span>
          <div v-if="meanScoreByEvent[0]" role="img" :aria-label="`Bedømmelse: ${Math.round(meanScoreByEvent[0].score)} ud af 4 stjerner`"><span v-for="i in 4" :key="i" class="text-lg"
              :class="i <= Math.round(meanScoreByEvent[0].score) ? 'text-amber-500' : 'text-gray-300'">★</span></div>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="#nr1">Menu</a>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 1 fredag d. 29. maj 2026.</span>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="#nr1">Menu</a>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 2 fredag d. 31. juli 2026</span>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="#nr2">Menu</a>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 3 fredag d. 28. aug 2026</span>
          <div v-if="meanScoreByEvent[3]" role="img" :aria-label="`Bedømmelse: ${Math.round(meanScoreByEvent[3].score)} ud af 4 stjerner`"><span v-for="i in 4" :key="i" class="text-lg"
              :class="i <= Math.round(meanScoreByEvent[3].score) ? 'text-amber-500' : 'text-gray-300'">★</span></div>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="#nr3">Menu</a>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 4 fredag d. 25. sep 2026</span>
          <div v-if="meanScoreByEvent[4]" role="img" :aria-label="`Bedømmelse: ${Math.round(meanScoreByEvent[4].score)} ud af 4 stjerner`"><span v-for="i in 4" :key="i" class="text-lg"
              :class="i <= Math.round(meanScoreByEvent[4].score) ? 'text-amber-500' : 'text-gray-300'">★</span></div>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="#nr4">Menu</a>
        </li>
        <li class="bg-gray-200 flex items-start justify-between gap-4 rounded px-3 py-1">
          <span>Spis Grønt Dag nr. 5 lørdag d. 31. okt 2026</span>
          <div v-if="meanScoreByEvent[5]" role="img" :aria-label="`Bedømmelse: ${Math.round(meanScoreByEvent[5].score)} ud af 4 stjerner`"><span v-for="i in 4" :key="i" class="text-lg"
              :class="i <= Math.round(meanScoreByEvent[5].score) ? 'text-amber-500' : 'text-gray-300'">★</span></div>
          <a class="inline-flex rounded bg-gray-200 px-2 text-lg hover:bg-cyan-200" href="#spgd5">Menu</a>
        </li>          

      </ul>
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

    <section id="spgr_2" class="mb-4">
      <p style="text-align: center;"><a name="nr2">Spis Grønt Dag nr. 2</a><br />MENU</p>
      <hr />
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">
        🌼 Fermenteret, frisk og let boblende morgenfrue-ingefærsoda<br />
        🥒 Sprøde zucchini-fritter med cremet dip<br />
        🥔 Sauterede kartofler og glaskål med grøntsagsfond, smør og friske urter<br />
        🫘 Umami-rødbedebøffer<br />
        🥬 Miso-bagt spidskål med urter og sort sesam<br />
        🍫 Pandekage-dessert i wok med skjult grønt og blåbær
      </p>
      <hr />
    </section>

    <section id="spgr_3" class="mb-4">
      <p style="text-align: center;"><a name="nr3">Spis Grønt Dag nr. 3</a><br />MENU</p>
      <hr />
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">

        Tomat-carpaccio med hjemmelavet nødde-mozzarella<br />
        Majroe forklædt som Bresaola<br />
        Smuk salat med årstidens frugter og bær fra Lines villahave<br />
        Italiensk rå rødbedesalat<br />
        Farvede gulerødder med sommerhonning<br />
        Grillet squash med cannellini-dip<br />
        Derudover:<br />
        Velkomstdrink: Bobler af Discovery-æbler<br />
        Snacks: Squashsuppe med hvidløgsbrød-croutoner<br />
        Dessert: Gul overraskelse<br />
      </p>
      <hr />
    </section>
    <section id="spgr_4" class="mb-4">
      <p style="text-align: center;"><a name="nr4">Spis Grønt Dag nr. 4</a><br />MENU</p>
      <hr />
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">
        🥂 Hindbærbobler
      </p>
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">
   🌱 Squashknækbrød
🍅 En vaskeægte umamibombe af en tomatsuppe
      </p>
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">
🥗 Årstidens bowl med masser af lækre elementer:<br/>

Squash-babaganoush<br/>
Pink fladbrød rødbede<br/>
Fermenteret karryblomkål<br/>
Aubergineschnitzler<br/>
Umamifyld<br/>
Spirer, grønt og de sødeste cherrytomater<br/>
Krydrede gråærter<br/>
Syltede gulerødder<br/>
      </p>      
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">
🍎 Bagte æbler med karamelliseret crunch og kanel-is
      </p>
      <hr />
    </section>
    <section id="spgr_5" class="mb-4">
      <a name="nr5" id="nr5"></a>
      <p style="text-align: center;"><a name="spgd5" id="spgd5">Spis Grønt Dag nr. 5</a><br />MENU</p>
      <hr />
      <p style="text-decoration-color: olive;text-align: center;font-style: italic;">
        Fladbrød uden olie og gær<br />        
        Grøntsagswok med kikærter, quinoa og friske krydderurter<br />
        Rødbedesalat med ananaskirsebær, ingefær og æblecidereddike<br />
        Grillet Hokkaido med rosmarin, salvie, hvidløg og ristede mandler<br />
        Sprød havesalat med cremet solsikkedressing og spiselige blomster<br />
      </p>
      <hr />
    </section>     
  </article>
</template>
