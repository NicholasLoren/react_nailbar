import { useState, useCallback } from 'react'
import { VideoLightbox } from '../components/Video'

// Lightbox state for a list of clips: call `open(i)` to play clip i, and
// render `lightbox` somewhere in the page (it's null while closed).
export function useVideoLightbox(clips) {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const lightbox = index === null ? null : <VideoLightbox clips={clips} startIndex={index} onClose={close} />
  return [setIndex, lightbox]
}
