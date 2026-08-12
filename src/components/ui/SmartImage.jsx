import { useEffect, useState } from 'react'

/**
 * Image that degrades gracefully:
 *   1. tries `localSrc` (a file you dropped in /public/images)
 *   2. falls back to `src` (remote photo)
 *   3. falls back to a tinted gradient placeholder with a label
 *
 * That way the site never shows a broken-image icon, online or offline.
 */

const GRADIENTS = {
  salmon: 'linear-gradient(135deg, #f0704f 0%, #b34122 55%, #6f2d1d 100%)',
  matcha: 'linear-gradient(135deg, #a3bd6b 0%, #6d8543 55%, #3f4f27 100%)',
  gold: 'linear-gradient(135deg, #d8b26a 0%, #c69a4b 55%, #7a5c25 100%)',
  ink: 'linear-gradient(135deg, #5c524a 0%, #2a2521 55%, #0d0b0a 100%)',
}

export default function SmartImage({
  localSrc,
  src,
  alt,
  accent = 'salmon',
  label,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  const sources = [localSrc, src].filter(Boolean)
  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)

  // Reset when the source list changes (e.g. filtering the gallery).
  useEffect(() => {
    setIndex(0)
    setLoaded(false)
  }, [localSrc, src])

  const exhausted = index >= sources.length

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: GRADIENTS[accent] ?? GRADIENTS.salmon }}
    >
      {/* Placeholder layer — always painted, image fades over it */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <div className="pattern-waves absolute inset-0 opacity-40 [--wave-color:rgb(255_255_255/0.18)]" />
        {exhausted && label && (
          <span className="relative px-4 text-center font-[family-name:var(--font-display)] text-lg text-white/90">
            {label}
          </span>
        )}
      </div>

      {!exhausted && (
        <img
          src={sources[index]}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setIndex((i) => i + 1)}
          className={`relative h-full w-full object-cover transition-[opacity,transform] duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
