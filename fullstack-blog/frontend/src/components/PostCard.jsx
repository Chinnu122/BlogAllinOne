import { Link } from 'react-router-dom'

export default function PostCard({ post }){
  return (
    <article className="bg-white rounded shadow p-4">
      <img src={post.coverImage || 'https://via.placeholder.com/600x300'} alt={post.title} className="w-full h-40 object-cover rounded" />
      <h2 className="text-lg font-semibold mt-2"><Link to={`/post/${post.slug}`}>{post.title}</Link></h2>
      <p className="text-sm text-gray-600">{post.excerpt}</p>
      <div className="mt-2 text-xs text-gray-500">{post.category} • {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ''}</div>
    </article>
  )
}
