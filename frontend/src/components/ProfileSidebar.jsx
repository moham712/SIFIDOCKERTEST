/**
 * ProfileSidebar — navigation sidebar used on profile pages.
 *
 * Props:
 *   isExpert     — adds "Crisis Hub" item
 *   collapsed    — icons-only mode (expert feature)
 *   onToggle     — callback to toggle collapsed state
 *   activeItem   — currently active nav key (e.g. 'profile')
 *
 * Desktop : fixed left sidebar (collapsible for expert)
 * Mobile  : bottom sheet / off-canvas drawer
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import logoIcon from '../assets/images/logo.svg'
import logoText from '../assets/images/logo-text.svg'
import {
  HomeIcon,
  ExploreIcon,
  ContributeIcon,
  CrisisHubIcon,
  GroupsIcon,
  ProfileIcon,
  LogoutIcon,
  CollapseIcon,
  MenuIcon,
  CloseIcon,
} from './SidebarIcons'

/* ── Navigation items ── */
const NAV_ITEMS = [
  { key: 'home', label: 'Home', icon: HomeIcon, to: '/home' },
  { key: 'explore', label: 'Explore', icon: ExploreIcon, to: '/explore' },
  { key: 'contribute', label: 'Contribute', icon: ContributeIcon, to: '/contribute' },
  { key: 'crisis', label: 'Crisis Hub', icon: CrisisHubIcon, to: '/crisis-hub', expertOnly: true },
  { key: 'groups', label: 'Thematic Groups', icon: GroupsIcon, to: '/groups' },
  { key: 'profile', label: 'Profile', icon: ProfileIcon, to: null },
]

export default function ProfileSidebar({
  isExpert = false,
  collapsed = false,
  onToggle,
  activeItem = 'profile',
}) {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const items = NAV_ITEMS.filter((item) => !item.expertOnly || isExpert)

  // ← async so it waits for the backend token deletion before redirecting
  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const NavItem = ({ item }) => {
    const Icon = item.icon
    const isActive = item.key === activeItem
    const profilePath = isExpert ? '/profile/expert' : '/profile/amateur'
    const href = item.to ?? profilePath

    return (
      <Link
        to={href}
        className={`
          flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
          ${isActive
            ? 'bg-[#B86A3C]/15 text-[#B86A3C]'
            : 'text-[#2A2A2A]/75 hover:bg-[#E6D3A3]/25 hover:text-[#2A2A2A]'
          }
        `}
        title={collapsed ? item.label : undefined}
      >
        <span className={`shrink-0 transition-colors duration-200 ${isActive ? 'text-[#B86A3C]' : ''}`}>
          <Icon />
        </span>
        <span
          className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
            collapsed ? 'max-w-0 opacity-0' : 'max-w-[160px] opacity-100'
          }`}
        >
          {item.label}
        </span>
      </Link>
    )
  }

  const desktopSidebar = (
    <aside
      className={`
        hidden lg:flex flex-col fixed top-0 left-0 h-screen
        border-r border-[#E6D3A3] bg-[#E6D3A3] z-30
        transition-all duration-300
        ${collapsed ? 'w-[72px]' : 'w-[240px]'}
      `}
    >
      <div className="flex items-center gap-2.5 px-4 pt-6 pb-2 overflow-hidden">
        <img src={logoIcon} alt="Folktie" className="w-8 h-8 shrink-0" />
        <img
          src={logoText}
          alt="Folktie"
          className={`h-[16px] transition-all duration-200 [filter:brightness(0)_saturate(100%)] opacity-80 ${
            collapsed ? 'max-w-0 opacity-0' : 'max-w-[120px] opacity-80'
          }`}
        />
      </div>

      {onToggle && (
        <div className="px-3 pb-2">
          <button
            onClick={onToggle}
            className="inline-flex items-center gap-2 px-2 py-1.5 rounded-lg text-[#2A2A2A]/75 hover:text-[#2A2A2A] hover:bg-[#FAF8F3] transition-all duration-200 cursor-pointer"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <CollapseIcon collapsed={collapsed} />
          </button>
        </div>
      )}

      <nav className="flex-1 flex flex-col gap-1 px-3 py-2">
        {items.map((item) => (
          <NavItem key={item.key} item={item} />
        ))}
      </nav>

      <div className="px-3 pb-5">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium w-full text-[#2A2A2A]/75 hover:bg-[#B86A3C]/15 hover:text-[#B86A3C] transition-all duration-200 cursor-pointer"
          title={collapsed ? 'Logout' : undefined}
        >
          <span className="shrink-0">
            <LogoutIcon />
          </span>
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-200 ${
              collapsed ? 'max-w-0 opacity-0' : 'max-w-[120px] opacity-100'
            }`}
          >
            Logout
          </span>
        </button>
      </div>
    </aside>
  )

  const mobileBar = (
    <>
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#E6D3A3] border-t border-[#E6D3A3] z-40 px-2 py-1.5 flex items-center justify-around">
        {items.slice(0, 4).map((item) => {
          const Icon = item.icon
          const isActive = item.key === activeItem
          const profilePath = isExpert ? '/profile/expert' : '/profile/amateur'
          const href = item.to ?? profilePath
          return (
            <Link
              key={item.key}
              to={href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-[10px] font-medium transition-colors ${
                isActive ? 'text-[#B86A3C]' : 'text-[#2A2A2A]/75'
              }`}
            >
              <Icon />
              <span>{item.label.split(' ')[0]}</span>
            </Link>
          )
        })}
        <button
          onClick={() => setMobileOpen(true)}
          className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg text-[10px] font-medium text-[#2A2A2A]/75 cursor-pointer"
        >
          <MenuIcon />
          <span>More</span>
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-charcoal-900/45" onClick={() => setMobileOpen(false)} />

          <div className="absolute bottom-0 left-0 right-0 bg-[#FAF8F3] rounded-t-2xl p-5 pb-8 animate-slide-up border-t border-[#E6D3A3]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-[#2A2A2A]">Menu</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-[#2A2A2A]/75 hover:text-[#2A2A2A] transition-colors cursor-pointer"
              >
                <CloseIcon />
              </button>
            </div>

            <nav className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon
                const isActive = item.key === activeItem
                const profilePath = isExpert ? '/profile/expert' : '/profile/amateur'
                const href = item.to ?? profilePath
                return (
                  <Link
                    key={item.key}
                    to={href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#B86A3C]/15 text-[#B86A3C]'
                        : 'text-[#2A2A2A] hover:bg-[#E6D3A3]/25'
                    }`}
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </Link>
                )
              })}

              <button
                onClick={async () => {
                  setMobileOpen(false)
                  await handleLogout()
                }}
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium w-full text-[#2A2A2A] hover:bg-[#B86A3C]/15 hover:text-[#B86A3C] transition-colors cursor-pointer"
              >
                <LogoutIcon />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  )

  return (
    <>
      {desktopSidebar}
      {mobileBar}
    </>
  )
}