/**
 * SignupPage — thin shell that composes the hero panel,
 * tab bar, and the Amateur / Expert forms.
 *
 * All heavy lifting lives in:
 *   features/auth/forms/AmateurForm
 *   features/auth/forms/ExpertForm
 *   features/auth/components/AuthHeroPanel
 */

import { Link, useSearchParams } from 'react-router-dom'
import AuthHeroPanel from '../features/auth/components/AuthHeroPanel'
import AmateurForm from '../features/auth/forms/AmateurForm'
import ExpertForm from '../features/auth/forms/ExpertForm'

import registerHero from '../assets/images/register-hero.jpg'

/* ── Back arrow icon ── */
const BackArrow = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
  </svg>
)

export default function SignupPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const activeTab = searchParams.get('tab') === 'expert' ? 'expert' : 'amateur'
  const setTab = (tab) => setSearchParams({ tab })

  /* Hero copy changes based on tab */
  const heroHeading =
    activeTab === 'expert'
      ? 'Contribute as a verified expert.'
      : 'Preserve the stories etched in stone.'

  const heroSubtext =
    activeTab === 'expert'
      ? 'Your expertise helps authenticate and protect Algeria\u2019s architectural treasures.'
      : 'Join a community dedicated to documenting and protecting Algeria\u2019s rich architectural legacy.'

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-cream-50">

      {/* ── Hero (desktop) ── */}
      <AuthHeroPanel
        imageSrc={registerHero}
        heading={heroHeading}
        subtext={heroSubtext}
        showVerified={activeTab === 'expert'}
      />

      {/* ── Form side ── */}
      <div className="flex-1 flex flex-col min-h-screen lg:min-h-0">

        {/* Mobile header */}
        <header className="lg:hidden flex items-center justify-center relative px-6 py-4 border-b border-charcoal-100/60">
          <Link to="/login" className="absolute left-5 text-charcoal-400 hover:text-charcoal-500 transition-colors">
            <BackArrow />
          </Link>
          <span className="text-sm font-semibold text-charcoal-500">
            {activeTab === 'expert' ? 'Expert Portal' : 'Algerian Heritage'}
          </span>
        </header>

        {/* Desktop top-right link */}
        <div className="hidden lg:flex justify-end px-10 pt-6 pb-2">
          <p className="text-sm text-charcoal-300">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 hover:text-primary-600 font-semibold transition-colors">
              Login
            </Link>
          </p>
        </div>

        {/* Scrollable form content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[520px] mx-auto px-6 py-6 lg:px-8 lg:py-4">

            {/* Tab bar */}
            <div className="flex border-b border-charcoal-100 mb-8">
              {['amateur', 'expert'].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`
                    flex-1 pb-3 text-sm font-semibold transition-all duration-200 cursor-pointer capitalize
                    ${activeTab === key
                      ? 'text-primary-500 border-b-2 border-primary-500'
                      : 'text-charcoal-300 hover:text-charcoal-400'
                    }
                  `}
                >
                  {key}
                </button>
              ))}
            </div>

            {/* Forms */}
            {activeTab === 'amateur' ? (
              <AmateurForm onSwitchToExpert={() => setTab('expert')} />
            ) : (
              <ExpertForm />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
