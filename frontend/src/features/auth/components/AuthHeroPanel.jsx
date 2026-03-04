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

/* ── Icon components ── */
const CaptureIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
  </svg>
)

const ShareIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
  </svg>
)

const VerifiedIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.745 3.745 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
  </svg>
)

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
              <FeatureBadge icon={<CaptureIcon />} text="Capture Heritage" />
              <FeatureBadge icon={<ShareIcon />} text="Share Knowledge" />
              {showVerified && (
                <FeatureBadge icon={<VerifiedIcon />} text="Verified Content" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
