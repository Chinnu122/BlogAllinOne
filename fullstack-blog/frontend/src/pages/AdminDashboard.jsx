import { useState } from 'react'
import API, { setToken } from '../services/api'

export default function AdminDashboard(){
  const [form, setForm] = useState({ title: '', content:'', excerpt:'', category:'news', isPublished:true });
  const token = localStorage.getItem('token');
  if(token) setToken(token);

  const createPost = async ()=>{
    const res = await API.post('/posts', form);
    alert('Post created: ' + res.data.slug);
  }

  const createShortlink = async ()=>{
    const target = prompt('Target URL for shortlink');
    const res = await API.post('/shortlinks/create', { target });
    alert('Shortlink: ' + res.data.url);
  }

  const sendTelegram = async ()=>{
    const text = prompt('Text to send to Telegram');
    await API.post('/telegram/send', { text });
    alert('Sent');
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Admin</h2>
      <input className="w-full p-2 mb-2" placeholder="Title" value={form.title} onChange={e=> setForm({...form, title: e.target.value})} />
      <input className="w-full p-2 mb-2" placeholder="Excerpt" value={form.excerpt} onChange={e=> setForm({...form, excerpt: e.target.value})} />
      <textarea className="w-full p-2 mb-2" placeholder="HTML content" value={form.content} onChange={e=> setForm({...form, content: e.target.value})} />
      <select value={form.category} onChange={e=> setForm({...form, category: e.target.value})} className="mb-2">
        <option value="news">News</option>
        <option value="entertainment">Entertainment</option>
        <option value="courses">Free Courses</option>
        <option value="technology">Technology</option>
      </select>
      <div className="space-x-2">
        <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={createPost}>Create Post</button>
        <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={createShortlink}>Create Shortlink</button>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={sendTelegram}>Send Telegram</button>
      </div>
    </div>
  )
}
