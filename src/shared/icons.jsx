// Íconos de marcas (los mismos de Font Awesome que usa el sitio actual).
// Para íconos de interfaz usa lucide-react:
//   import { ArrowRight, Check, X, Menu, Phone, Mail, MapPin, Clock, FileDown } from 'lucide-react'
export {
  FaWhatsapp as WhatsAppIcon,
  FaFacebookF as FacebookIcon,
  FaInstagram as InstagramIcon,
  FaYoutube as YouTubeIcon,
} from 'react-icons/fa6'

// Grano de café: ícono propio, hereda el color del texto (currentColor).
export function CoffeeBeanIcon({ size = 24, className, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <g transform="rotate(-30 12 12)">
        <ellipse cx="12" cy="12" rx="6.6" ry="9.4" fill="currentColor" />
        <path
          d="M12 2.8c-3 3.4 3 5.8 0 9.2s3 5.8 0 9.2"
          stroke="var(--bean-crease, rgb(var(--superficie-clara) / 0.85))"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
