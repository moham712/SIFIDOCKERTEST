/**
 * AmateurProfilePage — profile page for community contributors.
 *
 * Layout: Collapsible sidebar (left) + Content (right)
 * Sections: Sand gradient header, "My Gallery" + "Badges" tabs, Edit modal
 */

import { useState } from 'react'
import ProfileSidebar from '../components/ProfileSidebar'
import { useSidebar } from '../context/SidebarContext'
import ProfileHeader from '../features/profile/components/ProfileHeader'
import GalleryGrid from '../features/profile/components/GalleryGrid'
import EditProfileModal from '../features/profile/components/EditProfileModal'

/* Mock user data — replace with real data from API / context */
const MOCK_USER = {
  name: 'Yasmine Houari',
  username: '@yasmine_h',
  email: 'yasmine@example.com',
  bio: 'Heritage enthusiast documenting the beauty of Tlemcen.',
  avatar: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80',
  banner: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80',
}

const MOCK_STATS = {
  contributions: 12,
  followers: 142,
  following: 89,
}

export default function AmateurProfilePage() {
  const [editOpen, setEditOpen] = useState(false)
  const [user, setUser] = useState(MOCK_USER)
  const { collapsed: sidebarCollapsed, toggle: toggleSidebar } = useSidebar()

 const handleSave = (updatedData) => {
  setUser((prev) => ({
    ...prev,
    username: updatedData.username || prev.username,
    email: updatedData.email || prev.email,
    bio: updatedData.bio || prev.bio,
    // Use Django URL if file was uploaded, otherwise keep existing
    avatar: updatedData.avatarFile
      ? updatedData.profile_picture || URL.createObjectURL(updatedData.avatarFile)
      : prev.avatar,
    banner: updatedData.bannerFile
      ? updatedData.banner_picture || URL.createObjectURL(updatedData.bannerFile)
      : prev.banner,
  }))
}

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Collapsible sidebar */}
      <ProfileSidebar
        isExpert={false}
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        activeItem="profile"
      />

      {/* Main content — offset adjusts with sidebar collapse */}
      <main
        className={`pb-20 lg:pb-0 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[240px]'
        }`}
      >
        <div className="w-full px-0 sm:px-0 py-0">
          <ProfileHeader
            user={user}
            stats={MOCK_STATS}
            isExpert={false}
            onEditClick={() => setEditOpen(true)}
            statLabels={{ first: 'CONTRIBUTIONS' }}
          />

          <div className="px-4 sm:px-6 pb-6">
            <GalleryGrid tabs={['My Gallery']} />
          </div>
        </div>
      </main>

      {/* Edit modal */}
      <EditProfileModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        user={user}
        onSave={handleSave}
      />
    </div>
  )
}
