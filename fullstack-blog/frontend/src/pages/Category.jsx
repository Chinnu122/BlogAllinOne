import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import API from '../services/api'
import PostCard from '../components/PostCard'

export default function Category(){
  const { name } = useParams()
  const [posts, setPosts] = useState([])
  useEffect(()=>{ API.get('/posts?category='+name).then(r=> setPosts(r.data)).catch(console.error) },[name])
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.map(p=> <PostCard key={p._id} post={p} />)}
      </div>
    </div>
  )
}
