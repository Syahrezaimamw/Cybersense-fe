import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { api } from '../../../../services/api'
import AccountSecurity from './components/AccountSecurity'
import PersonalInformation from './components/PersonalInformation'
import ProfileSummary from './components/ProfileSummary'
import ProfileToast from './components/ProfileToast'

function AdminProfile() {
  const { adminIdentity, setAdminIdentity } = useOutletContext()
  const [name, setName] = useState(adminIdentity.name)
  const [email] = useState(adminIdentity.email)
  const [toast, setToast] = useState(null)
  const [toastVisible, setToastVisible] = useState(false)
  const [error, setError] = useState('')

  const updateIdentity = async (event) => {
    event.preventDefault()
    setError('')
    try {
      const response = await api.patch('/users/me', { name: name.trim() })
      setAdminIdentity({ name: response.data.data.name, email })
      setToast({ title: 'Informasi Diperbarui', message: 'Personal information updated successfully.' })
      setToastVisible(true)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const notifyPasswordUpdated = () => {
    setToast({
      title: 'Kata Sandi Diperbarui',
      message: 'Administrator password updated successfully.',
    })
    setToastVisible(true)
  }

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 bg-white px-6 py-10">
      <ProfileToast
        title={toast?.title ?? ''}
        message={toast?.message ?? ''}
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
      />

      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] leading-9 font-semibold tracking-[-0.01em] text-[#121c2a]">
          Admin Profile
        </h1>
        <p className="text-sm leading-[22px] text-[#43474e]">
          Manage your administrator account information and security settings.
        </p>
      </header>

      <ProfileSummary identity={adminIdentity} />

      <div className="flex max-w-3xl flex-col gap-4">
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <PersonalInformation
          name={name}
          email={email}
          onNameChange={setName}
          onEmailChange={() => {}}
          onSubmit={updateIdentity}
        />
        <AccountSecurity onPasswordUpdated={notifyPasswordUpdated} />
      </div>
    </div>
  )
}

export default AdminProfile
