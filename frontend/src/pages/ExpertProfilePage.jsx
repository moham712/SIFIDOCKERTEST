import { useState, useEffect } from 'react'
import ProfileSidebar from '../components/ProfileSidebar'
import { useSidebar } from '../context/SidebarContext'
import { useAuth } from '../hooks/useAuth'
import { api } from '../api'
import ProfileHeader from '../features/profile/components/ProfileHeader'
import GalleryGrid from '../features/profile/components/GalleryGrid'
import EditExpertModal from '../features/profile/components/EditExpertModal'

const MOCK_STATS = {
  posts: 42,
  followers: 856,
  following: 120,
}

export default function ExpertProfilePage() {
  const [editOpen, setEditOpen] = useState(false)
  const { user: authUser, updateProfile } = useAuth()
  const { collapsed: sidebarCollapsed, toggle: toggleSidebar } = useSidebar()

  const [user, setUser] = useState({
    name: authUser?.username || '',
    username: authUser?.username || '',
    email: authUser?.email || '',
    bio: authUser?.biography || '',
    specialty: authUser?.specialite || '',
    avatar: authUser?.profile_picture || '',
    banner: authUser?.banner_picture || '',
  })

  // ← Fetch fresh profile from API on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/get-profile/')
        setUser({
          name: res.data.username,
          username: res.data.username,
          email: res.data.email,
          bio: res.data.biography || '',
          specialty: res.data.specialite || '',
          avatar: res.data.profile_picture || '',
          banner: res.data.banner_picture || '',
        })
      } catch (err) {
        console.error('Failed to fetch profile:', err)
      }
    }
    fetchProfile()
  }, [])

  const handleSave = async (updatedData) => {
    try {
      const formData = new FormData()
      if (updatedData.username) formData.append('username', updatedData.username)
      if (updatedData.email) formData.append('email', updatedData.email)
      if (updatedData.bio) formData.append('biography', updatedData.bio)
      if (updatedData.avatarFile) formData.append('profile_picture', updatedData.avatarFile)
      if (updatedData.bannerFile) formData.append('banner_picture', updatedData.bannerFile)

      await updateProfile(formData)

      // ← Refresh profile from API after save
      const res = await api.get('/get-profile/')
      setUser({
        name: res.data.username,
        username: res.data.username,
        email: res.data.email,
        bio: res.data.biography || '',
        specialty: res.data.specialite || '',
        avatar: res.data.profile_picture || '',
        banner: res.data.banner_picture || '',
      })
    } catch (err) {
      console.error('Failed to update profile:', err)
    }
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <ProfileSidebar
        isExpert
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        activeItem="profile"
      />

      <main
        className={`pb-20 lg:pb-0 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[240px]'
        }`}
      >
        <div className="w-full px-0 sm:px-0 py-0">
          <ProfileHeader
            user={user}
            stats={MOCK_STATS}
            isExpert
            onEditClick={() => setEditOpen(true)}
            statLabels={{ first: 'POSTS' }}
          />
          <div className="px-4 sm:px-6 pb-6">
            <GalleryGrid tabs={['My Posts']} />
          </div>
        </div>
      </main>

      <EditExpertModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        user={user}
        onSave={handleSave}
      />
    </div>
  )
}