import Logo from '../components/navigation/Logo'

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="h-16 border-b border-slate-200/60 bg-white/90">
        <div className="h-full max-w-7xl mx-auto px-6 flex items-center"><Logo /></div>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-10">{children}</main>
    </div>
  )
}
