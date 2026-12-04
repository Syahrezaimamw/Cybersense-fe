function PersonalInformation({
  name,
  email,
  onNameChange,
  onEmailChange,
  onSubmit,
}) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col">
        <h2 className="text-base leading-6 font-semibold text-[#121c2a]">
          Personal Information
        </h2>
        <p className="text-xs leading-[18px] text-[#505f7b]">
          Manage your basic account identity.
        </p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-name"
            className="text-xs leading-4 font-semibold text-[#121c2a]"
          >
            Full Name <span className="text-[#ba1a1a]">*</span>
          </label>
          <input
            id="admin-name"
            name="adminName"
            type="text"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Enter full name"
            required
            className="h-[42px] rounded-lg border border-[#c4c6cf] bg-white px-3.5 text-sm leading-[22px] text-[#121c2a] transition-colors focus:border-[#022448] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="admin-email"
            className="text-xs leading-4 font-semibold text-[#121c2a]"
          >
            Email Address <span className="text-[#ba1a1a]">*</span>
          </label>
          <input
            id="admin-email"
            name="adminEmail"
            type="email"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            readOnly
            placeholder="Enter email address"
            required
            className="h-[42px] rounded-lg border border-[#c4c6cf] bg-white px-3.5 text-sm leading-[22px] text-[#121c2a] transition-colors focus:border-[#022448] focus:outline-none"
          />
        </div>

        <div className="pt-1">
          <button
            type="submit"
            className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#022448] px-6 text-sm leading-5 font-medium text-white shadow-sm transition-colors hover:bg-[#1e3a5f] active:translate-y-px"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </section>
  )
}

export default PersonalInformation
