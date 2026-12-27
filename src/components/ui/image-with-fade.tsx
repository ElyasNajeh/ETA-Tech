import { useCallback, useState } from 'react'
import type { ReactNode } from 'react'
import type { ImageAsset } from '../../data'
import { cn } from '../../lib/utils'

export interface ImageWithFadeProps {
  asset?: ImageAsset
  name: string
  eager?: boolean
  decorative?: boolean
  priority?: boolean
  className?: string
  fallback?: ReactNode
}

export function ImageWithFade({ asset, fallback, ...props }: ImageWithFadeProps) {
  const replacement = fallback ?? (props.decorative ? null : <bdi className="logo-text">{props.name}</bdi>)
  if (!asset?.src) return replacement
  return <FadeImageSource key={asset.src} asset={asset} fallback={replacement} {...props} />
}

function FadeImageSource({
  asset,
  name,
  eager,
  decorative,
  priority,
  className,
  fallback,
}: ImageWithFadeProps & { asset: ImageAsset }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(Boolean(eager))

  const checkImage = useCallback((image: HTMLImageElement | null) => {
    if (!image) return
    if (image.complete) {
      if (image.naturalWidth === 0) setFailed(true)
      else setLoaded(true)
    }
  }, [])

  if (failed) return fallback
  return (
    <img
      ref={checkImage}
      className={cn('ui-image-fade', loaded && 'is-loaded', className)}
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={decorative ? '' : name}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={eager ? 'auto' : 'async'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  )
}
