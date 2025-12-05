import { useState , useRef, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [openSignIn, setOpenSignIn] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);

  // added REFS TO DETECT CLICKS OUTSIDE
  const signinRef = useRef<HTMLDivElement | null>(null); 
  const logInRef = useRef<HTMLDivElement | null>(null); 

  //ADDED CLICK OUTSIDE LISTENER
  useEffect(()=>{
    function handleClickOutside(e: MouseEvent){
        const target = e.target as Node | null;
        // if click outside both dropdown areas >> close 
        if(
          signinRef.current &&
          (!target || !signinRef.current.contains(target)) &&
          logInRef.current &&
          (!target || !logInRef.current.contains(target))
        ){
                setOpenSignIn(false)
                setOpenLogin(false)
            }
    }
    document.addEventListener("mousedown", handleClickOutside); 
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold tracking-wide text-pink-700" aria-label="company-Logo">
          CLOTHES<span className="text-gray-800">AI</span>
        </Link>

        {/* NAVBAR */}
        <nav className="hidden md:flex items-center gap-8 text-lg font-medium">
          <Link to="/" className="hover:text-pink-600 transition">Home</Link>
          <Link to="/philosophy" className="hover:text-pink-600 transition">Philosophy</Link>
          <Link to="/clothes" className="hover:text-pink-600 transition">Clothes</Link>

        </nav>

        {/* AUTH BUTTONS */}
        <div className="flex items-center gap-6 relative">

          {/* SIGN IN BUTTON */}
          <div className="relative" ref={signinRef}>
            <button
              onClick={() => {
                setOpenSignIn(!openSignIn)
                setOpenLogin(false)
            
            }}
              className="px-4 py-2 bg-pink-700 text-white rounded-md hover:bg-pink-800 transition"
            >
              Sign In
            </button>

            {/* DROPDOWN SIGN IN */}
            {openSignIn && (
              <div
                className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-md p-2 border border-gray-200"
              >
                <Link
                  to="/signup-user"
                  className="block px-4 py-2 hover:bg-pink-100 rounded cursor-pointer"
                >
                  Sign Up User
                </Link>
                <Link
                  to="/signin-business"
                  className="block px-4 py-2 hover:bg-pink-100 rounded"
                >
                  Sign In Business
                </Link>
              </div>
            )}
          </div>

          {/* LOGIN BUTTON */}
          <div className="relative" ref={logInRef}>
          
            <button
              onClick={() => {
                setOpenLogin(!openLogin)
                setOpenSignIn(false)
              }}
              className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-black transition"
            >
              Login
            </button>
        
            {/* DROPDOWN LOGIN */}
            {openLogin && (
              <div
                className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-md p-2 border border-gray-200"
              >
                <Link
                  to="/login-user"
                  className="block px-4 py-2 hover:bg-pink-100 rounded"
                >
                  Login User
                </Link>
                <Link
                  to="/login-business"
                  className="block px-4 py-2 hover:bg-pink-100 rounded"
                >
                  Login Business
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
