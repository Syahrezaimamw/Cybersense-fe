import { NavLink, useNavigate } from 'react-router-dom'
import { Home, ClipboardCheck, History, UserRound, LogOut, Menu, Bell } from 'lucide-react'
import { useState } from 'react'
import Logo from '../components/navigation/Logo'
import { useAuth } from '../contexts/AuthContext'

const links = [
  { to: '/dashboard', label: 'Home', icon: Home },
  { to: '/assessment', label: 'Assessment', icon: ClipboardCheck },
  { to: '/history', label: 'History', icon: History },
]

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const signOut = () => { logout(); navigate('/login') }
  const initials = user?.name?.trim().charAt(0).toUpperCase() || '?'
  return (
    <div className="min-h-screen bg-surface">
      <aside className={`fixed z-50 inset-y-0 left-0 w-64 bg-[#14243D] px-4 py-6 text-white flex flex-col justify-between transition-transform md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div>
          <div className="px-2 mb-8"><Logo to="/dashboard" inverse /></div>
          <nav className="space-y-1.5">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/dashboard'} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${isActive ? 'bg-[#1E3A5F] text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
                <Icon size={19} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="border-t border-white/10 pt-4 space-y-1.5">
          <NavLink to="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-white/5 hover:text-white text-sm"><UserRound size={19} />Profile</NavLink>
          <button onClick={signOut} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-white/5 hover:text-white text-sm"><LogOut size={19} />Log out</button>
        </div>
      </aside>
      {open && <button aria-label="Close menu" className="fixed inset-0 z-40 bg-black/30 md:hidden" onClick={() => setOpen(false)} />}
      <div className="md:pl-64">
        <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white/90 backdrop-blur-md z-30 border-b border-slate-100 flex items-center justify-between px-4 md:px-8">
          <button className="md:hidden p-2" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <div className="ml-auto flex items-center gap-4">
            <button className="p-2 text-secondary hover:text-primary"><Bell size={20} /></button>
            <NavLink to="/profile" className="flex items-center gap-3">
              <div className="hidden sm:block text-right"><div className="text-sm font-semibold text-primary">{user?.name}</div><div className="text-xs text-secondary">Student</div></div>
              <span className="w-9 h-9 rounded-full bg-primary-container text-white flex items-center justify-center font-semibold">{initials}</span>
            </NavLink>
          </div>
        </header>
        <main className="pt-16 min-h-screen px-4 md:px-8">{children}</main>
      </div>
    </div>
  )
}
