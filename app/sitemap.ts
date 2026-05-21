export default function sitemap() {
  return [
    {
      url: 'https://hamsath.vercel.app',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 1,
    },
  ]
}
