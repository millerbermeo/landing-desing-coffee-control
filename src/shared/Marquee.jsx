/**
 * Cinta de contenido en movimiento continuo (se pausa al pasar el cursor o al
 * recibir foco; se detiene con "prefers-reduced-motion").
 *
 *   <Marquee duration={30} className="py-3">
 *     <span className="mx-6">Inventarios</span>
 *     <span className="mx-6">Trazabilidad</span>
 *   </Marquee>
 *
 *  · duration → segundos por vuelta
 *  · reverse  → invierte el sentido
 *  · repeat   → cuántas veces repetir el contenido en cada mitad (súbelo si el
 *               contenido es corto y deja huecos en pantallas anchas)
 *
 * El contenido duplicado va con aria-hidden para que los lectores de pantalla
 * lo lean una sola vez.
 */
export default function Marquee({ children, duration = 40, reverse = false, repeat = 2, className = '', ...rest }) {
  const copies = Array.from({ length: Math.max(1, repeat) })
  return (
    <div className={`cc-marquee overflow-hidden ${className}`} {...rest}>
      <div
        className="cc-marquee-track"
        style={{
          '--cc-marquee-duration': `${duration}s`,
          '--cc-marquee-direction': reverse ? 'reverse' : 'normal',
        }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1 ? 'true' : undefined}>
            {copies.map((_, i) => (
              <div key={i} className="flex shrink-0 items-center" aria-hidden={half === 0 && i > 0 ? 'true' : undefined}>
                {children}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
