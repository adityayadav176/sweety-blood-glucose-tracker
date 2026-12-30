import React, { useEffect } from 'react'
import { useAuth, useReading } from '../Hooks/hook'

function Profile() {
  const {user} = useAuth();
  const {Readings, getReadings} = useReading();
  useEffect(() => {
    getReadings();
  }, []);
  console.log(user);
  return (
    <div className="space-y-5 font-sans text-[#0f172a] antialiased">
  <div>
    <h1 className="text-[24px] font-semibold leading-8 tracking-[-0.02em] text-[#0f172a]">
      Profile
    </h1>
    <p className="mt-0.5 text-[13px] leading-5 text-slate-500">
      Your personal information for this account.
    </p>
  </div>

  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
    <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
      <h2 className="text-[13px] font-semibold text-[#0f172a]">User information</h2>
      <button
        type="button"
        className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
      >
        Edit profile
      </button>
    </div>

    <div className="flex items-center gap-3.5 border-b border-slate-200 px-5 py-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#7c6a63] text-[15px] font-medium text-white">
        {user.name[0].toUpperCase()}
      </div>
      <div>
        <p className="text-[14px] font-semibold text-[#0f172a]">{user.name}</p>
        <p className="text-[12px] text-slate-500">{user.email}</p>
      </div>
    </div>

    <dl className="divide-y divide-slate-200/80 text-[13px]">
      <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
        <dt className="text-slate-500">Full name</dt>
        <dd className="font-medium text-[#0f172a]">{user.name}</dd>
      </div>

      <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
        <dt className="text-slate-500">Email address</dt>
        <dd className="font-medium text-[#0f172a]">{user.email}</dd>
      </div>

      <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
        <dt className="text-slate-500">Member since</dt>
        <dd className="font-medium text-[#0f172a] tabular-nums">{new Date(user.created_at).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
})}</dd>
      </div>

      <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
        <dt className="text-slate-500">Readings recorded</dt>
        <dd className="font-medium text-[#0f172a] tabular-nums">{Readings?.length}</dd>
      </div>
    </dl>

    <div className="border-t border-slate-200/80 bg-[#fafbfb] px-5 py-2.5 text-[12px] text-slate-500">
      Edit profile opens your account page, where you can change your name, picture and email.
    </div>
  </div>
</div>
  )
}

export default Profile
