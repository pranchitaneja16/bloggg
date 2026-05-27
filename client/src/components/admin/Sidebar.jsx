import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'

const Sidebar = () => {
  const { setToken } = useAppContext()
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    navigate('/admin/login')
  }

  return (
    <div className='flex flex-col border-r border-gray-200 min-h-full pt-6'>
      
      <NavLink
        end
        to='/admin'
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && 'bg-primary/10 border-r-4 border-primary'
          }`
        }
      >
        <img src={assets.home_icon} alt="" className='min-w-4 w-5' />
        <p className='hidden md:inline-block'>Dashboard</p>
      </NavLink>

      <NavLink
        to='/admin/addBlog'
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && 'bg-primary/10 border-r-4 border-primary'
          }`
        }
      >
        <img src={assets.add_icon} alt="" className='min-w-4 w-5' />
        <p className='hidden md:inline-block'>Add blogs</p>
      </NavLink>

      <NavLink
        to='/admin/listBlog'
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && 'bg-primary/10 border-r-4 border-primary'
          }`
        }
      >
        <img src={assets.list_icon} alt="" className='min-w-4 w-5' />
        <p className='hidden md:inline-block'>Blog lists</p>
      </NavLink>

      <NavLink
        to='/admin/comments'
        className={({ isActive }) =>
          `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-64 cursor-pointer ${
            isActive && 'bg-primary/10 border-r-4 border-primary'
          }`
        }
      >
        <img src={assets.comment_icon} alt="" className='min-w-4 w-5' />
        <p className='hidden md:inline-block'>Comments</p>
      </NavLink>

      {/* 🔴 LOGOUT BUTTON */}
      <button
        onClick={logout}
        className='mt-auto mb-6 mx-6 text-red-500 font-medium text-left'
      >
        Logout
      </button>
    </div>
  )
}

export default Sidebar
