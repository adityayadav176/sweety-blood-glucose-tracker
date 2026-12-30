
import { Bell, ChevronDown, ChevronRight, PanelLeft, Search } from 'lucide-react'
import React from 'react'
import { useTitle } from '../../Hooks/hook'

function Navbar({onToggle}) {
  const {title} = useTitle();
  return (
    <nav className='bg-[#FFFFFF] text-black px-3 py-2 min-h-[50px] border-b border-[#E2E8F0]'>
      <div className='flex justify-between items-center'>

        <div className='flex gap-2 items-center'>
 <button onClick={onToggle} className='relative h-8 w-8 flex items-center justify-center hover:bg-green-100 rounded-md group'>
    <PanelLeft size={20} className='text-[#475569] group-hover:text-[#348881]'/>
    <span className='absolute right-0 top-1/2 -translate-y-1/2 h-5 border-r border-[#CBD5E1]'></span>
</button>

          <div className='flex items-center gap-1'>
            <div className='md:flex items-center hidden'>
              <span className='text-[#64748B] text-sm'>Sweety</span>
              <ChevronRight size={16} className='text-[#64748B]'/>
            </div>
            <span className='text-[#1E293B] text-sm font-semibold'>{title}</span>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='relative md:block hidden'>
            <Search className='absolute -translate-y-1/2 text-[#475569] left-3 top-1/2' size={15}/>
            <input
              type="text"
              placeholder='Search readings'
              className='h-8 w-52 pl-9 pr-4 bg-[#F8FAFC] border border-[#CBD5E1] text-[#475569] focus:border-[#0E766E] rounded-md outline-none'
            />
          </div>

          <button className='h-8 w-8 flex items-center justify-center hover:bg-green-100 rounded-md'>
            <Bell size={17} className='text-[#475569]'/>
          </button>

          <button className='flex gap-2 items-center'>
            <span className='bg-[#A58B83] text-[#FFFFFF] rounded-full h-7 w-7 flex items-center justify-center text-sm'>A</span>
            <span className='text-sm font-medium hidden sm:block'>Aditya Yadav</span>
            <ChevronDown className='text-[#475569]' size={16}/>
          </button>

        </div>
      </div>
    </nav>
  )
}

export default Navbar
