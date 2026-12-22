<script setup>
import { gsap } from 'gsap'
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { siteConfig as c, whatsappUrl } from '../config/siteConfig'
import AccessibilityMenu from './AccessibilityMenu.vue'

const props = defineProps({ slug: { type: String, required: true } })

const index = computed(() => c.professionalProfiles?.findIndex(item => item.slug === props.slug) ?? -1)
const person = computed(() => c.team[index.value])
const profile = computed(() => c.professionalProfiles?.[index.value])

const contactUrl = computed(() => profile.value?.whatsapp
  ? `https://wa.me/${profile.value.whatsapp.replace(/\D/g, '')}`
  : whatsappUrl())

const secondaryLinks = computed(() => {
  const email = profile.value?.email || c.contact.email
  return [
    email && { label: 'E-mail', icon: 'mdi-email-outline', href: `mailto:${email}` },
    person.value?.linkedin && { label: 'LinkedIn', icon: 'mdi-linkedin', href: person.value.linkedin, external: true },
    person.value?.instagram && { label: 'Instagram', icon: 'mdi-instagram', href: person.value.instagram, external: true },
  ].filter(Boolean)
})

// Outros profissionais que têm página própria
const colleagues = computed(() => c.team
  .map((member, i) => ({ ...member, slug: c.professionalProfiles?.[i]?.slug }))
  .filter(member => member.slug && member.slug !== props.slug))

// Liga a etiqueta à página da área, quando ela existir
const areas = computed(() => (profile.value?.areas ?? []).map(name => {
  const match = c.practiceAreas.find(area => area.title === name && area.page)
  return { name, href: match ? `/areas/${match.slug}` : null }
}))

const copied = ref(false)
let copyTimer
async function shareProfile() {
  const data = { title: person.value.name, url: window.location.href }
  try {
    if (navigator.share) return await navigator.share(data)
    await navigator.clipboard.writeText(data.url)
    copied.value = true
    copyTimer = setTimeout(() => (copied.value = false), 2500)
  } catch {
    // compartilhamento cancelado ou indisponível
  }
}

const root = ref(null)
const title = ref(null)
let motion

onMounted(async () => {
  await nextTick()
  title.value?.focus({ preventScroll: true })

  motion = gsap.matchMedia(root.value)
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('[data-enter]', {
      opacity: 0,
      y: 14,
      duration: .55,
      stagger: .07,
      ease: 'power2.out',
      clearProps: 'all',
    })
    if (root.value.querySelector('.cover__line')) {
      gsap.from('.cover__line', { scaleX: 0, transformOrigin: 'left', duration: 1.1, ease: 'power3.out' })
    }
  })
})

onUnmounted(() => {
  clearTimeout(copyTimer)
  motion?.revert()
})
</script>

