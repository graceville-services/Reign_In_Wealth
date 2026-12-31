export const useSeo = ({
  title,
  description,
  path = '/',
  image = '/2027/share.jpg',
  alt = 'Golden wheat at sunrise for The Overtaking',
}: {
  title: string
  description: string
  path?: string
  image?: string
  alt?: string
}) => {
  const config = useRuntimeConfig()

  const siteUrl = config.public.siteUrl.replace(/\/$/, '')

  const fullUrl = `${siteUrl}${path}`

  const fullImage = image.startsWith('http')
    ? image
    : `${siteUrl}${image}`

  useSeoMeta({
    title,

    description,

    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogSiteName: 'Reign in Wealth Conference',
    ogUrl: fullUrl,
    ogImage: fullImage,
    ogImageAlt: alt,

    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: fullImage,
    twitterImageAlt: alt,

    robots: 'index, follow, max-image-preview:large',
  })

  useHead({
    link: [
      {
        rel: 'canonical',
        href: fullUrl,
      },
    ],
  })
}