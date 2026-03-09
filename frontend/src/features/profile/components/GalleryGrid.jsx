/**
 * GalleryGrid — responsive grid of post/gallery cards with tab navigation.
 *
 * Props:
 *   items — array of { id, title, date, image }
 *   tabs  — array of tab labels, e.g. ['My Gallery', 'Badges'] or ['My Posts']
 */

import { useState } from 'react'
import { Calendar, Image } from 'lucide-react'
import monument1 from '../../../assets/images/monuments/monument1.jpg'
import monument5 from '../../../assets/images/monuments/monument5.jpg'  
import monument6 from '../../../assets/images/monuments/monument6.jpg'
const placeholderItems = [
  { id: 1, title: 'Details of Ketchawa Mosque',  date: 'Oct 12, 2023', image: monument1 },
  { id: 2, title: 'Tipaza Roman Ruins Survey',   date: 'Sep 28, 2023', image: monument5 },
  { id: 3, title: 'Mansourah Minaret Study',     date: 'Aug 15, 2023', image: monument6 },
]

export default function GalleryGrid({ items = placeholderItems, tabs = ['My Gallery'] }) {
  const [activeTab, setActiveTab] = useState(tabs[0])

  return (
    <div className="mt-5 sm:mt-6">
      {/* Tab header */}
      <div className="border-b border-[#E6D3A3] mb-6 flex gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === tab
                ? 'text-[#B86A3C] border-b-2 border-[#B86A3C]'
                : 'text-[#2A2A2A]/75 hover:text-[#2A2A2A]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Grid — first tab shows items, secondary tabs show empty state */}
      {activeTab === tabs[0] ? (
        items.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </div>
        )
      ) : (
        <EmptyState message="No badges earned yet." />
      )}
    </div>
  )
}

function GalleryCard({ item }) {
  return (
    <div className="group rounded-xl overflow-hidden border border-[#E6D3A3] bg-white hover:shadow-md transition-shadow duration-200 cursor-pointer">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF8F3]">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="p-3.5">
        <h3 className="font-display text-sm font-semibold text-[#2A2A2A] truncate">{item.title}</h3>
        <p className="flex items-center gap-1 text-xs text-[#2A2A2A]/75 mt-1">
          <Calendar size={12} strokeWidth={2} className="shrink-0" />
          {item.date}
        </p>
      </div>
    </div>
  )
}

function EmptyState({ message = 'No posts yet. Start contributing!' }) {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E6D3A3]/35 flex items-center justify-center">
        <Image size={28} strokeWidth={1.5} className="text-[#2A2A2A]/55" />
      </div>
      <p className="text-[#2A2A2A]/75 text-sm">{message}</p>
    </div>
  )
}
