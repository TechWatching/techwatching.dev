import type { Collections } from '@nuxt/content'

export type Video = Collections['videos']['videos'][number]

export const getVideoUrl = (video: Video) => video.format === 'short'
  ? `https://www.youtube.com/shorts/${video.id}`
  : `https://youtu.be/${video.id}`

export const getVideoThumbnail = (video: Video) => `/images/videos/${video.id}.jpg`
