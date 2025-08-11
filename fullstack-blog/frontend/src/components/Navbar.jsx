import { Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="bg-white shadow rounded p-4 mb-6">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">EarnBlog</Link>
        <div className="space-x-4">
          <Link to="/category/news">News</Link>
          <Link to="/category/entertainment">Entertainment</Link>
          <Link to="/category/courses">Free Courses</Link>
          <Link to="/category/technology">Technology</Link>
        </div>
      </div>
    </nav>
  )
}
