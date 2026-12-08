<script setup lang="ts">
const { t } = useLocale()

useHead(() => ({
  title: t.value.meta.title,
  meta: [
    {
      name: 'description',
      content: t.value.meta.description,
    },
  ],
}))
</script>

<template>
  <div>
    <section class="relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0 mesh-hero animate-mesh" aria-hidden="true" />

      <div class="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1280px] flex-col justify-center gap-12 px-6 py-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-20 xl:gap-14">
        <div class="relative z-10 order-2 lg:order-1 lg:col-span-5">
          <p class="type-eyebrow animate-fade-up mb-5 text-graphite">
            {{ t.hero.eyebrow }}
          </p>
          <h1 class="type-display animate-fade-up-delay mb-5 text-[clamp(2.5rem,6vw,3.75rem)]">
            Emil Kramar
          </h1>
          <span
            class="animate-underline mb-7 block h-px w-20 bg-ink"
            aria-hidden="true"
          />
          <p class="type-body-lg animate-fade-up-delay-2 mb-9 max-w-[34rem] text-charcoal">
            {{ t.hero.summary }}
          </p>
          <div class="animate-fade-up-delay-2 flex flex-wrap gap-3">
            <a href="#work" class="btn-primary">
              {{ t.hero.viewWork }}
            </a>
            <a href="#about" class="btn-outline">
              {{ t.hero.about }}
            </a>
          </div>
        </div>

        <div class="relative z-10 order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:col-span-7 lg:mx-0 lg:max-w-[480px] lg:justify-self-end">
          <div class="animate-fade-up-delay relative pt-12">
            <div
              class="chip-shadow absolute top-2 right-3 z-20 animate-float-chip rounded-full border border-hairline bg-canvas px-4 py-2.5 sm:right-6"
            >
              <p class="type-label flex items-center gap-2 text-ink">
                <span class="relative flex h-2 w-2 shrink-0">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-ember/55 opacity-70" />
                  <span class="relative inline-flex h-2 w-2 rounded-full bg-accent-ember" />
                </span>
                {{ t.hero.available }}
              </p>
            </div>

            <div class="animate-float portrait-shadow relative overflow-hidden rounded-sm bg-soft-cloud">
              <img
                src="/images/1682358189581.webp"
                alt="Emil Kramar"
                class="aspect-[4/5] w-full object-cover object-[center_18%]"
                width="800"
                height="1000"
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="work" class="mx-auto max-w-[1280px] px-6 py-[var(--spacing-section)]">
      <div class="mb-10 flex items-end justify-between gap-6">
        <h2 class="type-heading-l">
          {{ t.work.title }}
        </h2>
        <p class="type-eyebrow hidden sm:block">
          {{ t.work.eyebrow }}
        </p>
      </div>

      <ul class="grid gap-6 md:grid-cols-3">
        <WorkProjectCard
          v-for="project in t.work.projects"
          :key="project.title"
          :title="project.title"
          :eyebrow="project.eyebrow"
          :blurb="project.blurb"
          :visual="project.visual"
          :tone="project.tone"
          :slug="'slug' in project ? project.slug : undefined"
          :image="'image' in project ? project.image : undefined"
          :case-label="'slug' in project ? t.sentrall.hero.openCase : undefined"
        />
      </ul>
    </section>

    <section id="about" class="bg-soft-cloud py-[var(--spacing-section-lg)]">
      <div class="mx-auto grid max-w-[1280px] gap-12 px-6 md:grid-cols-12 md:gap-8">
        <div class="md:col-span-5">
          <h2 class="type-heading-l mb-4">
            {{ t.about.title }}
          </h2>
          <p class="type-eyebrow">
            {{ t.about.based }}
          </p>
        </div>
        <div class="md:col-span-7">
          <p class="type-body-lg mb-10 max-w-2xl text-charcoal">
            {{ t.about.lead }}
          </p>

          <div class="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 class="type-label mb-4">
                {{ t.about.skillsTitle }}
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="skill in t.about.skills"
                  :key="skill"
                  class="type-body-md text-charcoal"
                >
                  {{ skill }}
                </li>
              </ul>
            </div>
            <div>
              <h3 class="type-label mb-4">
                {{ t.about.languagesTitle }}
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="language in t.about.languages"
                  :key="language"
                  class="type-body-md text-charcoal"
                >
                  {{ language }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="experience" class="mx-auto max-w-[1280px] px-6 py-[var(--spacing-section-lg)]">
      <h2 class="type-heading-l mb-10">
        {{ t.experience.title }}
      </h2>

      <div
        v-for="job in t.experience.items"
        :key="job.company"
        class="mb-14 border-t border-hairline pt-8"
      >
        <div class="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 class="type-heading-s">
              {{ job.role }}
            </h3>
            <p class="type-body-md text-charcoal">
              {{ job.company }}
            </p>
          </div>
          <p class="type-eyebrow">
            {{ job.period }}
          </p>
        </div>
        <ul class="space-y-3">
          <li
            v-for="point in job.points"
            :key="point"
            class="type-body-md flex gap-3 text-charcoal"
          >
            <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" aria-hidden="true" />
            <span>{{ point }}</span>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
