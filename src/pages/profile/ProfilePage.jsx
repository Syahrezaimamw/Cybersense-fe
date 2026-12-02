import { useEffect, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getProfile, updateProfile } from '../../services/userService'
import { api } from '../../services/api'

export default function ProfilePage() {
  const { user, refresh } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [passwords, setPasswords] = useState({ current: '', next: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [created, setCreated] = useState('')
  useEffect(() => {
    getProfile().then((profile) => {
      setName(profile.name)
      setCreated(profile.created_at ? new Intl.DateTimeFormat('en-US',{month:'short',year:'numeric'}).format(new Date(profile.created_at)) : '')
    }).catch((apiError) => setError(apiError.message))
  }, [])
  const saveName = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      await updateProfile(name)
      await refresh()
      setMessage('Profile updated.')
    } catch (apiError) {
      setError(apiError.message)
    }
  }
  const savePassword = async (event) => {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      await api.patch('/users/me/password', { currentPassword: passwords.current, newPassword: passwords.next })
      setPasswords({ current: '', next: '' })
      setMessage('Password updated.')
    } catch (apiError) {
      setError(apiError.message)
    }
  }
  return (
    <div className="max-w-3xl py-10 pb-16">
      <h1 className="text-2xl font-bold text-primary mb-2">Profile & Account Settings</h1><p className="text-secondary mb-8">Manage your personal information and password.</p>
      {message && <p role="status" className="mb-4 p-3 rounded-lg bg-[#EBF6F0] text-[#2F8F5B]">{message}</p>}{error && <p role="alert" className="mb-4 p-3 rounded-lg bg-[#FBEDED] text-error">{error}</p>}
      <form onSubmit={saveName} className="bg-white rounded-xl p-6 shadow-sm mb-6"><h2 className="font-semibold text-primary mb-5">Personal Information</h2><label className="block text-sm text-primary mb-4">Full name<input value={name} onChange={(e)=>setName(e.target.value)} className="mt-2 w-full h-11 px-3 rounded-lg bg-surface-container-low"/></label><label className="block text-sm text-primary mb-5">Email address<input value={user?.email || ''} readOnly className="mt-2 w-full h-11 px-3 rounded-lg bg-surface-container-low text-secondary"/></label><p className="text-xs text-secondary mb-4">Member since {created}</p><button className="px-5 py-2.5 rounded-lg bg-primary text-white">Save Changes</button></form>
      <form onSubmit={savePassword} className="bg-white rounded-xl p-6 shadow-sm"><h2 className="font-semibold text-primary mb-5">Change Password</h2><label className="block text-sm text-primary mb-4">Current password<input type="password" value={passwords.current} onChange={(e)=>setPasswords({...passwords,current:e.target.value})} required className="mt-2 w-full h-11 px-3 rounded-lg bg-surface-container-low"/></label><label className="block text-sm text-primary mb-5">New password<input type="password" value={passwords.next} onChange={(e)=>setPasswords({...passwords,next:e.target.value})} required className="mt-2 w-full h-11 px-3 rounded-lg bg-surface-container-low"/></label><button className="px-5 py-2.5 rounded-lg bg-primary text-white">Update Password</button></form>
    </div>
  )
}
