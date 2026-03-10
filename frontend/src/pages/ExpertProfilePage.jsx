/**
 * ExpertProfilePage — profile page for verified heritage professionals.
 *
 * Layout: Collapsible sidebar (left) + Content (right)
 * Sections: Banner (with dark overlay) + Header (verified badge, specialty),
 *           "My Posts" tab, Edit Professional Profile modal
 */

import { useState } from 'react'
import ProfileSidebar from '../components/ProfileSidebar'
import { useSidebar } from '../context/SidebarContext'
import ProfileHeader from '../features/profile/components/ProfileHeader'
import GalleryGrid from '../features/profile/components/GalleryGrid'
import EditExpertModal from '../features/profile/components/EditExpertModal'

/* Mock expert data — replace with real data from API / context */
const MOCK_USER = {
  name: 'Dr. Ahmed Benmansour',
  username: '@ahmed_arch',
  email: 'ahmed.benmansour@university.dz',
  bio: 'Architectural historian dedicated to documenting the Casbah of Algiers. Working on the digital restoration project of the Ketchawa Mosque.',
  specialty: 'Ottoman Architecture',
  avatar: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=1200&q=80',
  banner: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=1200&q=80',
  portfolioUrl: 'https://benmansour-arch.dz',
}

const MOCK_STATS = {
  posts: 42,
  followers: 856,
  following: 120,
}

export default function ExpertProfilePage() {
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
        isExpert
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
          {/* Profile header with banner + dark overlay */}
          <ProfileHeader
            user={user}
            stats={MOCK_STATS}
            isExpert
            onEditClick={() => setEditOpen(true)}
            statLabels={{ first: 'POSTS' }}
          />

          {/* Posts tab */}
          <div className="px-4 sm:px-6 pb-6">
            <GalleryGrid tabs={['My Posts']} />
          </div>
        </div>
      </main>

      {/* Edit modal */}
      <EditExpertModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        user={user}
        onSave={handleSave}
      />
    </div>
  )
}
