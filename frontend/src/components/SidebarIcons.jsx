/**
 * SidebarIcons — icon components for the navigation sidebar.
 * Uses lucide-react for consistent, homogeneous icons.
 */

import {
  Home,
  Globe,
  FilePlus,
  TriangleAlert,
  Users,
  User,
  LogOut,
  ChevronLeft,
  Menu,
  X,
} from 'lucide-react'

const size = 20
const strokeWidth = 1.8

export function HomeIcon() {
  return <Home size={size} strokeWidth={strokeWidth} />
}

export function ExploreIcon() {
  return <Globe size={size} strokeWidth={strokeWidth} />
}

export function ContributeIcon() {
  return <FilePlus size={size} strokeWidth={strokeWidth} />
}

export function CrisisHubIcon() {
  return <TriangleAlert size={size} strokeWidth={strokeWidth} />
}

export function GroupsIcon() {
  return <Users size={size} strokeWidth={strokeWidth} />
}

export function ProfileIcon() {
  return <User size={size} strokeWidth={strokeWidth} />
}

export function LogoutIcon() {
  return <LogOut size={size} strokeWidth={strokeWidth} />
}

export function CollapseIcon({ collapsed }) {
  return (
    <ChevronLeft
      size={16}
      strokeWidth={2}
      className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
    />
  )
}

export function MenuIcon() {
  return <Menu size={size} strokeWidth={strokeWidth} />
}

export function CloseIcon() {
  return <X size={size} strokeWidth={strokeWidth} />
}
