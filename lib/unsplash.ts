const UNSPLASH_BASE_URL = 'https://images.unsplash.com'

export function unsplashImageUrl(photoId: string, width: number) {
  return `${UNSPLASH_BASE_URL}/${photoId}?auto=format&fit=crop&w=${width}&q=80`
}
