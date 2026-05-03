import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import {FaBarsStaggered, FaXmark} from "react-icons/fa6";
import { useAuth } from '../context/AuthProvider';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const handleMenuToggler = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const navItems = [
        {path: "/", title: "Start a Search"},
        {path: "/my-job", title: "My Jobs"},
        {path: "/salary", title: "Salary Estimate"},
        {path: "/post-job", title: "Post a Job"},
    ]
  return (
    <header className='max-w-screen container mx-auto xl:px-24 px-4'>
        <nav className="flex justify-between items-center py-6">
            <a href="/" className="flex items-center gap-2 text-2xl text-black">
                <svg className="" 
                width="29" 
                height="30" 
                viewBox="0 0 29 30"
                xmlns="http://www.w3.org/2000/svg"
                fill = "none"
                >
                    <circle
                    cx= "12.0143"
                    cy = "12.5143"
                    r = "12.0143"
                    fill = "#3575E2"
                    fillOpacity = "0.4"
                    />
                    <circle cx = "16.9857" cy = "17.4857" r="12.0143" fill = "#3575E2" />
                </svg>
                <span className="">JobJunction</span>
            </a>

            {/* {NAV ITEMS FOR LARGE DEVICES} */}
            <ul className="hidden md:flex gap-12">
                {
                    navItems.map(({path, title}) => (
                        <li key={path} className="text-base text-primary">
                            <NavLink
                            to={path}
                    className={({ isActive}) => isActive ? "active": "" }
                  >
                    {title}
                            </NavLink>
                        </li>
                    ))
                }
            </ul>

            {/* SIGNUP AND LOGIN BUTTON */}
            <div className="text-base text-primary font-medium space-x-5 hidden lg:block">
                {user ? (
                    <>
                        <span className="text-sm font-semibold">Welcome, {user.displayName || user.email}</span>
                        <button onClick={logout} className='py-2 px-5 border rounded bg-red-500 text-white hover:bg-red-600 transition-all'>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className='py-2 px-5 border rounded'>Login</Link>
                        <Link to="/signup" className='py-2 px-5 border rounded bg-blue text-white'>Sign up</Link>
                    </>
                )}
            </div>

            {/* MOBILE MENU */}
            <div className="md:hidden block">
                <button onClick={handleMenuToggler}>
                    {
                        isMenuOpen ? <FaXmark className='w-5 h-5 text-primary'/> : <FaBarsStaggered className='w-5 h-5 text-primary'/>
                    }
                </button>
            </div>
        </nav>

        {/* NAV ITEMS FOR MOBILE */}
        <div className={`px-4 bg-black py-5 rounded-sm ${isMenuOpen ? "" : "hidden"}`}>
            <ul className="space-y-2">
                {navItems.map(({path, title}) => (
                    <li key={path} className="text-base text-white py-1">
                        <NavLink
                            to={path}
                            onClick={() => setIsMenuOpen(false)}
                            className={({ isActive}) => isActive ? "text-blue": "" }
                        >
                            {title}
                        </NavLink>
                    </li>
                ))}

                {user ? (
                    <>
                        <li className="text-white py-1 border-t border-gray-700 pt-2 font-semibold">
                            Welcome, {user.displayName || user.email}
                        </li>
                        <li className="text-white py-1">
                            <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-red-500 font-bold">
                                Logout
                            </button>
                        </li>
                    </>
                ) : (
                    <>
                        <li className="text-white py-1 border-t border-gray-700 pt-2">
                            <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        </li>
                        <li className="text-white py-1">
                            <Link to="/signup" onClick={() => setIsMenuOpen(false)}>Sign up</Link>
                        </li>
                    </>
                )}
            </ul>
        </div>
    </header>
  )
}

export default Navbar;
