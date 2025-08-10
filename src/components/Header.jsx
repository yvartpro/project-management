import { Menu } from "lucide-react";
import { useState } from "react";
import { logout } from "../auth"
import { useNavigate } from "react-router-dom"



export const Header =  ()=> {
    const [menuOpen,setMenuOpen] = useState(false);
    const navigate = useNavigate()
    
    
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    }

    return (
        <div className="fixed top-0 left-0 w-full bg-white shadow flex items-center
         justify-between px-4 h-20 z-50">
            <div className="">
              <img src="https://vovota.bi/static/vovota_icons/vovota.png" className="h-12 object-contain" alt="Vovota"/>
            </div>
            <nav className="hidden md:flex gap-8">
               <a href="https://vovota.bi/about/" className="hover:text-blue-500">About</a>
               <a href="https://vovota.bi/contact" className="hover:text-blue-500">Contact</a>
               <a href="#" onClick={ () => {logout(); navigate("/auth", { replace: true })} } className="hover:text-blue-500">Logout</a> 
            </nav>
            <button onClick={toggleMenu} className="text-3xl md:hidden focus:outline-none"
                aria-label="Menu" >
                    <Menu />
            </button>
    
            {/* menu slide-in */}
            <nav className={`fixed top-0 right-0 h-full w-2/3 bg-white shadow-lg transform
                ${menuOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-300
                 ease-in-out z-40`}
                 >
                    {/* fermer le menu */}
                    <button onClick={toggleMenu} className="text-3xl absolute top-4 right-4"
                      aria-label="fermer le menu"
                      >
                        &times;
                      </button>

                      <nav className="flex flex-col mt-4 px-6 space-y-6 text-lg">
                        <p className="text-xl font-semibold pb-4 border-b border-black-50">Quick links</p>
                        <a href="https://vovota.bi/about/" className="hover:text-blue-500">About</a>
                        <a href="https://vovota.bi/contact" className="hover:text-blue-500">Contact</a>    
                        <a href="#" onClick={ () => logout() } className="hover:text-blue-500">Logout</a>                           
                      </nav>
                 </nav>

                 {/* overlay sombre derriere le menu */}
                 {menuOpen && (
                    <div onClick={toggleMenu}
                      className="fixed inset-0 bg-black bg-opacity-50 z-30"
                      ></div>
                 )}
        </div>
    )
}
