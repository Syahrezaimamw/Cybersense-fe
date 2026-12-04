import { useEffect, useRef } from 'react'

function ProfileToast({ title, message, visible, onDismiss }) {
  const timerRef = useRef(null)

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)

    if (visible) {
      timerRef.current = setTimeout(() => {
        onDismiss()
        timerRef.current = null
      }, 4000)
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
  }, [visible, title, message, onDismiss])

  return (
    <div
      aria-live="polite"
      className={`fixed top-20 right-8 z-50 transform transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="flex items-center gap-2 rounded-lg border border-[#c4c6cf]/30 bg-white px-4 py-2 text-[#121c2a] shadow-xl">
        <span className="material-symbols-outlined text-[20px] text-[#022448]">
          check_circle
        </span>
        <div className="flex flex-col">
          <span className="text-xs leading-4 font-semibold text-[#022448]">
            {title}
          </span>
          <span className="text-xs leading-[18px] text-[#505f7b]">
            {message}
          </span>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-2 text-[#505f7b] hover:text-[#121c2a]"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
    </div>
  )
}

export default ProfileToast
