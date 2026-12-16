<script setup>
  import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
  import gsap from 'gsap'
  import { ScrollTrigger } from 'gsap/ScrollTrigger'
  import VanillaTilt from 'vanilla-tilt'
  import { siteConfig as c } from '../config/siteConfig'
  import AccessibilityMenu from './AccessibilityMenu.vue'
  import GoogleReviewsSection from './GoogleReviewsSection.vue'
  import ProductShowcase from './ProductShowcase.vue'
  import QuizCallout from './QuizCallout.vue'

  gsap.registerPlugin(ScrollTrigger)

  const root = ref(null)
  const title = ref(null)
  const main = ref(null)
  const shareStatus = ref('')
  const failedImages = ref(new Set())
  const currentYear = new Date().getFullYear()
  let statusTimer
  let mm
  let refreshTimer

  const settings = computed(() => c.linkBio)
  const cover = computed(() => settings.value.coverImage || c.about.photo)
  const coverAlt = computed(() => settings.value.coverAlt || c.about.photoAlt)
  const quickLinks = computed(() => settings.value.quickLinks.filter(link => link.label && link.href))
  const titleWords = computed(() => String(settings.value.title || c.brand.shortName || '').split(/\s+/).filter(Boolean))

  function contactLink (number, message) {
    const digits = String(number || '').replace(/\D/g, '')
    return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message || '')}` : ''
  }

  const officeWhatsapp = computed(() => contactLink(c.contact.whatsapp, settings.value.whatsappMessage || c.contact.whatsappMessage))
  const professionals = computed(() => c.team
    .map((person, index) => {
      const profile = c.professionalProfiles[index] || {}
      const personalNumber = String(profile.whatsapp || '').replace(/\D/g, '')
      return {
        ...person,
        key: profile.slug || `person-${index}`,
        registration: profile.registration,
        profileUrl: profile.slug ? `/equipe/${profile.slug}` : '',
        contactUrl: personalNumber
          ? contactLink(personalNumber, `Olá, ${person.name}! Vim pelo link da bio e gostaria de informações sobre atendimento.`)
          : contactLink(c.contact.whatsapp, `Olá! Vim pelo link da bio e gostaria de falar com ${person.name} (${person.role}).`),
        personalContact: Boolean(personalNumber),
      }
    })
    .filter(person => person.linkBio !== false)
    .slice(0, 3))

  function initials (name) {
    return String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join('')
  }

  function imageFailed (url) {
    failedImages.value = new Set([...failedImages.value, url])
  }

  function skipToContent () {
    main.value?.focus()
  }

  function notifyShare (message) {
    clearTimeout(statusTimer)
    shareStatus.value = message
    statusTimer = setTimeout(() => {
      shareStatus.value = ''
    }, 5000)
  }

  async function sharePage () {
    const url = new URL(window.location.href)
    url.pathname = '/linkbio'; url.hash = ''
    const data = { title: c.brand.officeName, text: 'Contatos e links do escritório', url: url.href }
    if (navigator.share) {
      try {
        await navigator.share(data)
        return
      } catch (error) {
        if (error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url.href)
      notifyShare('Link copiado. Agora é só compartilhar!')
    } catch {
      notifyShare('Para compartilhar, copie o link na barra de endereço.')
    }
  }

  // Holofote que segue o cursor dentro de cartões (.spot)
  function trackSpot (event) {
    const el = event.target.closest?.('.spot')
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--sx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--sy', `${event.clientY - rect.top}px`)
  }

  function refreshTriggers () {
    ScrollTrigger.refresh()
  }

  function setupAnimations () {
    mm = gsap.matchMedia(root.value)

    // ---------- Movimento geral (respeita prefers-reduced-motion) ----------
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const clear = 'transform,opacity,visibility'

      // Abertura orquestrada
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: clear } })
      tl.from('.bio-shell', { autoAlpha: 0, y: 48, scale: 0.96, duration: 1 })
        .from('.bio-toolbar > *', { autoAlpha: 0, y: -18, stagger: 0.1, duration: 0.6 }, 0.15)
        .from('.bio-logo', { scale: 0, rotate: -140, duration: 1.1, ease: 'back.out(1.8)' }, 0.35)
        .from('.bio-eyebrow', { autoAlpha: 0, x: -24, duration: 0.6 }, 0.7)
        .from('.word-inner', { yPercent: 115, rotate: 5, stagger: 0.09, duration: 0.95, ease: 'power4.out' }, 0.75)
        .from('.bio-cover', { clipPath: 'inset(0 100% 0 0 round 12px)', duration: 1.2, ease: 'power4.inOut', clearProps: 'clipPath' }, 0.85)
        .from('.bio-office-info > *', { autoAlpha: 0, y: 18, stagger: 0.1, duration: 0.6 }, 1.3)
        .from('.bio-channels > *', { autoAlpha: 0, y: 30, stagger: 0.12, duration: 0.7 }, 1)

      // Ken Burns lento na capa
      gsap.to('.bio-cover img', { scale: 1.1, duration: 14, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      // Barra de progresso de rolagem
      gsap.to('.bio-progress span', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      })

      // Revelações ao rolar
      const revealTargets = '.reveal, .bio-person, .bio-quick-links > a'
      gsap.set(revealTargets, { autoAlpha: 0, y: 44 })
      ScrollTrigger.batch(revealTargets, {
        start: 'top 92%',
        once: true,
        onEnter: batch => gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
        }),
      })

      // Os blocos filhos (avaliações, produtos) carregam depois: recalcula posições
      window.addEventListener('load', refreshTriggers)
      refreshTimer = setTimeout(refreshTriggers, 1500)

      return () => window.removeEventListener('load', refreshTriggers)
    })

    // ---------- Interações para mouse (cursor fino, sem reduced-motion) ----------
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      // Parallax das luzes de fundo
      const orbs = gsap.utils.toArray('.orb').map((el, index) => ({
        x: gsap.quickTo(el, 'x', { duration: 1.4 + index * 0.3, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 1.4 + index * 0.3, ease: 'power3' }),
        depth: (index + 1) * 36,
      }))
      const onMove = event => {
        const nx = event.clientX / window.innerWidth - 0.5
        const ny = event.clientY / window.innerHeight - 0.5
        orbs.forEach(orb => { orb.x(nx * -orb.depth); orb.y(ny * -orb.depth) })
      }
      window.addEventListener('pointermove', onMove, { passive: true })

      // Botões magnéticos
      const magnetCleanups = gsap.utils.toArray('.magnetic').map(el => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.45)' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.45)' })
        const move = event => {
          const rect = el.getBoundingClientRect()
          xTo((event.clientX - (rect.left + rect.width / 2)) * 0.18)
          yTo((event.clientY - (rect.top + rect.height / 2)) * 0.28)
        }
        const leave = () => { xTo(0); yTo(0) }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        }
      })

      // Capa com inclinação 3D e brilho
      const coverEl = root.value?.querySelector('.bio-cover')
      if (coverEl) {
        VanillaTilt.init(coverEl, { max: 6, speed: 700, perspective: 1000, scale: 1.02, glare: true, 'max-glare': 0.22 })
      }

      return () => {
        window.removeEventListener('pointermove', onMove)
        magnetCleanups.forEach(fn => fn())
        coverEl?.vanillaTilt?.destroy()
      }
    })
  }

  onMounted(async () => {
    await nextTick()
    title.value?.focus({ preventScroll: true })
    setupAnimations()
  })

  onUnmounted(() => {
    clearTimeout(statusTimer)
    clearTimeout(refreshTimer)
    mm?.revert()
  })
</script>

<template>
  <div ref="root" class="bio-page" @pointermove="trackSpot">
    <div aria-hidden="true" class="bio-progress"><span /></div>
    <div aria-hidden="true" class="bio-orbs">
      <span class="orb orb-a"><i /></span>
      <span class="orb orb-b"><i /></span>
      <span class="orb orb-c"><i /></span>
    </div>

    <a class="skip-link" href="#bio-content" @click.prevent="skipToContent">Pular para os contatos</a>

    <div class="bio-toolbar">
      <a class="bio-back" href="#inicio"><i aria-hidden="true" class="mdi mdi-arrow-left" /> Site do escritório</a>
      <button aria-label="Compartilhar link do escritório" class="bio-share magnetic" type="button" @click="sharePage">
        <i aria-hidden="true" class="mdi mdi-share-variant-outline" /><span>Compartilhar</span>
      </button>
    </div>
    <p aria-live="polite" class="bio-share-status" role="status">{{ shareStatus }}</p>

    <main id="bio-content" ref="main" class="bio-shell" tabindex="-1">
      <header class="bio-identity">
        <div class="bio-brand-block">
          <div class="bio-logo">
            <img
              v-if="c.brand.logo && !failedImages.has(c.brand.logo)"
              :alt="`Logo de ${c.brand.shortName}`"
              height="112"
              :src="c.brand.logo"
              width="112"
              @error="imageFailed(c.brand.logo)"
            >
            <span v-else aria-hidden="true">{{ c.brand.initials }}</span>
          </div>
          <div class="bio-brand-copy">
            <p class="bio-eyebrow">{{ settings.eyebrow }}</p>
            <h1 ref="title" tabindex="-1"><span v-for="(word, index) in titleWords" :key="`${word}-${index}`" class="word"><span class="word-inner">{{ word }}</span></span></h1>
            <!-- <p class="bio-description">{{ settings.description }}</p> -->
          </div>
        </div>

        <div v-if="cover && !failedImages.has(cover)" class="bio-cover">
          <img
            :alt="coverAlt"
            fetchpriority="high"
            height="480"
            :src="cover"
            width="800"
            @error="imageFailed(cover)"
          >
          <span v-if="c.contact.city" class="bio-cover-caption"><i aria-hidden="true" class="mdi mdi-map-marker-outline" />{{ c.contact.city }}</span>
        </div>

        <div class="bio-office-info">
          <p class="bio-info-title"><i aria-hidden="true" class="mdi mdi-clock-outline" /> Atendimento</p>
          <p v-if="c.contact.businessHours">{{ c.contact.businessHours }}</p>
          <p v-if="c.contact.address" class="bio-address">{{ c.contact.address }}<span v-if="c.contact.city"> · {{ c.contact.city }}</span></p>
        </div>

        <div aria-hidden="true" class="bio-signature">
          <div class="bio-marquee">
            <span v-for="n in 4" :key="n">Ética<i class="mdi mdi-star-four-points" />Proximidade<i class="mdi mdi-star-four-points" />Compromisso<i class="mdi mdi-star-four-points" /></span>
          </div>
        </div>
      </header>

      <div class="bio-content">
        <nav aria-label="Contatos e localização do escritório" class="bio-channels">
          <a
            v-if="officeWhatsapp"
            aria-label="Fale com a equipe pelo WhatsApp"
            class="bio-primary-link magnetic"
            :href="officeWhatsapp"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span class="bio-primary-icon"><i aria-hidden="true" class="mdi mdi-whatsapp" /></span>
            <span><strong>Fale pelo WhatsApp</strong><small>Converse com nossa equipe</small></span>
            <i aria-hidden="true" class="mdi mdi-arrow-top-right" />
          </a>

          <QuizCallout variant="bio" />

          <div v-if="c.social.instagram || c.contact.mapUrl" class="bio-social-grid">
            <a
              v-if="c.social.instagram"
              aria-label="Instagram do escritório"
              class="bio-social-link spot"
              :href="c.social.instagram"
              rel="noopener noreferrer"
              target="_blank"
            >
              <i aria-hidden="true" class="mdi mdi-instagram" /><span><strong>Instagram</strong><small>Siga-nos</small></span><i aria-hidden="true" class="mdi mdi-arrow-top-right" />
            </a>
            <a
              v-if="c.contact.mapUrl"
              aria-label="Abrir localização do escritório no mapa"
              class="bio-social-link spot"
              :href="c.contact.mapUrl"
              rel="noopener noreferrer"
              target="_blank"
            >
              <i aria-hidden="true" class="mdi mdi-map-marker-outline" /><span><strong>Localização</strong><small>Como chegar</small></span><i aria-hidden="true" class="mdi mdi-arrow-top-right" />
            </a>
          </div>
        </nav>

        <div class="reveal"><ProductShowcase variant="bio" /></div>

        <section v-if="professionals.length > 0" aria-labelledby="bio-team-title" class="bio-team">
          <div class="bio-section-heading reveal"><h2 id="bio-team-title">{{ settings.teamTitle }}</h2><span>{{ String(professionals.length).padStart(2, '0') }}</span></div>
          <div class="bio-people">
            <article v-for="person in professionals" :key="person.key" class="bio-person spot">
              <div class="bio-person-heading">
                <div class="bio-person-photo">
                  <div class="bio-person-photo-in">
                    <img
                      v-if="person.photo && !failedImages.has(person.photo)"
                      alt=""
                      height="68"
                      loading="lazy"
                      :src="person.photo"
                      width="64"
                      @error="imageFailed(person.photo)"
                    >
                    <span v-else aria-hidden="true">{{ initials(person.name) }}</span>
                  </div>
                </div>
                <div class="bio-person-copy">
                  <h3><a v-if="person.profileUrl" :aria-label="`Conhecer ${person.name} — ${person.role}`" :href="person.profileUrl">{{ person.name }}</a><template v-else>{{ person.name }}</template></h3>
                  <p>{{ person.role }}</p>
                  <small v-if="person.registration">{{ person.registration }}</small>
                </div>
              </div>
              <div class="bio-person-actions">
                <a
                  v-if="person.contactUrl"
                  :aria-label="`${person.name} — ${person.role}: ${person.personalContact ? 'WhatsApp pessoal' : 'WhatsApp do escritório'}`"
                  class="bio-person-whatsapp"
                  :href="person.contactUrl"
                  rel="noopener noreferrer"
                  target="_blank"
                ><i aria-hidden="true" class="mdi mdi-whatsapp" />{{ person.personalContact ? 'WhatsApp' : 'WhatsApp do escritório' }}</a>
                <a
                  v-if="person.instagram"
                  :aria-label="`Instagram de ${person.name} — ${person.role}`"
                  :href="person.instagram"
                  rel="noopener noreferrer"
                  target="_blank"
                ><i aria-hidden="true" class="mdi mdi-instagram" /><span>Instagram</span></a>
                <a v-if="person.profileUrl" :aria-label="`Ver perfil de ${person.name} — ${person.role}`" class="bio-person-profile" :href="person.profileUrl">Perfil<i aria-hidden="true" class="mdi mdi-arrow-top-right" /></a>
              </div>
            </article>
          </div>
        </section>

        <div class="reveal"><GoogleReviewsSection compact /></div>

        <nav v-if="quickLinks.length > 0" aria-labelledby="bio-quick-title" class="bio-quick-links">
          <div class="bio-section-heading reveal"><h2 id="bio-quick-title">Acesso rápido</h2><i aria-hidden="true" class="mdi mdi-arrow-bottom-right" /></div>
          <a
            v-for="link in quickLinks"
            :key="link.href"
            :aria-label="link.external ? `${link.label}` : undefined"
            :href="link.href"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            :target="link.external ? '_blank' : undefined"
          >
            <span class="bio-quick-icon"><i aria-hidden="true" class="mdi" :class="link.icon || 'mdi-link-variant'" /></span>
            <span><strong>{{ link.label }}</strong><small v-if="link.description">{{ link.description }}</small></span>
            <i aria-hidden="true" class="mdi" :class="link.external ? 'mdi-arrow-top-right' : 'mdi-arrow-right'" />
          </a>
        </nav>

        <div v-if="c.contact.phoneRaw || c.contact.email" aria-label="Outros canais de atendimento" class="bio-other-contacts reveal">
          <a v-if="c.contact.phoneRaw" :href="`tel:+${String(c.contact.phoneRaw).replace(/\D/g, '')}`"><i aria-hidden="true" class="mdi mdi-phone-outline" />Ligar para o escritório</a>
          <a v-if="c.contact.email" :href="`mailto:${c.contact.email}`"><i aria-hidden="true" class="mdi mdi-email-outline" />Enviar e-mail</a>
        </div>
      </div>
    </main>

    <footer class="bio-footer"><p>{{ c.brand.officeName }}</p><small>© {{ currentYear }} · Todos os direitos reservados.</small></footer>
    <AccessibilityMenu />
  </div>
</template>

<style scoped>
@property --angle { syntax: '<angle>'; inherits: false; initial-value: 0deg; }

.bio-page {
  position: relative;
  min-height: 100dvh;
  padding: 28px 24px max(92px, env(safe-area-inset-bottom));
  background: radial-gradient(ellipse at 5% 0%, #e7ddcf 0, transparent 48%), var(--color-surface-soft);
  color: var(--color-text);
  overflow-x: clip;
}
.bio-toolbar, .bio-share-status, .bio-shell, .bio-footer { position: relative; z-index: 1; }

/* ---------- Progresso de rolagem ---------- */
.bio-progress { position: fixed; inset: 0 0 auto; height: 3px; z-index: 50; pointer-events: none; }
.bio-progress span { display: block; height: 100%; background: linear-gradient(90deg, var(--color-primary), var(--color-accent)); transform: scaleX(0); transform-origin: left; }

/* ---------- Luzes de fundo ---------- */
.bio-orbs { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
.orb { position: absolute; display: block; }
.orb i { display: block; width: 100%; height: 100%; border-radius: 50%; background: inherit; filter: blur(70px); opacity: .5; animation: bio-float 16s ease-in-out infinite alternate; }
.orb-a { width: 440px; height: 440px; top: -140px; left: -100px; background: color-mix(in srgb, var(--color-accent) 60%, transparent); }
.orb-b { width: 380px; height: 380px; right: -120px; top: 35%; background: color-mix(in srgb, var(--color-primary) 45%, transparent); }
.orb-b i { animation-duration: 20s; animation-delay: -6s; }
.orb-c { width: 320px; height: 320px; bottom: -120px; left: 28%; background: color-mix(in srgb, var(--color-accent) 40%, transparent); }
.orb-c i { animation-duration: 24s; animation-delay: -11s; }
@keyframes bio-float { to { transform: translate3d(46px, -56px, 0) scale(1.18); } }

/* ---------- Barra superior ---------- */
.bio-toolbar {
  width: min(1040px, 100%);
  margin: 0 auto 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.bio-back, .bio-share { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: .78rem; }
.bio-back { color: #5c6467; transition: color .2s; }
.bio-back i { transition: transform .25s; }
.bio-back:hover { color: var(--color-primary); }
.bio-back:hover i { transform: translateX(-4px); }
.bio-share { padding: 8px 14px; border: 1px solid #d6cec3; border-radius: 999px; color: var(--color-primary); background: #ffffffa6; backdrop-filter: blur(6px); }
.bio-back i, .bio-share i { font-size: 1.15rem; }
.bio-share:hover { background: #fff; border-color: var(--color-accent); }
.bio-share:hover i { animation: bio-nudge .5s ease; }
@keyframes bio-nudge { 40% { transform: translateY(-3px) rotate(-12deg); } 70% { transform: translateY(1px) rotate(6deg); } }
.bio-share-status { width: min(1040px, 100%); margin: 0 auto; color: var(--color-primary); font-size: .8rem; }
.bio-share-status:not(:empty) { padding: 0 0 16px; }

/* ---------- Estrutura ---------- */
.bio-shell {
  width: min(1040px, 100%);
  margin: auto;
  display: grid;
  grid-template-columns: minmax(0, .96fr) minmax(0, 1.04fr);
  align-items: start;
  background: linear-gradient(90deg, var(--color-primary) 48%, var(--color-surface) 48%);
  border: 1px solid #ded7cd;
  border-radius: 24px;
  box-shadow: 0 30px 90px #39291a1f, 0 0 0 1px #ffffff80 inset;
  overflow: clip;
}
.bio-identity {
  position: sticky;
  top: 24px;
  padding: 44px 36px 32px;
  background: radial-gradient(ellipse at 100% 0%, #ffffff14, transparent 65%), var(--color-primary);
  color: #fff;
  border-radius: 0 0 24px 0;
  align-self: start;
  overflow: hidden;
}
.bio-identity::before {
  content: '';
  position: absolute;
  inset: -40% -30% auto auto;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--color-accent) 35%, transparent), transparent 65%);
  animation: bio-glow 9s ease-in-out infinite alternate;
  pointer-events: none;
}
.bio-identity > * { position: relative; }
@keyframes bio-glow { from { transform: translate(0, 0) scale(1); opacity: .55; } to { transform: translate(-60px, 50px) scale(1.25); opacity: 1; } }

.bio-logo { width: 112px; height: 112px; margin-bottom: 28px; display: grid; place-items: center; filter: drop-shadow(0 8px 22px #0000004d); }
.bio-logo img { width: 100%; height: 100%; object-fit: contain; }
.bio-logo>span { font: 3.5rem/1 Georgia, serif; color: #e9dcc1; }
.bio-eyebrow { color: #e1cbaa; font-size: .65rem; font-weight: 500; letter-spacing: .17em; text-transform: uppercase; margin-bottom: 12px; }
.bio-brand-copy h1 { font: 400 clamp(1.8rem, 3vw, 2.55rem)/1.18 Georgia, 'Times New Roman', serif; letter-spacing: -.035em; overflow-wrap: anywhere; }
.word { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .14em; margin-bottom: -.14em; margin-right: .25em; }
.word-inner { display: inline-block; will-change: transform; }
.bio-brand-copy h1::after { content: ''; display: block; width: 42px; height: 2px; background: var(--color-accent); margin: 20px 0; transform-origin: left; animation: bio-line 1s 1.4s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes bio-line { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.bio-brand-copy h1:focus { outline: none; }
.bio-description { color: #ebdfdf; font-size: .92rem; max-width: 360px; line-height: 1.7; margin: 0; }

.bio-cover { position: relative; margin-top: 32px; border: 1px solid #ffffff26; border-radius: 12px; overflow: hidden; background: #ffffff0a; transform-style: preserve-3d; box-shadow: 0 18px 40px #0000003d; }
.bio-cover img { width: 100%; height: auto; aspect-ratio: 5 / 3; object-fit: cover; will-change: transform; }
.bio-cover::after { content: ''; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, #19070cc9); pointer-events: none; }
.bio-cover-caption { position: absolute; z-index: 1; bottom: 12px; left: 14px; right: 14px; color: #fff; display: flex; align-items: center; gap: 6px; font-size: .73rem; }
.bio-cover-caption i { font-size: 1rem; }
.bio-office-info { padding-top: 28px; }
.bio-info-title { display: flex; align-items: center; gap: 8px; font-size: .78rem; font-weight: 500; color: #e1cbaa; margin-bottom: 6px; }
.bio-office-info>p:not(.bio-info-title) { color: #ebdfdf; font-size: .78rem; margin-bottom: 6px; }
.bio-office-info .bio-address { opacity: .9; line-height: 1.6; }

/* Faixa em movimento */
.bio-signature { margin: 28px -36px 0; padding-top: 18px; border-top: 1px solid #ffffff1f; overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.bio-marquee { display: flex; width: max-content; animation: bio-marquee 26s linear infinite; }
.bio-marquee span { display: inline-flex; align-items: center; gap: 14px; padding-right: 14px; color: #d7c1b9; font: italic 400 .92rem Georgia, serif; white-space: nowrap; }
.bio-marquee i { color: var(--color-accent); font-size: .8rem; }
@keyframes bio-marquee { to { transform: translateX(-50%); } }

/* ---------- Conteúdo ---------- */
.bio-content { padding: 32px; min-width: 0; }
.bio-primary-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 12px;
  background: linear-gradient(110deg, var(--color-primary) 20%, var(--color-primary-dark) 50%, var(--color-primary) 80%);
  background-size: 220% 100%;
  color: #fff;
  box-shadow: 0 10px 26px color-mix(in srgb, var(--color-primary) 35%, transparent);
  overflow: hidden;
  animation: bio-flow 7s linear infinite;
  transition: box-shadow .25s;
}
.bio-primary-link::after { content: ''; position: absolute; inset: 0 auto 0 -60%; width: 40%; background: linear-gradient(100deg, transparent, #ffffff3d, transparent); transform: skewX(-20deg); animation: bio-shine 4.5s 2s ease-in-out infinite; pointer-events: none; }
.bio-primary-link:hover { color: #fff; box-shadow: 0 16px 36px color-mix(in srgb, var(--color-primary) 50%, transparent); }
@keyframes bio-flow { to { background-position: -220% 0; } }
@keyframes bio-shine { 0%, 55% { left: -60%; } 100% { left: 130%; } }
.bio-primary-icon { position: relative; width: 42px; height: 42px; display: grid; place-items: center; border: 1px solid #ffffff40; border-radius: 50%; font-size: 1.65rem; flex-shrink: 0; }
.bio-primary-icon::after { content: ''; position: absolute; inset: -1px; border-radius: 50%; border: 1px solid #ffffff90; animation: bio-pulse 2.4s ease-out infinite; }
@keyframes bio-pulse { from { transform: scale(1); opacity: .9; } to { transform: scale(1.7); opacity: 0; } }
.bio-primary-link>span:nth-child(2) { flex: 1; min-width: 0; }
.bio-primary-link strong { display: block; font-size: .95rem; font-weight: 500; }
.bio-primary-link small { display: block; color: #eadbdc; font-size: .73rem; margin-top: 2px; }
.bio-primary-link>i { font-size: 1.35rem; transition: transform .25s; }
.bio-primary-link:hover>i { transform: translate(4px, -4px); }

/* Holofote que segue o cursor */
.spot { position: relative; }
.spot::before { content: ''; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(200px circle at var(--sx, 50%) var(--sy, 50%), color-mix(in srgb, var(--color-accent) 26%, transparent), transparent 70%); opacity: 0; transition: opacity .3s; pointer-events: none; }
.spot:hover::before { opacity: 1; }

.bio-social-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); gap: 12px; margin-top: 12px; }
.bio-social-link { display: flex; align-items: center; gap: 9px; padding: 14px 12px; min-height: 72px; border: 1px solid #e6e1da; border-radius: 12px; background: #fff; transition: border-color .2s, transform .25s, box-shadow .25s; }
.bio-social-link:hover { border-color: var(--color-accent); transform: translateY(-3px); box-shadow: 0 12px 24px #39291a14; }
.bio-social-link>i:first-child { font-size: 1.5rem; color: var(--color-primary); transition: transform .3s; }
.bio-social-link:hover>i:first-child { transform: scale(1.18) rotate(-6deg); }
.bio-social-link>span { flex: 1; min-width: 0; }
.bio-social-link strong { display: block; font-size: .78rem; font-weight: 500; }
.bio-social-link small { display: block; font-size: .65rem; color: #65676b; }
.bio-social-link>i:last-child { font-size: .9rem; color: #74716c; transition: transform .25s; }
.bio-social-link:hover>i:last-child { transform: translate(3px, -3px); }

.bio-team, .bio-quick-links { margin-top: 28px; }
.bio-section-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }
.bio-section-heading h2 { font-size: .93rem; font-weight: 500; letter-spacing: 0; }
.bio-section-heading>span { color: #827568; font-size: .65rem; letter-spacing: .08em; border: 1px solid #e6e1da; padding: 2px 7px; border-radius: 4px; }
.bio-section-heading>i { color: var(--color-primary); font-size: 1.05rem; animation: bio-point 1.8s ease-in-out infinite; }
@keyframes bio-point { 50% { transform: translate(3px, 3px); } }

/* ---------- Equipe ---------- */
.bio-people { display: grid; gap: 10px; }
.bio-person { border: 1px solid #e6e1da; border-radius: 12px; overflow: hidden; background: #fff; transition: border-color .25s, box-shadow .25s, transform .25s; }
.bio-person:hover { border-color: #c6b393; box-shadow: 0 14px 30px #39291a14; transform: translateY(-3px); }
.bio-person-heading { display: flex; align-items: center; gap: 14px; padding: 12px 14px; }
.bio-person-photo { width: 60px; height: 64px; flex-shrink: 0; padding: 2px; border-radius: 9px; background: conic-gradient(from var(--angle), var(--color-accent), transparent 35%, var(--color-accent) 70%, transparent); animation: bio-spin 6s linear infinite; }
@keyframes bio-spin { to { --angle: 360deg; } }
.bio-person-photo-in { width: 100%; height: 100%; background: #f1ebe2; border-radius: 7px; overflow: hidden; display: grid; place-items: center; color: var(--color-primary); font: 1.35rem Georgia, serif; }
.bio-person-photo img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .5s; }
.bio-person:hover .bio-person-photo img { transform: scale(1.08); }
.bio-person-copy { min-width: 0; overflow-wrap: anywhere; }
.bio-person h3 { font: 400 1.08rem/1.3 Georgia, serif; margin-bottom: 4px; }
.bio-person-copy p { font-size: .68rem; color: #665e5c; line-height: 1.5; margin: 0; }
.bio-person-copy small { display: block; font-size: .64rem; color: #665e5c; }
.bio-person-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 12px; padding: 0 12px; border-top: 1px solid #efebe5; }
.bio-person-actions a { display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 44px; font-size: .67rem; transition: transform .2s; }
.bio-person-actions a:hover { transform: translateY(-1px); }
.bio-person-actions i { font-size: 1rem; }
.bio-person-actions .bio-person-whatsapp { color: #22613d; }
.bio-person-actions .bio-person-profile { margin-left: auto; color: var(--color-primary); }
.bio-person-actions .bio-person-profile i { transition: transform .25s; }
.bio-person-actions .bio-person-profile:hover i { transform: translate(3px, -3px); }

/* ---------- Acesso rápido ---------- */
.bio-quick-links>a { position: relative; isolation: isolate; display: flex; align-items: center; gap: 12px; border-top: 1px solid #e9e4dc; padding: 13px 8px; min-height: 66px; border-radius: 10px; transition: padding-left .3s cubic-bezier(.2, .8, .2, 1); }
.bio-quick-links>a::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: inherit; background: linear-gradient(90deg, color-mix(in srgb, var(--color-accent) 18%, transparent), transparent); transform: scaleX(0); transform-origin: left; transition: transform .35s cubic-bezier(.2, .8, .2, 1); }
.bio-quick-links>a:hover { padding-left: 16px; }
.bio-quick-links>a:hover::before { transform: scaleX(1); }
.bio-quick-icon { display: grid; place-items: center; width: 36px; height: 36px; flex-shrink: 0; background: #f5f0e9; color: var(--color-primary); border-radius: 9px; font-size: 1.18rem; transition: background .25s, color .25s, transform .3s; }
.bio-quick-links>a:hover .bio-quick-icon { background: var(--color-primary); color: #fff; transform: rotate(-8deg) scale(1.08); }
.bio-quick-links>a>span:nth-child(2) { flex: 1; min-width: 0; }
.bio-quick-links strong { display: block; font-size: .79rem; font-weight: 500; }
.bio-quick-links small { display: block; color: #65676b; font-size: .67rem; }
.bio-quick-links>a>i { color: var(--color-primary); transition: transform .2s; }
.bio-quick-links>a:hover>i { transform: translateX(4px); }

.bio-other-contacts { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 16px; margin-top: 14px; padding-top: 8px; border-top: 1px solid #e9e4dc; }
.bio-other-contacts a { display: flex; align-items: center; gap: 6px; font-size: .67rem; min-height: 44px; color: #5a6065; transition: color .2s; }
.bio-other-contacts a:hover { color: var(--color-primary); }
.bio-other-contacts i { color: var(--color-primary); font-size: 1rem; }
.bio-footer { background: none; color: #65676b; text-align: center; padding: 24px 0 0; }
.bio-footer p { font-size: .72rem; margin: 0 0 3px; }
.bio-footer small { font-size: .64rem; }
.bio-content a, .bio-footer p, .bio-other-contacts a { overflow-wrap: anywhere; }

/* ---------- Responsivo ---------- */
@media (max-width: 800px) {
  .bio-page { padding: 16px 16px 88px; }
  .orb { opacity: .8; }
  .bio-toolbar { width: min(520px, 100%); margin-bottom: 12px; }
  .bio-share-status { width: min(520px, 100%); }
  .bio-shell { width: min(520px, 100%); grid-template-columns: 1fr; border-radius: 20px; background: var(--color-surface); }
  .bio-identity { position: static; padding: 26px 24px 22px; border-radius: 0; }
  .bio-brand-block { display: flex; align-items: center; gap: 18px; }
  .bio-logo { width: 82px; height: 82px; margin: 0; flex: 0 0 82px; }
  .bio-logo>span { font-size: 2.5rem; }
  .bio-brand-copy { min-width: 0; }
  .bio-eyebrow { font-size: .52rem; letter-spacing: .13em; margin-bottom: 7px; }
  .bio-brand-copy h1 { font-size: 1.75rem; }
  .bio-brand-copy h1::after { display: none; }
  .bio-description { font-size: .72rem; line-height: 1.6; margin-top: 8px; }
  .bio-cover { margin-top: 22px; }
  .bio-cover img { aspect-ratio: 2.5 / 1; object-position: center 36%; }
  .bio-office-info { padding-top: 18px; }
  .bio-info-title { font-size: .7rem; }
  .bio-office-info>p:not(.bio-info-title) { font-size: .68rem; }
  .bio-signature { margin: 18px -24px 0; padding-top: 14px; }
  .bio-content { padding: 22px 20px; }
  .bio-person-actions { gap: 2px 10px; }
}
@media (max-width: 380px) {
  .bio-page { padding-inline: 10px; }
  .bio-share { padding-inline: 12px; }
  .bio-share span { display: none; }
  .bio-identity { padding-inline: 20px; }
  .bio-signature { margin-inline: -20px; }
  .bio-brand-block { gap: 12px; }
  .bio-logo { width: 64px; height: 64px; flex-basis: 64px; }
  .bio-brand-copy h1 { font-size: 1.55rem; }
  .bio-content { padding-inline: 16px; }
  .bio-primary-link { gap: 10px; padding: 14px; }
  .bio-primary-link strong { font-size: .85rem; }
  .bio-social-grid { gap: 8px; }
  .bio-social-link { gap: 6px; padding-inline: 10px; }
  .bio-social-link>i:last-child { display: none; }
  .bio-person-heading { gap: 10px; padding-inline: 12px; }
  .bio-section-heading h2 { font-size: .85rem; }
}

/* ---------- Movimento reduzido ---------- */
@media (prefers-reduced-motion: reduce) {
  .bio-page *, .bio-page *::before, .bio-page *::after { animation: none !important; transition-duration: .01ms !important; }
  .bio-progress { display: none; }
}

/* ---------- Acessibilidade (menu do site) ---------- */
:global(.accessible-contrast .bio-page),
:global(.accessible-contrast .bio-shell),
:global(.accessible-contrast .bio-person),
:global(.accessible-contrast .bio-person-photo-in),
:global(.accessible-contrast .bio-quick-icon),
:global(.accessible-contrast .bio-primary-link),
:global(.accessible-contrast .bio-social-link),
:global(.accessible-contrast .bio-identity) { background: #000 !important; color: #fff !important; }
:global(.accessible-contrast .bio-person-photo) { background: #fff !important; animation: none !important; }
:global(.accessible-contrast .bio-orbs),
:global(.accessible-contrast .bio-identity::before),
:global(.accessible-contrast .bio-primary-link::after),
:global(.accessible-contrast .spot::before) { display: none !important; }
:global(.accessible-contrast .bio-shell),
:global(.accessible-contrast .bio-person),
:global(.accessible-contrast .bio-person-actions),
:global(.accessible-contrast .bio-social-link),
:global(.accessible-contrast .bio-primary-link),
:global(.accessible-contrast .bio-share),
:global(.accessible-contrast .bio-quick-links>a),
:global(.accessible-contrast .bio-other-contacts) { border-color: #fff !important; }
:global(.accessible-contrast .bio-content i),
:global(.accessible-contrast .bio-toolbar i) { color: #ffeb3b !important; }
:global(.accessible-readable .bio-description),
:global(.accessible-readable .bio-person-copy p) { line-height: 2; letter-spacing: .035em; }
</style>