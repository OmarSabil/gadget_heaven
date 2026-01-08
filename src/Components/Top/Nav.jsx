import { Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const Nav = () => {
    return (
        <div className="flex justify-center">
            <div className="flex justify-between items-center p-5 md:pt-10 px-20 md:px-0 md:max-w-[900px] lg:max-w-[1200px] w-full md:w-9/12 mx-gray-600 md:absolute">
                {/* Nav start */}
                <div>
                    <h3 className="font-bold text-3xl flex gap-1 justify-start items-center"><span>Gadget</span><span>Heaven</span></h3>
                </div>

                {/* Nav center */}
                <div className="hidden lg:block">
                    {/* Visible Menu */}
                    <div className="flex gap-1 justify-center items-center px-1 border-none ">
                        <li className="text-lg list-none border-0 px-5 py-1 rounded-xl hover:bg-gray-300 hover:text-gray-600 hover:border hover:font-bold"><Link to="/">Home</Link></li>
                        <li className="text-lg list-none border-0 px-5 py-1 rounded-xl hover:bg-gray-300 hover:text-gray-600 hover:border hover:font-bold"><Link to="/stats">Stats</Link></li>
                        <li className="text-lg list-none border-0 px-5 py-1 rounded-xl hover:bg-gray-300 hover:text-gray-600 hover:border hover:font-bold"><Link to="/dashboard/cart">Dashboard</Link></li>
                        <li className="text-lg list-none border-0 px-5 py-1 rounded-xl hover:bg-gray-300 hover:text-gray-600 hover:border hover:font-bold"><Link to="/policies">Policies</Link></li>
                    </div>
                </div>

                {/* Nav end */}
                <div className="flex justify-center w-fit items-center">
                    <div className="btn p-3.5 rounded-full md:flex items-center bg-transparent border-none hidden"><ShoppingCart size={20} /></div>
                    <div className="btn p-3.5 rounded-full md:flex items-center bg-transparent border-none hidden"><Heart size={20} /></div>
                    {/* Dropdown Menu */}
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16" />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow right-0">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/stats">Stats</Link></li>
                            <li><Link to="/dashboard">Dashboard</Link></li>
                            <li><Link to="/policies">Policies</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Nav;