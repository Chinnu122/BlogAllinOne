import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Category from './pages/Category'
import Post from './pages/Post'
import Admin from './pages/AdminDashboard'
import Redirector from './pages/Redirector'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App/>}>
          <Route index element={<Home/>} />
          <Route path="category/:name" element={<Category/>} />
          <Route path="post/:slug" element={<Post/>} />
          <Route path="admin" element={<Admin/>} />
          <Route path="r/:code" element={<Redirector/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
