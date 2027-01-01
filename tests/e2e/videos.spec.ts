import { expect, test } from '@playwright/test'

const channelVideosUrl = 'https://www.youtube.com/@techwatching/videos'

test('opens the videos page from the main navigation and links to the channel', async ({ page }) => {
  const consoleErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error')
      consoleErrors.push(message.text())
  })

  await page.goto('/')
  await page.getByRole('link', { name: 'Videos', exact: true }).click()

  await expect(page).toHaveURL(/\/videos$/)
  await expect(page.getByRole('heading', { name: 'Videos', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Watch on YouTube' })).toHaveAttribute('href', channelVideosUrl)
  await expect(page.getByRole('link', { name: 'Browse all videos' })).toHaveAttribute('href', channelVideosUrl)
  expect(consoleErrors).toEqual([])
})

test('lists the videos with working watch links and thumbnails', async ({ page }) => {
  await page.goto('/videos')

  const videos = [
    { id: 'ejZROuNY7WQ', title: 'GitHub Copilot App : ce que personne ne vous a encore montré' },
    { id: 'VCmJcrUWsog', title: 'Toutes les roadmaps dev sont ici... même la mienne' },
    { id: 'yqQFQQ-diLI', title: 'Planifier son agenda pour Microsoft Build à l\'aide de l\'IA' }
  ]

  for (const video of videos) {
    const link = page.getByRole('link', { name: video.title, exact: true })
    await expect(link).toHaveAttribute('href', `https://youtu.be/${video.id}`)
    await expect(link).toHaveAttribute('lang', 'fr')
    await expect(page.getByRole('heading', { name: video.title, exact: true })).toHaveAttribute('lang', 'fr')
  }

  const thumbnail = page.locator('img[src*="ejZROuNY7WQ"]').first()
  await expect(thumbnail).toBeVisible()
  await expect.poll(() => thumbnail.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
})
