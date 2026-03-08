import { useState } from 'react'
import '../App.css'
import FolkTiePost from '../components/FolkTiePost'
import monument2 from '../assets/images/monuments/monument1.jpg'
export default function Home() {

  return (
    <>
<div style={{width:'600px', padding:'2rem', display:'flex', gap:'2rem', flexDirection:'column'}}>
      <FolkTiePost
        authorName="Fatima Ben"
        authorAvatar=""
        timestamp="2 hours ago"
        isExpert={true}
        isMonumentInDanger={false}
        category="Crafts"
        title="Traditional Moroccan Crafts"
        description="Discover the beauty of handwoven carpets and their cultural significance."
        imageUrl={monument2}
        reactionCount={42}
        commentCount={8}
        annotationCount={3}
      />
           <FolkTiePost
        authorName="Sifi Ben"
        authorAvatar=""
        timestamp="5 hours ago"
        isExpert={false}
        isMonumentInDanger={true}
        category="Islamique Art"
        title="Traditional Moroccan Crafts"
        description="Discover the beauty of handwoven carpets and their cultural significance."
        imageUrl={monument2}
        reactionCount={42}
        commentCount={8}
        annotationCount={3}
      />
      
      <FolkTiePost
        authorName="Mohammed Ahmed"
        authorAvatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100"
        timestamp="4 hours ago"
        isExpert={false}
        isMonumentInDanger={true}
        category="Heritage Sites"
        title="Preserving Ancient Kasbahs"
        description="Learn about the restoration efforts of historical kasbahs in Morocco."
        imageUrl= {monument2}
        reactionCount={67}
        commentCount={12}
        annotationCount={5}
        authorHandle='@ayoub-kkkk20'
        location='jijel-jijel'
      />
      </div>
    </>
  )
}
