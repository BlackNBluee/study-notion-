import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/Logo/Logo-Full-Light.png'
import { NavbarLinks } from '../../data/navbar-links'
import { useLocation } from 'react-router-dom'
import { BsChevronDown } from 'react-icons/bs'

const Navbar = () => {
  const location = useLocation();

  const matchRoute = (route) => {
    return location.pathname === route;
  }

  return (
    <div className='flex h-14 items-center justify-center border-b-[1px] border-b-richblack-700 transition-all duration-200'>
      <div className='flex w-11/12 max-w-maxContent items-center justify-between'>
        <Link to={'/'}>
          <img src={logo} alt='StudyNotion Logo' width={160} height={42}/>
        </Link>

        {/* Nav links */}
        <nav>
          <ul className='gap-x-6 text-richblack-25 hidden md:flex'>
            {NavbarLinks.map((ele, i) => {
              return (
                <li key={i}>
                  {ele.title === "Catalog" ? (
                    <div className='flex items-center gap-2 group hover:cursor-pointer relative'>
                      <p className='hover:text-yellow-25'>Catalog</p>
                      <BsChevronDown className='mt-1'/>
                      <div className='invisible absolute left-[50%] top-[50%] z-[1000] flex w-[200px] translate-x-[-50%] translate-y-[3em] flex-col rounded-lg bg-richblack-5 p-4 text-richblack-900 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-[1.65em] group-hover:opacity-100 lg:w-[300px]'>
                        <div className='absolute left-[50%] top-0 -z-10 h-6 w-6 translate-x-[80%] translate-y-[-30%] rotate-45 select-none rounded bg-richblack-5'></div>
                        <Link to="/catalog/web-development">
                          <p className='rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50'>Web Development</p>
                        </Link>
                        <Link to="/catalog/data-science">
                          <p className='rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50'>Data Science</p>
                        </Link>
                        <Link to="/catalog/android">
                          <p className='rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50'>Android</p>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <Link to={ele?.path}>
                      <p className={`${matchRoute(ele?.path) ? "text-yellow-25" : "text-richblack-25"}`}>
                        {ele.title}
                      </p>
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Login Signup Buttons */}
        <div className='flex gap-x-4 items-center'>
          <Link to='/login'>
            <button className='rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100'>
              Log in
            </button>
          </Link>
          <Link to='/signup'>
            <button className='rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100'>
              Sign Up
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar