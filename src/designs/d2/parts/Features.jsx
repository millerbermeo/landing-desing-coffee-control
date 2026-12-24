import { features } from '../../../data/content.js'
import { img } from '../../../data/assets.js'
import Img from '../../../shared/Img.jsx'
import { Container, Glass, SectionTitle, Spotlight } from './ui.jsx'

export default function Features() {
  return (
    <section id="caracteristicas" aria-labelledby="d2-features-title" className="relative py-20 lg:py-28">
      <Container>
        <SectionTitle id="d2-features-title" top={features.titleTop} bottom={features.titleBottom} />

        <Spotlight as="ul" className="mt-24 grid gap-x-6 gap-y-24 sm:mt-28 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item) => (
            <Glass as="li" key={item.key} className="rounded-[28px] px-7 pb-8 sm:px-8 sm:pb-9">
              {/* La foto sale del panel, dentro de un aro que brilla suave */}
              <div className="relative -mt-16 h-[176px] w-[200px] sm:h-[188px] sm:w-[214px]">
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 aspect-square w-[124%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle closest-side, rgba(250,233,153,0.16) 0%, rgba(250,233,153,0.18) 48%, rgba(238,194,58,0.4) 64%, rgba(238,194,58,0.14) 80%, rgba(238,194,58,0) 100%)',
                  }}
                />
                <Img asset={img.features[item.key]} alt="" className="relative h-full w-full object-contain" />
              </div>

              <h3 className="d2-display mt-6 text-[1.3rem] font-medium leading-tight text-cafe-50 sm:text-[1.4rem]">{item.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-cafe-100/85">{item.body}</p>
            </Glass>
          ))}
        </Spotlight>
      </Container>
    </section>
  )
}
