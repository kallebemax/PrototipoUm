<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { A11y, Keyboard } from 'swiper/modules'
import { gsap } from 'gsap'
import 'swiper/css'
import 'swiper/css/a11y'
import { siteConfig as c } from '../config/siteConfig'

const modules = [A11y, Keyboard]
const a11y = {
  prevSlideMessage: 'Profissional anterior',
  nextSlideMessage: 'Próximo profissional',
  slideLabelMessage: '{{index}} de {{slidesLength}}',
}

const root = ref(null)
const rail = ref(null)
const swiper = shallowRef(null)
const activeIndex = ref(0)
const reduced = typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
let ctx
let observer

const firstName = name => name.replace(/^(dra?\.?)\s+/i, '').split(' ')[0]
const goTo = index => swiper.value?.slideTo(index, reduced ? 0 : 800)

// Anima só o slide visível, usando apenas transform e opacity
function reveal() {
  if (reduced || !ctx) return
  const slide = swiper.value?.slides[swiper.value.activeIndex]
  if (!slide) return

  ctx.add(() => {
    gsap.fromTo(slide.querySelector('img'),
      { scale: 1.14 },
      { scale: 1, duration: 1.4, ease: 'power3.out', overwrite: 'auto' })
    gsap.fromTo(slide.querySelector('.spot__frame'),
      { opacity: 0, x: -14, y: -14 },
      { opacity: 1, x: 0, y: 0, duration: 1, delay: .25, ease: 'power3.out', overwrite: 'auto' })
    gsap.fromTo(slide.querySelectorAll('[data-reveal]'),
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: .75, stagger: .09, delay: .15, ease: 'power3.out', overwrite: 'auto' })
  })
}

function onChange(instance) {
  activeIndex.value = instance.activeIndex
  reveal()

  // Rola apenas a fileira de miniaturas, nunca a página
  nextTick(() => {
    const list = rail.value
    const item = list?.children[activeIndex.value]
    if (!item) return
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    })
  })
}

onMounted(() => {
  ctx = gsap.context(() => {}, root.value)
  // Primeira animação só quando a seção aparece (dispensa ScrollTrigger)
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    reveal()
    observer.disconnect()
  }, { threshold: .25 })
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  ctx?.revert()
})
</script>

