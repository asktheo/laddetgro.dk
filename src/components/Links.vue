<script setup lang="ts">
import { useHead } from '@unhead/vue'

useHead({
  title: 'Links - LAD DET GRO',
  meta: [
    { name: 'description', content: 'Brugbare links til projekter og organisationer inden for grønt og bæredygtighed' },
    { name: 'keywords', content: 'links, ressourcer, grønt, bæredygtighed, netværk, nabofællesskab' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://laddetgro.dk/links' },
    { property: 'og:title', content: 'Links - LAD DET GRO' },
    { property: 'og:description', content: 'Brugbare links til projekter og organisationer inden for grønt og bæredygtighed' },
    { property: 'og:image', content: 'https://laddetgro.dk/og-image-links.jpg' },
    { property: 'og:locale', content: 'da_DK' },
    { name: 'bluesky:title', content: 'Links - LAD DET GRO' },
    { name: 'bluesky:description', content: 'Brugbare links til projekter og organisationer inden for grønt og bæredygtighed' },
    { name: 'bluesky:image', content: 'https://laddetgro.dk/og-image-links.jpg' }
  ]
})
</script>

<template>
    <article id="links">

        <h1 class="text-3xl">Links</h1>

        <section id="sect_presse" class="mb-4">
            <h2 class="text-2xl">Presse</h2>
            <ul>
                <li><a href="https://jv.dk/kolding/theo-savnede-mere-groent-paa-streetfoodfestival-nu-staar-han-bag-nyt-projekt-med-groentsager-i-centrum">Artikel</a> i Jydske Vestkysten d. 28. april 2026</li>
            </ul>

        </section>

        <section id="sect_links" class="mb-4">
            <h2 class="text-2xl">Referencer</h2>
            <p>
                I skabelsen af vores projekt har vi været vidt omkring for at få inspiration, råd og vejledning.
            </p>
            <ul>
                <li><a href="https://gnf.green/">Grønne Nabofællesskaber</a></li>
                <li><a href="https://www.facebook.com/groups/844049311284930">Harte Grønne nabofællesskaber på
                        Facebook</a></li>
                <li><a
                        href="https://www.dr.dk/nyheder/kultur/drop-klagesangen-over-dyre-raavarer-mener-madhistoriker-vi-er-blevet-fremmede-i-vores-eget-koekken">Madhistoriker
                        Bettina Buhl - artikel på DR.dk</a></li>
                <li><a href="https://concito.dk/emne/foedevarer">Concito om fødevarer</a></li>
                <li><a
                        href="https://www.uvm.dk/aktuelt/nyheder/uvm/2018/jan/180118--ny-pulje-skal-styrke-maddannelse-i-folkeskolen">Undervisningsministeriet
                        om maddannelse i folkeskolen</a></li>
                <li><a href="https://www.kolding.dk/politik/politikker-og-strategier/foedevarestrategi">Sammen dyrker vi
                        Kolding - fødevarestrategi</a></li>
              <li><a href="https://koldingfood2030.dk/koldings-fodevarerad/">Kolding fødevareråd</a></li>                        
                <li><a href="https://www.greenstreets.dk/">Green Streets</a></li>
                <li><a href="https://www.ibenfog.com/food-re-formers">Ibenfog.dk - Food Reformers</a></li>
            </ul>

        </section>


    </article>


</template>