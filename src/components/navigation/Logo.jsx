import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo({ to = '/', inverse = false }) {
  return (
    <Link to={to} className="flex items-center gap-2.5">
      <span className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-sm ${inverse ? 'bg-white/10 text-white' : 'bg-primary text-white'}`}>
        <ShieldCheck size={20} />
      </span>
      <span className={`font-bold tracking-tight ${inverse ? 'text-white' : 'text-primary'} text-xl`}>CyberSense</span>
    </Link>
  )
}
