import React from 'react'
import { useAuth } from '../Hooks/hook'
import { Navigate, Outlet } from 'react-router';

function ProtectedRoute() {
    const {user, IsLoading} = useAuth();
    if (IsLoading) {
    return (
        <div className='h-screen flex flex-col items-center justify-center bg-[#F8FAFC]'>
            <div className='w-12 h-12 border-4 border-[#E2E8F0] border-t-[#0E766E] rounded-full animate-spin'></div>

            <h2 className='mt-6 text-xl font-semibold text-[#1E293B]'>
                Welcome to Sweety
            </h2>

            <p className='mt-2 text-sm text-[#64748B]'>
                Checking your account securely...
            </p>
        </div>
    )
}
    if(!user) {
        return <Navigate to="/login" replace/>
    }
    return <Outlet/>
}

export default ProtectedRoute
