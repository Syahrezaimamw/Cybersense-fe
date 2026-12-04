function RecommendationToast({ visible, message }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed right-6 bottom-6 z-[80] flex items-center gap-3 rounded-xl bg-[#0d1f38] px-4 py-3 text-white shadow-xl transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
    >
      <span className="material-symbols-outlined text-[20px] text-emerald-400">
        check_circle
      </span>
      <span className="text-xs font-medium">{message}</span>
    </div>
  )
}

export default RecommendationToast
