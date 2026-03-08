/**
 * AuthHeroPanel — the left (desktop-only) split-panel used on both
 * Login and Signup pages.
 *
 * Changes from the previous approach:
 *  • The image sits inside a rounded-2xl inset card with margin, so it
 *    feels like a framed photograph rather than a raw full-bleed.
 *  • A softer, multi-stop gradient keeps the photo visible while giving
 *    text contrast at the bottom.
 *  • A subtle decorative pattern border at the top-left adds a Moorish
 *    architectural touch.
 *  • Typography uses Playfair Display (font-display) with refined
 *    letter-spacing and a max-width for comfortable reading.
 *  • Feature pills use a subtle glass-morphism look.
 */

import { Camera, BookOpen, BadgeCheck } from 'lucide-react'

import logoIcon from '../../../assets/images/logo.svg'
import logoText from '../../../assets/images/logo-text.svg'

/* ── Small feature badge ── */
function FeatureBadge({ icon, text }) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
      <span className="text-white/80">{icon}</span>
      <span className="text-[13px] font-medium text-white/90 tracking-wide">{text}</span>
    </div>
  )
}

/**
 * @param {Object}  props
 * @param {string}  props.imageSrc    — hero image path (imported asset)
 * @param {string}  props.heading     — main headline
 * @param {string}  props.subtext     — supporting paragraph
 * @param {boolean} props.showVerified — show the 3rd "Verified" pill (expert tab)
 */
export default function AuthHeroPanel({
  imageSrc,
  heading = 'Preserve the stories etched in stone.',
  subtext = 'Join a community dedicated to documenting and protecting Algeria\u2019s rich architectural legacy.',
  showVerified = false,
}) {
  return (
    <div className="hidden lg:block lg:w-[48%] xl:w-[46%] p-4">
      {/* Rounded inset card wrapping the image */}
      <div className="relative w-full h-full rounded-3xl overflow-hidden">
        {/* Photo */}
        <img
          src={imageSrc}
          alt="Algerian heritage architecture"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Multi-stop gradient — keeps image visible in the upper half */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/40 via-50% to-charcoal-900/5" />

        {/* Decorative top-left Moorish-style corner accent */}
        <div className="absolute top-0 left-0 w-28 h-28 pointer-events-none">
          <div className="absolute top-4 left-4 w-14 h-14 border-t-2 border-l-2 border-white/20 rounded-tl-2xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-8 xl:p-10">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <img src={logoIcon} alt="" className="w-9 h-9 drop-shadow-md" />
            <img src={logoText} alt="Folktie" className="h-[18px] brightness-0 invert drop-shadow-md" />
          </div>

          {/* Bottom copy + badges */}
          <div className="space-y-6">
            <div className="space-y-3 max-w-sm">
              <h1 className="font-display text-3xl xl:text-[34px] font-bold text-white leading-snug tracking-[-0.01em] drop-shadow-lg">
                {heading}
              </h1>
              <p className="text-white/70 text-sm leading-relaxed max-w-xs">
                {subtext}
              </p>
            </div>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-2.5">
              <FeatureBadge icon={<Camera size={16} strokeWidth={2} />} text="Capture Heritage" />
              <FeatureBadge icon={<BookOpen size={16} strokeWidth={2} />} text="Share Knowledge" />
              {showVerified && (
                <FeatureBadge icon={<BadgeCheck size={16} strokeWidth={2} />} text="Verified Content" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