<template>
  <section id="equipe" ref="root" class="content-section team" aria-labelledby="team-title">
    <header class="team__heading">
      <div>
        <p class="eyebrow">QUEM SOMOS</p>
        <h2 id="team-title">Uma equipe que escuta e orienta</h2>
      </div>

      <div v-if="c.team.length > 1" class="team__controls">
        <span aria-live="polite"><strong>{{ activeIndex + 1 }}</strong> de {{ c.team.length }}</span>
        <button type="button" :disabled="activeIndex === 0" aria-label="Profissional anterior" @click="goTo(activeIndex - 1)">
          <i class="mdi mdi-arrow-left" aria-hidden="true" />
        </button>
        <button type="button" :disabled="activeIndex >= c.team.length - 1" aria-label="Próximo profissional" @click="goTo(activeIndex + 1)">
          <i class="mdi mdi-arrow-right" aria-hidden="true" />
        </button>
      </div>
    </header>

    <Swiper
      class="team__slider"
      :modules="modules"
      :a11y="a11y"
      :keyboard="{ enabled: true, onlyInViewport: true }"
      :speed="reduced ? 0 : 800"
      :space-between="24"
      @swiper="instance => swiper = instance"
      @slide-change="onChange"
    >
      <SwiperSlide v-for="(person, index) in c.team" :key="`${person.name}-${index}`">
        <article class="spot" :inert="activeIndex !== index ? '' : null">
          <div class="spot__media">
            <div class="spot__photo">
              <img :src="person.photo" :alt="person.name" loading="lazy" decoding="async">
            </div>
            <span class="spot__frame" aria-hidden="true" />
          </div>

          <div class="spot__info">
            <span class="spot__monogram" aria-hidden="true">{{ firstName(person.name).charAt(0) }}</span>
            <p class="spot__role" data-reveal>{{ person.role }}</p>
            <h3 data-reveal>{{ person.name }}</h3>
            <span class="spot__rule" data-reveal aria-hidden="true" />
            <p class="spot__description" data-reveal>{{ person.description }}</p>
            <div v-if="c.professionalProfiles?.[index]?.slug" data-reveal>
              <a class="spot__link" :href="`/equipe/${c.professionalProfiles[index].slug}`">
                Conhecer {{ firstName(person.name) }}
                <i class="mdi mdi-arrow-top-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </SwiperSlide>
    </Swiper>

    <div v-if="c.team.length > 1" ref="rail" class="team__rail" aria-label="Selecionar profissional">
      <button
        v-for="(person, index) in c.team"
        :key="`${person.name}-${index}`"
        type="button"
        class="thumb"
        :class="{ 'thumb--active': activeIndex === index }"
        :aria-current="activeIndex === index ? 'true' : undefined"
        @click="goTo(index)"
      >
        <img :src="person.photo" alt="" loading="lazy" decoding="async">
        <span>
          <strong>{{ person.name }}</strong>
          <small>{{ person.role }}</small>
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.team {
  --ink: color-mix(in srgb, var(--color-primary), #000 58%);
  --soft: color-mix(in srgb, var(--color-primary), #fff 65%);
  overflow: hidden;
}

.team__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 36px;
}
.team__heading .eyebrow,
.team__heading h2 { margin-bottom: 0; }

.team__controls { display: flex; align-items: center; gap: 10px; }
.team__controls span { margin-right: 10px; color: #65716d; font-size: .85rem; }
.team__controls strong { color: var(--color-primary); font: 500 1.6rem Georgia, serif; }
.team__controls button {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--color-primary), transparent 65%);
  border-radius: 50%;
  color: var(--color-primary);
  transition: background-color .25s, color .25s, opacity .25s;
}
.team__controls button:not(:disabled):hover { background: var(--color-primary); color: #fff; }
.team__controls button:disabled { opacity: .35; cursor: default; }

.team__slider { width: 100%; }
.team__slider :deep(.swiper-slide) { height: auto; }

.spot {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  height: 100%;
  background: var(--ink);
  color: #fff;
  cursor: grab;
}
.spot:active { cursor: grabbing; }

.spot__media { position: relative; min-height: 520px; }
.spot__photo { position: absolute; inset: 0; overflow: hidden; background: #e9ecea; }
.spot__photo img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
.spot__frame {
  position: absolute;
  inset: 18px;
  border: 1px solid rgb(255 255 255 / 55%);
  pointer-events: none;
}

.spot__info {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: clamp(28px, 5vw, 72px);
  overflow: hidden;
}
.spot__monogram {
  position: absolute;
  z-index: -1;
  right: -2%;
  bottom: -18%;
  font: italic 400 clamp(14rem, 28vw, 24rem)/1 Georgia, serif;
  color: rgb(255 255 255 / 5%);
  user-select: none;
}
.spot__role { margin: 0 0 12px; color: var(--soft); font-size: .95rem; }
.spot h3 {
  margin: 0;
  color: inherit;
  font: 400 clamp(2rem, 4vw, 3.4rem)/1.08 Georgia, serif;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.spot__rule { width: 56px; height: 1px; margin: 26px 0; background: var(--soft); }
.spot__description {
  max-width: 54ch;
  margin: 0;
  color: rgb(255 255 255 / 82%);
  line-height: 1.8;
}
.spot__link {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 34px;
  padding: 14px 24px;
  border: 1px solid rgb(255 255 255 / 40%);
  border-radius: 40px;
  color: #fff;
  text-decoration: none;
  transition: background-color .25s, color .25s;
}
.spot__link:hover { background: #fff; color: var(--ink); }
.spot__link:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

.team__rail {
  position: relative;
  display: flex;
  gap: 12px;
  margin-top: 18px;
  overflow-x: auto;
  scrollbar-width: none;
}
.team__rail::-webkit-scrollbar { display: none; }

.thumb {
  flex: 1 0 220px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 4px;
  border-top: 2px solid #dfe3e2;
  text-align: left;
  opacity: .65;
  transition: opacity .25s, border-color .25s;
}
.thumb:hover,
.thumb--active { opacity: 1; }
.thumb--active { border-color: var(--color-primary); }
.thumb img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; object-position: top; }
.thumb strong { display: block; font: 500 1rem Georgia, serif; }
.thumb small { display: block; color: #65716d; font-size: .78rem; }

@media (max-width: 800px) {
  .spot { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
  .spot__media { min-height: 0; aspect-ratio: 4 / 4.4; }
  .spot__info { justify-content: flex-start; }
  .team__controls span { display: none; }
  .thumb { flex: 0 0 200px; }
}

:global(.accessible-contrast .spot) { background: #000; border: 1px solid #fff; }
:global(.accessible-contrast .spot__role),
:global(.accessible-contrast .spot__link),
:global(.accessible-contrast .team__controls button),
:global(.accessible-contrast .team__controls strong) { color: #ffeb3b; border-color: #ffeb3b; }
:global(.accessible-contrast .thumb) { opacity: 1; color: #fff; }
:global(.accessible-contrast .thumb small) { color: #fff; }
:global(.accessible-contrast .thumb--active) { border-color: #ffeb3b; }

@media (prefers-reduced-motion: reduce) {
  .team__controls button,
  .spot__link,
  .thumb { transition: none; }
}
</style>