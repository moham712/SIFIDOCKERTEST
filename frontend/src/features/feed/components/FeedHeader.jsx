/**
 * FeedHeader — Page header for the home feed.
 * Displays "Home Feed" title in Playfair Display with a dynamic
 * time-based greeting and a decorative sand-colored separator.
 */

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning, explorer. What\u2019s been uncovered today?'
  if (hour < 18) return 'Good afternoon. New discoveries await.'
  return 'Good evening. Explore today\u2019s heritage stories.'
}

export default function FeedHeader() {
  return (
    <div className="mb-6">
      <h1
        className="text-xl lg:text-2xl font-bold text-[#2A2A2A]"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Home Feed
      </h1>
      <p className="text-sm text-[#2A2A2A]/50 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
        {getGreeting()}
      </p>
      <div className="mt-4 h-px bg-[#E6D3A3]" />
    </div>
  )
}
