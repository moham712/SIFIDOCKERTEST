/**
 * HomeFeedPage — Main feed view for FolkTie heritage platform.
 * Three-column layout (desktop): sidebar (external) | center feed | right widgets.
 * Mobile: center feed only.
 *

 */

import FolkTiePost from '../components/FolkTiePost'
import ProfileSidebar from '../components/ProfileSidebar'
import { useSidebar } from '../context/SidebarContext'
import FeedHeader from '../features/feed/components/FeedHeader'
import FeaturedHeroPost from '../features/feed/components/FeaturedHeroPost'
import ThisDayWidget from '../features/feed/components/ThisDayWidget'
import ExpertsWidget from '../features/feed/components/ExpertsWidget'
import HeritageStatsWidget from '../features/feed/components/HeritageStatsWidget'
import monument3 from '../assets/images/monuments/monument3.jpg'
import monument4 from '../assets/images/monuments/monument4.jpg'
import monument7 from '../assets/images/monuments/monument7.jpg'


// ─── Mock Data ───────────────────────────────────────────────────────────────

const FEATURED_POST = {
  postId: 'featured-001',
  authorName: 'Dr. Amine Mansouri',
  authorHandle: '@mansouri_arch',
  authorAvatar: '',
  timestamp: '2h ago',
  isExpert: true,
  isMonumentInDanger: false,
  category: 'Architectural Monument',
  location: 'Tlemcen, Algeria',
  title: 'The Great Mosque of Tlemcen',
  description:
    'One of the most remarkable examples of Almoravid architecture. Built in 1082, it stands as a testament to the North African medieval craftsmanship.',
  imageUrl: monument7,
  reactionCount: 124,
  commentCount: 18,
  shareCount: 9,
}

const MOCK_POSTS = [
  {
    postId: 'post-001',
    authorName: 'Yasmine Belkacem',
    authorHandle: '@yasmine_ruins',
    authorAvatar: '',
    timestamp: '4h ago',
    isExpert: false,
    isMonumentInDanger: false,
    category: 'Roman Ruins',
    location: 'Tipasa, Algeria',
    title: 'The Coastal Ruins of Tipasa',
    description:
      'A morning walk through the ancient Roman, Punic, and early Christian ruins overlooking the Mediterranean. The blend of civilizations here is unlike any other site.',
    imageUrl: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800',
    reactionCount: 87,
    commentCount: 12,
    shareCount: 5,
    annotationCount: 3,
  },
  {
    postId: 'post-002',
    authorName: 'Prof. Rachid Kheddam',
    authorHandle: '@rachid_heritage',
    authorAvatar: '',
    timestamp: '6h ago',
    isExpert: true,
    isMonumentInDanger: true,
    category: 'Urban Heritage',
    location: 'Algiers, Algeria',
    title: 'The Casbah of Algiers: A Living Heritage Under Threat',
    description:
      'Despite its UNESCO status, the Casbah continues to deteriorate. Documenting its current state is critical for future preservation efforts.',
    imageUrl: 'https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?w=800',
    reactionCount: 203,
    commentCount: 34,
    shareCount: 21,
    annotationCount: 7,
  },
  {
    postId: 'post-003',
    authorName: 'Nadia Ferhat',
    authorHandle: '@nadia_archeo',
    authorAvatar: '',
    timestamp: '9h ago',
    isExpert: false,
    isMonumentInDanger: false,
    category: 'Roman Ruins',
    location: 'Djemila, Algeria',
    title: 'Djemila: The Jewel of Roman North Africa',
    description:
      'Exploring the remarkably preserved Roman ruins nestled in the mountains of Setif. The forum, temples, and mosaics tell stories of a thriving ancient city.',
    imageUrl: monument4,
    reactionCount: 156,
    commentCount: 22,
    shareCount: 14,
    annotationCount: 2,
  },
  {
    postId: 'post-004',
    authorName: 'Dr. Omar Boukhari',
    authorHandle: '@omar_timgad',
    authorAvatar: '',
    timestamp: '12h ago',
    isExpert: true,
    isMonumentInDanger: false,
    category: 'Archaeological Site',
    location: 'Timgad, Algeria',
    title: 'Timgad: The Pompeii of North Africa',
    description:
      'Founded by Emperor Trajan around 100 AD, Timgad\'s grid layout remains one of the best-preserved examples of Roman urban planning ever discovered.',
    imageUrl: monument3,
    reactionCount: 98,
    commentCount: 15,
    shareCount: 8,
    annotationCount: 0,
  },
]

const THIS_DAY = {
  title: 'The Casbah of Algiers',
  fact: 'On this day in 1992, the Casbah of Algiers was inscribed as a UNESCO World Heritage Site, recognizing its unique urban fabric dating back to the Ottoman period.',
}

const EXPERTS = [
  { name: 'Dr. Leila Messadi', handle: '@leila_archeo', initial: 'L' },
  { name: 'Karim Benali', handle: '@karim_heritage', initial: 'K' },
  { name: 'Prof. Sara Touati', handle: '@sara_touati', initial: 'S' },
]

const STATS = [
  { value: '1,240', label: 'Monuments Documented' },
  { value: '348', label: 'Posts Shared' },
  { value: '92', label: 'Active Scholars' },
]

// ─── Component ───────────────────────────────────────────────────────────────

export default function HomeFeedPage({ onNavigate = () => {} }) {
  const { collapsed, toggle } = useSidebar()

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <ProfileSidebar
        activeItem="home"
        collapsed={collapsed}
        onToggle={toggle}
      />

      <main
        className={`pb-20 lg:pb-0 transition-all duration-300 ${
          collapsed ? 'lg:ml-[72px]' : 'lg:ml-[240px]'
        }`}
      >
        <div className="flex gap-8 w-full px-4 lg:px-6 py-6">
          {/* ── Center Feed ── */}
          <div className="flex-1 min-w-0">
            <FeedHeader />
            <FeaturedHeroPost {...FEATURED_POST} onNavigate={onNavigate} />

            <div className="flex flex-col gap-5">
              {MOCK_POSTS.map((post) => (
                <FolkTiePost key={post.postId} {...post} onNavigate={onNavigate} />
              ))}
            </div>
          </div>

          {/* ── Right Panel (desktop only) ── */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-6 flex flex-col gap-5">
              <ThisDayWidget title={THIS_DAY.title} fact={THIS_DAY.fact} />
              <ExpertsWidget experts={EXPERTS} />
              <HeritageStatsWidget stats={STATS} />
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
