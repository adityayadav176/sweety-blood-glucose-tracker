
import React from 'react'
import {
  Droplet,
  LayoutDashboard,
  SquarePlus,
  ClipboardList,
  ChartNoAxesColumn,
  UserRound,
  Settings,
  LogOut
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'

function Sidebar({isCollapsed, isMobileOpen, onClose}) {
  const location = useLocation();
  const navigate = useNavigate();
  const menuItems = [
    {path: '/', name: 'Dashboard', icon: LayoutDashboard },
    {path: '/add-reading', name: 'Add Reading', icon: SquarePlus },
    {path: '/history', name: 'Reading History', icon: ClipboardList },
    {path: '/reports', name: 'Reports', icon: ChartNoAxesColumn }
  ]

  const accountItems = [
    {path: '/profile', name: 'Profile', icon: UserRound },
    {path: '/settings', name: 'Settings', icon: Settings }
  ]

  return (
    <>
      {isMobileOpen && (
        <div onClick={onClose} className='fixed inset-0 bg-black/40 z-40 md:hidden'/>
      )}

      <aside className={`fixed md:static inset-y-0 left-0 z-50 h-screen bg-[#1E293B] text-white flex flex-col shrink-0 transition-all duration-300 ease-in-out 
        ${isCollapsed ? "md:w-[60px]" : "md:w-60"} w-60
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>

        <div className={`h-[62px] flex items-center border-b border-[#334155] shrink-0
            ${isCollapsed ? 'md:justify-center px-2' : 'gap-3 px-4'}`}>
          <div className='h-9 w-9 shrink-0 bg-[#0E9488] rounded-lg flex items-center justify-center'>
            <Droplet size={25} fill='white' className='text-white'/>
          </div>

          <div className={`${isCollapsed ? "md:hidden" : ''}`}>
            <h2 className='text-base font-semibold text-white'>Sweety</h2>
            <p className='text-xs text-[#94A3B8]'>Blood Glucose Tracker</p>
          </div>
        </div>

        <div className='flex-1 px-2 py-5 overflow-y-auto'>

          <p className={`text-xs font-semibold text-[#94A3B8] px-3 mb-3 ${isCollapsed ? 'md:hidden' : ''}`}>
            TRACKING
          </p>

          <div className='flex flex-col gap-1'>

            {menuItems.map((item, index) => {
              const Icon = item.icon

              return (
                <button onClick={() => {navigate(item.path); onClose()}} key={index} title={isCollapsed ? item.name : ''} className={`flex items-center rounded-md text-sm transition-colors ${isCollapsed ? 'md:justify-center md:px-0' : 'gap-3 px-3'} px-3 py-2.5 ${location.pathname === item.path ? 'bg-[#334155] text-white font-semibold' : 'text-[#CBD5E1] hover:bg-[#334155] hover:text-white'}`}>
                  <Icon size={19} className='shrink-0'/>
                  <span className={isCollapsed ? 'md:hidden' : ''}>{item.name}</span>
                </button>
              )
            })}

          </div>

          <p className={`text-xs font-semibold text-[#94A3B8] px-3 mt-9 mb-3 ${isCollapsed ? 'md:hidden' : ''}`}>
            ACCOUNT
          </p>

          <div className='flex flex-col gap-1'>

            {accountItems.map((item, index) => {
              const Icon = item.icon

              return (
                <button onClick={() => {navigate(item.path); onClose()}} key={index} title={isCollapsed ? item.name : ''} className={`flex items-center rounded-md text-sm transition-colors ${isCollapsed ? 'md:justify-center md:px-0' : 'gap-3 px-3'} px-3 py-2.5 ${location.pathname === item.path ? 'bg-[#334155] text-white font-semibold' : 'text-[#CBD5E1] hover:bg-[#334155] hover:text-white'}`}>
                  <Icon size={19} className='shrink-0'/>
                  <span className={isCollapsed ? 'md:hidden' : ''}>{item.name}</span>
                </button>
              )
            })}

          </div>
        </div>

        <div className='border-t border-[#334155] p-2 shrink-0'>
          <button onClick={onClose} title={isCollapsed ? 'Log out' : ''} className={`w-full flex items-center rounded-md text-[#CBD5E1]  hover:bg-[#334155] hover:text-white text-sm transition-colors ${isCollapsed ? 'md:justify-center md:px-0' : 'gap-3 px-3'} px-3 py-2.5`}>
            <LogOut size={19} className='shrink-0'/>
            <span className={isCollapsed ? 'md:hidden' : ''}>Log out</span>
          </button>
        </div>

      </aside>
    </>
  )
}

export default Sidebar
