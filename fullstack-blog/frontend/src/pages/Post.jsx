import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import API from '../services/api'

export default function Post(){
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  useEffect(()=>{ API.get(`/posts/${slug}`).then(r=> setPost(r.data)).catch(console.error) },[slug])
  if(!post) return <div>Loading...</div>
  return (
    <article className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <div className="text-sm text-gray-500">{post.category} • {new Date(post.publishedAt).toLocaleString()}</div>
      {post.coverImage && <img src={post.coverImage} alt="cover" className="w-full mt-4 rounded" />}
      <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: post.content }} />

      {post.externalShortlinkId && (
        <div className="mt-6">
          <a className="btn" href={`/r/${post.externalShortlinkId}`}>Open Link (may contain ads)</a>
        </div>
      )}
    </article>
  )
}
