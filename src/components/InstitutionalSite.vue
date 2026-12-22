<script setup>
import { gsap } from 'gsap'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { revealAll } from '../composables/useReveal'
import { siteConfig as c } from '../config/siteConfig'
import AccessibilityMenu from './AccessibilityMenu.vue'
import BlogSection from './BlogSection.vue'
import ContactSection from './ContactSection.vue'
import FooterSection from './FooterSection.vue'
import GoogleReviewsSection from './GoogleReviewsSection.vue'
import HeaderNavigation from './HeaderNavigation.vue'
import PracticeAreas from './PracticeAreas.vue'
import ProductPopup from './ProductPopup.vue'
import ProductShowcase from './ProductShowcase.vue'
import QuizCallout from './QuizCallout.vue'
import TeamSection from './TeamSection.vue'

const paused = ref(false)
const about = ref(null)
let motion

onMounted(async () => {
  await nextTick()
  revealAll()

  motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    // Seção do escritório: anima uma única vez, quando entra na tela
    const a = gsap.utils.selector(about.value)
    const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      .from(a('.about__figure'), { clipPath: 'inset(0 100% 0 0)', duration: 1.1, clearProps: 'clipPath' })
      .from(a('.about__figure img'), { scale: 1.06, duration: 1 }, 0)
      .from(a('[data-about]'), { opacity: 0, y: 24, duration: .7, stagger: .09, clearProps: 'all' }, .35)

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      intro.play()
      observer.disconnect()
    }, { threshold: .12 })
    observer.observe(about.value)

    return () => observer.disconnect()
  })
})

onUnmounted(() => motion?.revert())
</script>

<template>
  <a class="skip-link" href="#main-content">Pular para o conteúdo</a>
  <HeaderNavigation />

  <div class="banner" :class="{ 'banner--paused': paused }">
    <div class="banner__bg" :style="{ backgroundImage: `url(${c.hero.backgroundImage})` }" aria-hidden="true" />
    <h1 class="banner__sr">{{ c.hero.title }}</h1>

    <div class="banner__track" aria-hidden="true">
      <div v-for="group in 2" :key="group" class="banner__group">
        <span v-for="n in 3" :key="n">{{ c.hero.title }}<i class="mdi mdi-scale-balance" /></span>
      </div>
    </div>

    <button
      type="button"
      class="banner__toggle"
      :aria-label="paused ? 'Retomar animação da frase' : 'Pausar animação da frase'"
      @click="paused = !paused"
    >
      <i class="mdi" :class="paused ? 'mdi-play' : 'mdi-pause'" aria-hidden="true" />
    </button>
  </div>

  <main id="main-content" class="wrap" tabindex="-1">
    <div ref="about" class="about">
      <article id="escritorio">
        <div class="about__media">
          <figure class="about__figure">
            <img :src="c.about.photo" :alt="c.about.photoAlt" width="1600" height="880">
          </figure>
        </div>

        <p class="eyebrow" data-about>O ESCRITÓRIO</p>
        <h2 class="about__title" data-about>{{ c.about.title }}</h2>
        <p class="lead about__lead" data-about>{{ c.about.subtitle }}</p>
        <p class="about__text" data-about>{{ c.about.text }}</p>
        <a class="text-link" href="#equipe" data-about>
          Conheça nossa equipe <i class="mdi mdi-arrow-right" aria-hidden="true" />
        </a>
      </article>

      <aside class="side" aria-labelledby="side-title">
        <h2 id="side-title">Como podemos ajudar?</h2>
        <p class="side__intro">Conheça nossas áreas de atuação</p>

        <nav class="side__list" aria-label="Áreas de atuação">
          <a v-for="(area, index) in c.practiceAreas" :key="area.title" :href="`#area-${index}`">
            <span>{{ area.title }}</span>
            <i class="mdi mdi-arrow-right" aria-hidden="true" />
          </a>
        </nav>

        <a class="btn btn--solid side__cta" href="#contato">Entre em contato</a>

        <div class="side__note">
          <p>Orientação clara.<br>Atendimento próximo.</p>
          <small v-if="c.contact.businessHours"><i class="mdi mdi-clock-outline" aria-hidden="true" /> {{ c.contact.businessHours }}</small>
        </div>
      </aside>
    </div>

    <ProductShowcase variant="site" />
    <PracticeAreas />
    <QuizCallout variant="site" />
    <TeamSection />
    <GoogleReviewsSection />
    <BlogSection />
    <ContactSection />
  </main>

  <FooterSection />
  <AccessibilityMenu />
  <ProductPopup />
