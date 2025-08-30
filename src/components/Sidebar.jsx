import React from 'react'
import { Home, FolderClosed, Clock, Settings, Users, Rss, BookOpen } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'

const Item = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => `glass rounded-2xl px-3 py-2.5 flex items-center gap-2.5 transition ${
      isActive ? 'ring-1 ring-white/20 bg-white/10' : 'hover:bg-white/5'
    }`}
  >
    <Icon size={16} />
    <span className="text-sm">{label}</span>
  </NavLink>
)

export default function Sidebar() {
  const location = useLocation()
  const isCourseDetail = location.pathname.startsWith('/course/') && !location.pathname.includes('/assignment/')

  if (isCourseDetail) {
    return (
      <aside className="hidden md:flex md:flex-col gap-3 w-40 lg:w-56 p-3 sticky top-24 h-[calc(100vh-8rem)] flex-shrink-0 content-scroll">
        <Item to="/my-courses" icon={FolderClosed} label="Назад к курсам" />
        <div className="h-px bg-white/10 my-2" />
        <Item to="#assignments" icon={BookOpen} label="Задания" />
        <Item to="#stream" icon={Rss} label="Лента" />
        <Item to="#people" icon={Users} label="Участники" />
      </aside>
    )
  }

  return (
    <aside className="hidden md:flex md:flex-col gap-3 w-40 lg:w-56 p-3 sticky top-24 h-[calc(100vh-8rem)] flex-shrink-0 content-scroll">
      <Item to="/overview" icon={Home} label="Overview" />
      <Item to="/my-courses" icon={FolderClosed} label="My Courses" />
      <Item to="/recent" icon={Clock} label="Recent" />
      <Item to="/settings" icon={Settings} label="Settings" />
    </aside>
  )
}
