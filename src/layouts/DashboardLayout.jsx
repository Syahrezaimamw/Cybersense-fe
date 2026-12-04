import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  ClipboardCheck,
  HelpCircle,
  History,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  ScrollText,
  ShieldCheck,
  UserRound,
  Users,
} from 'lucide-react'
import Logo from '../components/navigation/Logo'
import { useAuth } from '../contexts/AuthContext'

const userNavigation = [
  { to: '/dashboard', label: 'Home', icon: Home },
  { to: '/assessment', label: 'Assessment', icon: ClipboardCheck },
  { to: '/history', label: 'History', icon: History },
]

const adminNavigation = [
  { to: '/admin/overview', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/questions', label: 'Questions', icon: HelpCircle },
  { to: '/admin/recommendations', label: 'Recommendations', icon: ShieldCheck },
  { to: '/admin/audit-log', label: 'Audit Log', icon: ScrollText },
]

function getInitials(name) {
  return name?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '?'
}

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const [displayName, setDisplayName] = useState(user?.name || '')
  const navigate = useNavigate()
  const isAdmin = user?.role === 'admin'
  const homePath = isAdmin ? '/admin/overview' : '/dashboard'
  const profilePath = isAdmin ? '/admin/profile' : '/profile'
  const links = isAdmin ? adminNavigation : userNavigation

  const adminIdentity = { name: displayName, email: user?.email || '' }
  const setAdminIdentity = (identity) => setDisplayName(identity.name)

  const signOut = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-surface">
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between bg-[#14243D] px-4 py-6 text-white transition-transform md:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div>
          <div className="mb-8 px-2">
            <Logo to={homePath} inverse />
            {isAdmin && <p className="mt-2 pl-1 text-[10px] font-semibold tracking-[0.16em] text-[#b7c7e7]">ADMIN PANEL</p>}
          </div>
          {isAdmin && <p className="px-3 pb-2 text-[10px] font-semibold tracking-wider text-[#8aa4cf]">MAIN NAVIGATION</p>}
          <nav aria-label={isAdmin ? 'Admin navigation' : 'Main navigation'} className="space-y-1.5">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-[#1E3A5F] text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
              >
                <Icon size={19} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="space-y-1.5 border-t border-white/10 pt-4">
          <NavLink
            to={profilePath}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${isActive ? 'bg-[#1E3A5F] text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
          >
            <UserRound size={19} />Profile
          </NavLink>
          <button onClick={signOut} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-slate-300 hover:bg-white/5 hover:text-white">
            <LogOut size={19} />Log out
          </button>
        </div>
      </aside>

      {menuOpen && <button aria-label="Close menu" className="fixed inset-0 z-40 bg-black/30 md:hidden" onClick={() => setMenuOpen(false)} />}

      <div className="md:pl-64">
        <header className="fixed top-0 right-0 left-0 z-30 flex h-16 items-center justify-between border-b border-slate-100 bg-white/90 px-4 backdrop-blur-md md:left-64 md:px-8">
          <button className="p-2 md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></button>
          <div className="hidden items-center gap-2 text-sm font-semibold text-primary sm:flex">
            {isAdmin ? <ShieldCheck size={18} /> : <Home size={18} />}
            <span>{isAdmin ? 'CyberSense Admin Portal' : 'CyberSense'}</span>
          </div>
          <NavLink to={profilePath} className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <div className="text-sm font-semibold text-primary">{displayName}</div>
              <div className="text-xs text-secondary">{isAdmin ? 'Administrator' : 'Student'}</div>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-container font-semibold text-white">{getInitials(displayName)}</span>
          </NavLink>
        </header>

        <main className={`min-h-screen pt-16 ${isAdmin ? '' : 'px-4 md:px-8'}`}>
          <Outlet context={{ adminIdentity, setAdminIdentity }} />
        </main>
      </div>
    </div>
  )
}
