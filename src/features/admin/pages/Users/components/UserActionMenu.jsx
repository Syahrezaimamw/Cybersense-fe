import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { assessmentsData } from '../data/usersData'

function UserActionMenu({
  user,
  triggerElement,
  onClose,
  onDetails,
  onHistory,
  onToggleStatus,
}) {
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    if (!user || !menuRef.current || !triggerElement) return

    const rect = triggerElement.getBoundingClientRect()
    const menuWidth = menuRef.current.offsetWidth || 256
    const menuHeight = menuRef.current.offsetHeight || 160
    const left = Math.max(
      16,
      Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 16),
    )
    const spaceBelow = window.innerHeight - rect.bottom
    const top =
      spaceBelow < menuHeight + 8 && rect.top > menuHeight
        ? rect.top - menuHeight - 4
        : rect.bottom + 4

    menuRef.current.style.top = `${top}px`
    menuRef.current.style.left = `${left}px`
  }, [triggerElement, user])

  useEffect(() => {
    if (!user) return undefined

    const handleOutsideClick = (event) => {
      if (
        !menuRef.current?.contains(event.target) &&
        !triggerElement?.contains(event.target)
      ) {
        onClose()
      }
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('click', handleOutsideClick)
    window.addEventListener('scroll', onClose, true)
    window.addEventListener('resize', onClose)
    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('click', handleOutsideClick)
      window.removeEventListener('scroll', onClose, true)
      window.removeEventListener('resize', onClose)
      window.removeEventListener('keydown', handleEscape)
    }
  }, [onClose, triggerElement, user])

  const runAction = (action) => {
    onClose()
    action(user)
  }

  if (!user) return null

  const attemptsCount = (assessmentsData[user.email] ?? []).length

  return createPortal(
    <div
      ref={menuRef}
      className="fixed z-[60] flex w-64 flex-col rounded-xl border border-[#e6eeff] bg-white py-2 text-left shadow-xl"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="mb-1 border-b border-[#eff4ff] px-4 py-1">
        <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#43474e] uppercase">
          User Actions
        </span>
      </div>
      <button
        type="button"
        className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm leading-5 text-[#121c2a] transition-colors hover:bg-[#eff4ff]"
        onClick={() => runAction(onDetails)}
      >
        <span className="material-symbols-outlined text-[18px] text-[#505f7b]">
          account_circle
        </span>
        <span>Account Details</span>
      </button>
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm leading-5 font-semibold text-[#022448] transition-colors hover:bg-[#eff4ff]"
        onClick={() => runAction(onHistory)}
      >
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-[#022448]">
            history_edu
          </span>
          <span>Assessment History</span>
        </span>
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] leading-[14px] font-semibold ${
            attemptsCount
              ? 'bg-[#022448] text-white'
              : 'bg-[#e6eeff] text-[#74777f]'
          }`}
        >
          {attemptsCount}
        </span>
      </button>
      <div className="my-1.5 border-t border-[#eff4ff]" />
      <button
        type="button"
        className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm leading-5 transition-colors ${
          user.status === 'Active'
            ? 'text-[#ba1a1a] hover:bg-[#ffdad6]/30'
            : 'text-[#2F8F5B] hover:bg-[#EBF6F0]'
        }`}
        onClick={() => runAction(onToggleStatus)}
      >
        <span className="material-symbols-outlined text-[18px]">
          {user.status === 'Active' ? 'block' : 'check_circle'}
        </span>
        <span className="font-medium">
          {user.status === 'Active' ? 'Deactivate Account' : 'Activate Account'}
        </span>
      </button>
    </div>,
    document.body,
  )
}

export default UserActionMenu
