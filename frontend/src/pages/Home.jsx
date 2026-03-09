import { useState } from 'react'
import '../App.css'
import FolkTiePost from '../components/FolkTiePost'
import monument2 from '../assets/images/monuments/monument1.jpg'
export default function Home() {

  return (
    <>
 
 
 <div style={{width:'600px', margin:'0 auto', padding:'20px'}}>
  <FolkTiePost
    postId="post-001"
  authorName="Yasmine Kader"
    authorHandle="@yasmine_k"
    authorAvatar=""
    timestamp="3 hours ago"
    isExpert={false}
    isMonumentInDanger={false}
    category="Urban Heritage"
    location="Algiers, Algeria"
    title="The Casbah of Algiers: A Living Heritage"
    description="Walking through the narrow streets of the Casbah, you can still feel centuries of history in every stone. The Ottoman-era architecture blends with everyday life in ways few places on earth can match."
    imageUrl={monument2}
    reactionCount={74}
    commentCount={18}
    shareCount={9}
    annotationCount={0}
    onNavigate={(id) => console.log('Navigate to', id)}
  />
 
  
  <FolkTiePost
    postId="post-002"
    authorName="Dr. Amine Mansouri"
    authorHandle="@mansouri_arch"
    authorAvatar=""
    timestamp="1 day ago"
    isExpert={true}
    isMonumentInDanger={true}
    category="Ancient Civilization"
    location="Batna, Algeria"
    title="Ruins of Timgad: Urgent Conservation Needed"
    description="Recent seismic activity and uncontrolled vegetation growth are accelerating the deterioration of Timgad's Roman arches. Without immediate intervention, we risk losing irreplaceable 2nd-century structures."
    imageUrl={monument2}
    reactionCount={213}
    commentCount={47}
    shareCount={31}
    annotationCount={3}
    onNavigate={(id) => console.log('Navigate to', id)}
  />
 </div>
    </>
  )
}
