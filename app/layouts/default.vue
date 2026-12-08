<script setup lang="ts">
const { t, locale, setLocale } = useLocale()
const menuOpen = ref(false)

const links = computed(() => [
  { label: t.value.nav.work, href: '/#work' },
  { label: t.value.nav.about, href: '/#about' },
  { label: t.value.nav.experience, href: '/#experience' },
  { label: t.value.nav.contact, href: '/#contact' },
])
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <header class="sticky top-0 z-50 h-16 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div class="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6">
        <NuxtLink to="/" class="type-label tracking-tight">
          Emil Kramar
        </NuxtLink>

        <nav class="hidden items-center gap-8 lg:flex" aria-label="Primary">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            class="type-label text-charcoal transition-colors hover:text-ink"
          >
            {{ link.label }}
          </a>
        </nav>

        <div class="hidden items-center gap-3 md:flex">
          <div
            class="inline-flex items-center rounded-full border border-hairline bg-canvas p-1"
            role="group"
            :aria-label="t.lang.switchTo"
          >
            <button
              type="button"
              class="rounded-full px-3 py-1.5 text-sm font-medium leading-none transition-colors"
              :class="locale === 'en' ? 'bg-ink text-on-primary' : 'text-charcoal hover:text-ink'"
              @click="setLocale('en')"
            >
              {{ t.lang.en }}
            </button>
            <button
              type="button"
              class="rounded-full px-3 py-1.5 text-sm font-medium leading-none transition-colors"
              :class="locale === 'hr' ? 'bg-ink text-on-primary' : 'text-charcoal hover:text-ink'"
              @click="setLocale('hr')"
            >
              {{ t.lang.hr }}
            </button>
          </div>
          <a href="/#contact" class="btn-secondary">
            {{ t.nav.cta }}
          </a>
        </div>

        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full bg-soft-cloud md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          @click="menuOpen = !menuOpen"
        >
          <span class="sr-only">Menu</span>
          <span class="relative block h-3.5 w-4">
            <span
              class="absolute left-0 top-0 block h-px w-full bg-ink transition-transform"
              :class="menuOpen ? 'translate-y-[7px] rotate-45' : ''"
            />
            <span
              class="absolute left-0 top-[7px] block h-px w-full bg-ink transition-opacity"
              :class="menuOpen ? 'opacity-0' : ''"
            />
            <span
              class="absolute bottom-0 left-0 block h-px w-full bg-ink transition-transform"
              :class="menuOpen ? '-translate-y-[7px] -rotate-45' : ''"
            />
          </span>
        </button>
      </div>

      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="border-b border-hairline bg-canvas px-6 py-8 md:hidden"
      >
        <nav class="flex flex-col gap-6" aria-label="Mobile">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            class="type-heading-s"
            @click="menuOpen = false"
          >
            {{ link.label }}
          </a>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="rounded-full px-3 py-1.5 text-sm font-medium"
              :class="locale === 'en' ? 'bg-ink text-on-primary' : 'bg-soft-cloud'"
              @click="setLocale('en')"
            >
              EN
            </button>
            <button
              type="button"
              class="rounded-full px-3 py-1.5 text-sm font-medium"
              :class="locale === 'hr' ? 'bg-ink text-on-primary' : 'bg-soft-cloud'"
              @click="setLocale('hr')"
            >
              HR
            </button>
          </div>
          <a href="/#contact" class="btn-primary w-fit" @click="menuOpen = false">
            {{ t.nav.cta }}
          </a>
        </nav>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer id="contact" class="border-t border-hairline bg-canvas">
      <div class="mx-auto max-w-[1280px] px-6 pt-[var(--spacing-section-xl)] pb-[var(--spacing-section)]">
        <div class="mb-16 rounded-sm bg-soft-cloud px-8 py-16 text-center md:px-16">
          <h2 class="type-heading-l mb-8">
            {{ t.contact.title }}
          </h2>
          <div class="flex flex-col items-center gap-4">
            <a :href="`mailto:${t.contact.email}`" class="btn-primary">
              {{ t.contact.email }}
            </a>
            <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                :href="`tel:+385${t.contact.phone.replace(/\s/g, '').replace(/^0/, '')}`"
                class="type-label text-charcoal transition-colors hover:text-ink"
              >
                {{ t.contact.phone }}
              </a>
              <a
                href="https://linkedin.com/in/emil-kramar"
                target="_blank"
                rel="noopener noreferrer"
                class="type-label text-charcoal transition-colors hover:text-ink"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/emilkramar"
                target="_blank"
                rel="noopener noreferrer"
                class="type-label text-charcoal transition-colors hover:text-ink"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-6 border-t border-hairline pt-8 md:flex-row md:items-center md:justify-between">
          <p class="type-label">
            Emil Kramar
          </p>
          <p class="type-eyebrow">
            {{ t.contact.footerNote }}
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>
