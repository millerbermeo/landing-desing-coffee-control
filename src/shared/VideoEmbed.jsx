import { useState } from 'react'
import { Play } from 'lucide-react'
import { youtubeThumb } from '../data/assets.js'

/**
 * Video de YouTube "ligero": muestra la miniatura y solo carga el reproductor
 * (youtube-nocookie) cuando la persona pulsa reproducir.
 *
 *   <VideoEmbed id={automate.youtubeId} title={automate.videoTitle}
 *               className="aspect-video w-full overflow-hidden rounded-3xl" />
 *
 *  · className        → estilos del marco (dale aspect-video y overflow-hidden)
 *  · playButton       → nodo opcional para reemplazar el botón de reproducir
 *  · posterClassName  → clases extra para la miniatura (filtros, etc.)
 *  · overlayClassName → capa sobre la miniatura (degradados)
 */
export default function VideoEmbed({
  id,
  title,
  className = 'aspect-video w-full overflow-hidden',
  playButton,
  posterClassName = '',
  overlayClassName = 'bg-cafe-950/20',
}) {
  const [playing, setPlaying] = useState(false)
  const [thumb, setThumb] = useState('maxresdefault')

  if (playing) {
    return (
      <div className={`relative ${className}`}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Reproducir video: ${title}`}
      className={`group relative block cursor-pointer text-left ${className}`}
    >
      <img
        src={youtubeThumb(id, thumb)}
        // Si no hay miniatura grande, YouTube responde con un gris de 120 px
        onLoad={(e) => e.currentTarget.naturalWidth <= 120 && setThumb('hqdefault')}
        onError={() => setThumb('hqdefault')}
        alt=""
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${posterClassName}`}
      />
      <span aria-hidden="true" className={`absolute inset-0 ${overlayClassName}`} />
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
        {playButton ?? (
          <span className="grid h-16 w-16 place-items-center rounded-full bg-superficie-clara/95 text-cafe-900 shadow-xl transition group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            <Play size={26} className="translate-x-0.5 fill-current" />
          </span>
        )}
      </span>
    </button>
  )
}