<template>
  <main ref="root" class="profile-page wrap">
    <div class="profile">
      <div class="toolbar">
        <a class="back" href="/#equipe">
          <i class="mdi mdi-arrow-left" aria-hidden="true" /> Voltar para a equipe
        </a>
        <button v-if="person && profile" type="button" class="share" @click="shareProfile">
          <i class="mdi" :class="copied ? 'mdi-check' : 'mdi-share-variant-outline'" aria-hidden="true" />
          <span aria-live="polite">{{ copied ? 'Link copiado' : 'Compartilhar perfil' }}</span>
        </button>
      </div>

      <div v-if="person && profile" class="cover" aria-hidden="true">
        <span>{{ c.brand.officeName }}</span>
        <i class="mdi mdi-scale-balance" />
        <div class="cover__line" />
      </div>

      <article v-if="person && profile" class="profile__layout">
        <aside class="card" data-enter>
          <img class="card__photo" :src="person.photo" :alt="person.name" width="480" height="560">
          <div class="card__body">
            <a class="whatsapp" :href="contactUrl" target="_blank" rel="noopener noreferrer">
              <i class="mdi mdi-whatsapp" aria-hidden="true" /> Falar pelo WhatsApp
            </a>
            <ul v-if="secondaryLinks.length" class="card__links">
              <li v-for="link in secondaryLinks" :key="link.label">
                <a
                  :href="link.href"
                  :target="link.external ? '_blank' : undefined"
                  :rel="link.external ? 'noopener noreferrer' : undefined"
                >
                  <i class="mdi" :class="link.icon" aria-hidden="true" /> {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </aside>

        <div class="details">
          <header data-enter>
            <p class="details__role">{{ person.role }}</p>
            <h1 ref="title" tabindex="-1">{{ person.name }}</h1>
            <p v-if="profile.registration" class="details__registration">
              <i class="mdi mdi-card-account-details-outline" aria-hidden="true" />
              {{ profile.registration }}
            </p>
          </header>

          <section class="block" aria-labelledby="about-title" data-enter>
            <h2 id="about-title">Sobre</h2>
            <p class="bio">{{ profile.biography || person.description }}</p>
          </section>

          <section v-if="profile.areas?.length" class="block" aria-labelledby="areas-title" data-enter>
            <h2 id="areas-title">Áreas de atuação</h2>
            <ul class="areas">
              <li v-for="area in areas" :key="area.name">
                <component :is="area.href ? 'a' : 'div'" :href="area.href || undefined" class="area">
                  <i class="mdi mdi-gavel" aria-hidden="true" />
                  <span>{{ area.name }}</span>
                  <i v-if="area.href" class="mdi mdi-arrow-top-right area__go" aria-hidden="true" />
                </component>
              </li>
            </ul>
          </section>

          <section v-if="profile.education?.length" class="block" aria-labelledby="education-title" data-enter>
            <h2 id="education-title">Formação</h2>
            <ul class="education">
              <li v-for="item in profile.education" :key="item">{{ item }}</li>
            </ul>
          </section>

          <section class="cta" aria-labelledby="cta-title" data-enter>
            <div>
              <h2 id="cta-title">Precisa de orientação?</h2>
              <p v-if="c.contact.businessHours">{{ c.contact.businessHours }}</p>
              <p v-if="c.contact.address">{{ c.contact.address }}</p>
            </div>
            <a :href="contactUrl" target="_blank" rel="noopener noreferrer">Iniciar conversa</a>
          </section>
        </div>
      </article>

      <div v-else class="missing">
        <h1 ref="title" tabindex="-1">Perfil não encontrado</h1>
        <p>Consulte os profissionais na <a href="/#equipe">página da equipe</a>.</p>
      </div>

      <nav v-if="person && colleagues.length" class="others" aria-labelledby="others-title">
        <h2 id="others-title">Conheça também</h2>
        <div class="others__list">
          <a v-for="member in colleagues" :key="member.slug" :href="`/equipe/${member.slug}`">
            <img :src="member.photo" alt="" loading="lazy">
            <span><strong>{{ member.name }}</strong><small>{{ member.role }}</small></span>
            <i class="mdi mdi-chevron-right" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </div>
  </main>
  <AccessibilityMenu />
</template>

<style scoped>
.profile-page { min-height: 100dvh; padding-block: 24px 64px; }
.profile { max-width: 920px; margin-inline: auto; overflow-wrap: anywhere; }

.back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  color: var(--color-primary);
  font-size: .85rem;
  text-decoration: none;
}
.back i { transition: transform .25s ease; }
.back:hover i { transform: translateX(-4px); }

.profile__layout {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  align-items: start;
  gap: 48px;
  margin-top: 16px;
}

.card {
  position: sticky;
  top: 24px;
  overflow: hidden;
  border: 1px solid #e1e5e4;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 12px 32px rgb(0 0 0 / 6%);
}
.card__photo {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 6 / 7;
  object-fit: cover;
  object-position: top;
  border-bottom: 3px solid var(--color-primary);
}
.card__body { padding: 16px; }
.whatsapp {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  border-radius: 6px;
  background: var(--color-primary);
  color: #fff;
  font-size: .88rem;
  text-decoration: none;
  transition: filter .25s ease;
}
.whatsapp:hover { filter: brightness(.9); }
.card__links { margin: 8px 0 0; padding: 0; list-style: none; }
.card__links a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 4px;
  color: inherit;
  font-size: .85rem;
  text-decoration: none;
}
.card__links li + li { border-top: 1px solid #edf0ef; }
.card__links i { color: var(--color-primary); font-size: 1.05rem; }
.card__links a:hover { color: var(--color-primary); }

.details__role { margin: 0 0 6px; color: var(--color-primary); font-size: .85rem; }
.details h1 { margin: 0; font: 500 clamp(1.6rem, 3vw, 2.1rem)/1.2 Georgia, serif; }
.details h1:focus,
.missing h1:focus { outline: none; }
.details__registration {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 10px 0 0;
  color: #65716d;
  font-size: .82rem;
}

.block { margin-top: 24px; padding-top: 22px; border-top: 1px solid #e1e5e4; }
.block h2 { margin: 0 0 12px; font: 500 1.1rem/1.3 Georgia, serif; }
.bio { max-width: 65ch; margin: 0; font-size: .93rem; line-height: 1.8; white-space: pre-line; }

.education { margin: 0; padding: 0; list-style: none; }
.education li {
  position: relative;
  padding: 0 0 14px 20px;
  border-left: 1px solid #dfe3e2;
  font-size: .9rem;
  line-height: 1.5;
}
.education li:last-child { padding-bottom: 0; }
.education li::before {
  content: '';
  position: absolute;
  top: 7px;
  left: -4px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-primary);
}

.missing { padding: 48px 0; text-align: center; }

.profile-page a:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 3px; }

.toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }
.share { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border: 1px solid #e1e5e4; border-radius: 20px; font-size: .8rem; cursor: pointer; }
.share:hover { border-color: var(--color-primary); color: var(--color-primary); }

.cover {
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 14px;
  height: 104px;
  margin-top: 14px;
  padding: 0 28px;
  overflow: hidden;
  border-radius: 10px;
  color: rgb(255 255 255 / 75%);
  font: italic .95rem Georgia, serif;
  background:
    repeating-linear-gradient(115deg, transparent 0 22px, rgb(255 255 255 / 4%) 22px 23px),
    color-mix(in srgb, var(--color-primary), #000 55%);
}
.cover span { max-width: 55%; text-align: right; }
.cover i { font-size: 2rem; }
.cover__line { position: absolute; inset: auto 0 0; height: 3px; background: color-mix(in srgb, var(--color-primary), #fff 30%); }
.cover + .profile__layout { position: relative; margin-top: -54px; padding-inline: 24px; }
.cover ~ .profile__layout .details { padding-top: 76px; }

.areas { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; margin: 0; padding: 0; list-style: none; }
.area { display: flex; align-items: center; gap: 10px; height: 100%; padding: 12px 14px; border: 1px solid #e1e5e4; border-radius: 8px; color: inherit; font-size: .84rem; text-decoration: none; transition: border-color .25s, transform .25s; }
.area > i:first-child { color: var(--color-primary); font-size: 1.05rem; }
a.area:hover { border-color: var(--color-primary); transform: translateY(-2px); }
.area__go { margin-left: auto; opacity: .55; }

.cta { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-top: 28px; padding: 20px 22px; border-radius: 10px; background: color-mix(in srgb, var(--color-primary), #fff 92%); }
.cta h2 { margin: 0 0 4px; font: 500 1.05rem Georgia, serif; }
.cta p { margin: 0; color: #65716d; font-size: .8rem; }
.cta a { padding: 10px 18px; border: 1px solid var(--color-primary); border-radius: 6px; color: var(--color-primary); font-size: .84rem; text-decoration: none; }
.cta a:hover { background: var(--color-primary); color: #fff; }

.others { margin-top: 44px; padding-top: 24px; border-top: 1px solid #e1e5e4; }
.others h2 { margin: 0 0 14px; font: 500 1.1rem Georgia, serif; }
.others__list { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.others a { display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid #e1e5e4; border-radius: 10px; color: inherit; text-decoration: none; }
.others a:hover { border-color: var(--color-primary); }
.others img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; object-position: top; }
.others strong { display: block; font: 500 .9rem Georgia, serif; }
.others small { display: block; color: #65716d; font-size: .74rem; }
.others a > i { margin-left: auto; }

@media (max-width: 700px) {
  .profile__layout { grid-template-columns: 1fr; gap: 28px; }
  .cover + .profile__layout { padding-inline: 12px; }
  .cover ~ .profile__layout .details { padding-top: 0; }
  .cover span { display: none; }
  .card { position: static; width: 100%; max-width: 340px; margin-inline: auto; }
}

:global(.accessible-contrast .profile-page .card),
:global(.accessible-contrast .profile-page .cta),
:global(.accessible-contrast .profile-page .cover) { background: #000; border: 1px solid #fff; }
:global(.accessible-contrast .profile-page .cta p),
:global(.accessible-contrast .profile-page .others small),
:global(.accessible-contrast .profile-page .share) { color: #ffeb3b; }
:global(.accessible-contrast .profile-page a),
:global(.accessible-contrast .profile-page .details__role),
:global(.accessible-contrast .profile-page .details__registration) { color: #ffeb3b; }
:global(.accessible-contrast .profile-page .whatsapp) { background: #000; border: 1px solid #ffeb3b; }

@media (prefers-reduced-motion: reduce) {
  .back i,
  .whatsapp,
  .area { transition: none; }
}
</style>