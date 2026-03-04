/**
 * GalleryGrid — responsive grid of post/gallery cards with tab navigation.
 *
 * Props:
 *   items — array of { id, title, date, image }
 *   tabs  — array of tab labels, e.g. ['My Gallery', 'Badges'] or ['My Posts']
 */

import { useState } from 'react'

const placeholderItems = [
  { id: 1, title: 'Details of Ketchawa Mosque',  date: 'Oct 12, 2023', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=75' },
  { id: 2, title: 'Tipaza Roman Ruins Survey',   date: 'Sep 28, 2023', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=75' },
  { id: 3, title: 'Mansourah Minaret Study',     date: 'Aug 15, 2023', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=75' },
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
          <CalendarIcon />
          {item.date}
        </p>
      </div>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  )
}

function EmptyState({ message = 'No posts yet. Start contributing!' }) {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E6D3A3]/35 flex items-center justify-center">
        <svg className="w-7 h-7 text-[#2A2A2A]/55" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
        </svg>
      </div>
      <p className="text-[#2A2A2A]/75 text-sm">{message}</p>
    </div>
  )
}
