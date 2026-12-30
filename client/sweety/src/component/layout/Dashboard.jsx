import React, { useState } from 'react'
import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

function Dashboard() {
    const [isCollapsed, setisCollapsed] = useState(false)
    const [isMobileOpen, setisMobileOpen] = useState(false)

    const toggleSidebar = () => {
        if(window.innerWidth < 768) {
            setisMobileOpen(prev => !prev)
        } else {
            setisCollapsed(prev => !prev)
        }
    }

    return (
        <div className='flex h-screen overflow-hidden bg-[#F8FAFC]'>
            <Sidebar
                isCollapsed={isCollapsed}
                isMobileOpen={isMobileOpen}
                onClose={() => setisMobileOpen(false)}
            />

            <div className='flex flex-col flex-1 min-w-0'>
                <Navbar onToggle={toggleSidebar} />

                <main className='flex-1 overflow-y-auto p-5 md:p-8'>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default Dashboard