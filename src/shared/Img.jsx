/**
 * <Img asset={img.heroDevices} className="w-full" />
 *
 * Pinta un <img> a partir de un objeto de src/data/assets.js ({ src, w, h, alt }).
 * Incluye width/height reales (evita saltos de maquetación), carga diferida y
 * decodificación asíncrona.
 *
 *  · alt      → sobrescribe el texto alternativo (usa alt="" si es decorativa)
 *  · eager    → para imágenes visibles al cargar (logo, héroe)
 */
export default function Img({ asset, alt, eager = false, className, ...rest }) {
  return (
    <img
      src={asset.src}
      width={asset.w}
      height={asset.h}
      alt={alt ?? asset.alt ?? ''}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      draggable={false}
      className={className}
      {...rest}
    />
  )
}
