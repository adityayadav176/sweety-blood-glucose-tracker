import React from 'react'

function Settings() {
  return (
    <div className="space-y-5 font-sans text-[#0f172a] antialiased">
  <div>
    <h1 className="text-[24px] font-semibold leading-8 tracking-[-0.02em] text-[#0f172a]">
      Settings
    </h1>
    <p className="mt-0.5 text-[13px] leading-5 text-slate-500">
      Manage your account, password and session.
    </p>
  </div>

  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
    <div className="border-b border-slate-200 px-5 py-3">
      <h2 className="text-[13px] font-semibold text-[#0f172a]">Account</h2>
    </div>

    <div className="divide-y divide-slate-200/80">
      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#0f172a]">Account details</p>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Signed in as ay6598aditya@gmail.com. Change your name, email or sign-in methods.
          </p>
        </div>
        <button
          type="button"
          className="w-fit shrink-0 rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Manage account
        </button>
      </div>

      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[13px] font-medium text-[#0f172a]">Password</p>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Set or change your password on your secure account page.
          </p>
        </div>
        <button
          type="button"
          className="w-fit shrink-0 rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Update password
        </button>
      </div>
    </div>
  </div>

  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
    <div className="border-b border-slate-200 px-5 py-3">
      <h2 className="text-[13px] font-semibold text-[#0f172a]">Glucose ranges</h2>
      <p className="mt-0.5 text-[12px] text-slate-500">
        How readings are labelled across the app
      </p>
    </div>

    <div className="divide-y divide-slate-200/80 text-[13px]">
      <div className="flex items-center justify-between px-5 py-3">
        <span className="inline-flex items-center gap-1.5 rounded bg-[#fee2e2] px-2 py-0.5 text-[12px] font-medium text-[#b91c1c]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
          Low
        </span>
        <span className="font-mono text-[12px] text-slate-600 tabular-nums">
          Below 70 mg/dL
        </span>
      </div>

      <div className="flex items-center justify-between px-5 py-3">
        <span className="inline-flex items-center gap-1.5 rounded bg-[#dcfce7] px-2 py-0.5 text-[12px] font-medium text-[#15803d]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
          Normal
        </span>
        <span className="font-mono text-[12px] text-slate-600 tabular-nums">
          70-180 mg/dL
        </span>
      </div>

      <div className="flex items-center justify-between px-5 py-3">
        <span className="inline-flex items-center gap-1.5 rounded bg-[#fef3c7] px-2 py-0.5 text-[12px] font-medium text-[#a16207]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ca8a04]" />
          High
        </span>
        <span className="font-mono text-[12px] text-slate-600 tabular-nums">
          Above 180 mg/dL
        </span>
      </div>
    </div>
  </div>

  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
    <div className="border-b border-slate-200 px-5 py-3">
      <h2 className="text-[13px] font-semibold text-[#0f172a]">Session</h2>
    </div>

    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[13px] font-medium text-[#0f172a]">Log out</p>
        <p className="mt-0.5 text-[12px] text-slate-500">
          End your current session on this device.
        </p>
      </div>
      <button
        type="button"
        className="w-fit shrink-0 rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
      >
        Log out
      </button>
    </div>
  </div>
</div>
  )
}

export default Settings
