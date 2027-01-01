<script setup lang="ts">
import { joinURL } from 'ufo'
import { getVideoThumbnail, getVideoUrl } from '~/utils/video'

const { data: page } = await useAsyncData('videos', () => queryCollection('videos').first())

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Videos not found', fatal: true })
}

const site = useSiteConfig()
const { title: pageTitle, description: pageDescription, channel, videos: allVideos } = page.value

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

defineOgImage('Saas', { title, description })

const sortedVideos = [...allVideos].sort((a, b) => b.date.localeCompare(a.date))
const videos = sortedVideos.filter(video => video.format !== 'short')
const shorts = sortedVideos.filter(video => video.format === 'short')

function toIsoDuration(duration: string) {
  const [minutes, seconds] = duration.split(':').map(Number)
  return `PT${minutes}M${seconds}S`
}

useSchemaOrg(allVideos.map(video => defineVideo({
  name: video.title,
  description: video.description,
  thumbnailUrl: joinURL(site.url, getVideoThumbnail(video)),
  uploadDate: video.date,
  duration: toIsoDuration(video.duration),
  embedUrl: `https://www.youtube.com/embed/${video.id}`,
  url: getVideoUrl(video),
  inLanguage: 'fr'
})))
</script>

<template>
  <UContainer>
    <UPageHeader
      :title="pageTitle"
      :description="pageDescription"
      :links="[
        {
          label: 'Watch on YouTube',
          to: channel.videosUrl,
          target: '_blank',
          icon: 'i-simple-icons-youtube',
          color: 'neutral',
          variant: 'subtle'
        }
      ]"
      class="py-12.5"
    >
      <template #headline>
        <UBadge
          variant="subtle"
          icon="i-lucide-video"
          label="YouTube"
        />
      </template>
    </UPageHeader>

    <UPageBody>
      <section class="mb-16">
        <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
          <UIcon
            name="i-lucide-circle-play"
            class="text-primary"
          />
          Latest videos
        </h2>
        <UPageGrid>
          <VideoCard
            v-for="(video, index) in videos"
            :key="video.id"
            :video="video"
            :loading="index < 3 ? 'eager' : 'lazy'"
          />
        </UPageGrid>
      </section>

      <section
        v-if="shorts.length"
        class="mb-16"
      >
        <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
          <UIcon
            name="i-lucide-smartphone"
            class="text-primary"
          />
          Shorts
        </h2>
        <UPageGrid>
          <VideoCard
            v-for="video in shorts"
            :key="video.id"
            :video="video"
          />
        </UPageGrid>
      </section>

      <section class="mt-16">
        <UPageCard
          variant="subtle"
          class="text-center max-w-2xl mx-auto"
        >
          <div class="flex flex-col items-center gap-4 py-4">
            <div class="p-3 rounded-full bg-primary/10">
              <UIcon
                name="i-simple-icons-youtube"
                class="size-8 text-primary"
              />
            </div>
            <h3 class="text-xl font-semibold text-highlighted">
              More on the {{ channel.name }} channel
            </h3>
            <p class="text-muted max-w-md">
              I share practical videos in French about the tools and practices I use as a developer. Check out the channel for everything I publish.
            </p>
            <UButton
              :to="channel.videosUrl"
              target="_blank"
              label="Browse all videos"
              icon="i-simple-icons-youtube"
              size="lg"
              class="mt-2"
            />
          </div>
        </UPageCard>
      </section>
    </UPageBody>
  </UContainer>
</template>