</template>

<style scoped>
.about { display: grid; grid-template-columns: minmax(0, 2fr) minmax(240px, 1fr); align-items: start; gap: 40px; max-width: 1040px; margin-inline: auto; padding-block: 48px; }

.btn { display: inline-flex; justify-content: center; align-items: center; min-height: 42px; padding: 0 20px; border: 1px solid transparent; border-radius: 6px; font-size: .88rem; text-decoration: none; transition: background-color .25s, color .25s; }
.btn--solid { background: var(--color-primary); color: #fff; }
.btn--solid:hover { filter: brightness(.9); }
.btn:focus-visible,
.side__list a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }

.about__media { margin-bottom: 24px; }

.about__figure { margin: 0; overflow: hidden; aspect-ratio: 16 / 8; border-radius: 8px; }
.about__figure img { width: 100%; height: 100%; object-fit: cover; }
.about__title { font: 400 clamp(1.4rem, 2.2vw, 1.8rem)/1.25 Georgia, serif; }
.about__lead { max-width: 58ch; }
.about__text { max-width: 66ch; margin-bottom: 18px; font-size: .93rem; line-height: 1.75; }

.side { position: sticky; top: 90px; padding: 22px; border: 1px solid #e1e5e4; border-radius: 8px; }
.side h2 { margin: 0; font: 500 1.15rem/1.3 Georgia, serif; }
.side__intro { margin: 4px 0 10px; color: #65716d; font-size: .85rem; }
.side__list a {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 10px 0;
  font-size: .88rem;
  border-bottom: 1px solid #e1e5e4;
  color: inherit;
  text-decoration: none;
}
.side__list a::after {
  content: '';
  position: absolute;
  inset: auto 0 -1px;
  height: 1px;
  background: var(--color-primary);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .4s ease;
}
.side__list a:hover::after,
.side__list a:focus-visible::after { transform: scaleX(1); }
.side__list i { transition: transform .3s ease; }
.side__list a:hover i { transform: translateX(5px); }
.side__cta { width: 100%; margin-top: 18px; }
.side__note { margin-top: 18px; font-size: .82rem; }
.side__note p { margin: 0 0 6px; }
.side__note small { color: #65716d; }

@media (max-width: 900px) {
  .about { grid-template-columns: 1fr; }
  .side { position: static; }
}

:global(.accessible-contrast .side) { background: #000; border: 1px solid #fff; }
:global(.accessible-contrast .side__list a),
:global(.accessible-contrast .side__intro),
:global(.accessible-contrast .side__note small) { color: #ffeb3b; }
:global(.accessible-contrast .btn--solid) { background: #ffeb3b; color: #000; }

@media (prefers-reduced-motion: reduce) {
  .btn,
  .side__list a::after,
  .side__list i { transition: none; }
}

:global(body) { overflow-x: clip; }

.banner {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  width: 100vw;
  max-width: none;
  height: clamp(84px, 9vw, 120px);
  margin-inline: calc(50% - 50vw);
  overflow: hidden;
  color: #fff;
}
.banner__bg {
  position: absolute;
  inset: 0;
  z-index: -2;
  background: center / cover no-repeat;
}
.banner::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgb(10 14 20 / 68%);
}
.banner__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.banner__track {
  display: flex;
  width: max-content;
  animation: banner-slide 40s linear infinite;
}
.banner:hover .banner__track,
.banner--paused .banner__track { animation-play-state: paused; }
.banner__group { display: flex; flex-shrink: 0; }
.banner__group span {
  display: flex;
  align-items: center;
  gap: 40px;
  padding-right: 40px;
  font: 400 clamp(1.3rem, 2.2vw, 1.9rem)/1.3 Georgia, serif;
  white-space: nowrap;
}
.banner__group i { font-size: 1rem; opacity: .7; }
.banner__toggle {
  position: absolute;
  right: 12px;
  bottom: 8px;
  width: 28px;
  height: 28px;
  border: 1px solid rgb(255 255 255 / 50%);
  border-radius: 50%;
  color: #fff;
  background: rgb(0 0 0 / 40%);
}
@keyframes banner-slide { to { transform: translateX(-50%); } }

@media (prefers-reduced-motion: reduce) {
  .banner__track { width: 100%; justify-content: center; animation: none; }
  .banner__group + .banner__group,
  .banner__group span + span,
  .banner__group i,
  .banner__toggle { display: none; }
  .banner__group span { padding: 0 20px; white-space: normal; text-align: center; }
}
</style>