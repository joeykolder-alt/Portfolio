// Navbar Component - شريط التنقل العلوي
function Navbar() {
    return (
        <nav className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 text-white p-4 sticky top-0 z-50 shadow-lg backdrop-blur-sm">
            <div className="container mx-auto flex justify-between items-center">
                {/* الشعار / الاسم */}
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Mohammed Ahmed
                </h1>

                {/* قائمة التنقل */}
                <ul className="flex gap-6">
                    <li>
                        <a href="#hero" className="hover:text-purple-400 transition-colors duration-300 relative group">
                            Home
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#about" className="hover:text-purple-400 transition-colors duration-300 relative group">
                            About
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#skills" className="hover:text-purple-400 transition-colors duration-300 relative group">
                            Skills
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#projects" className="hover:text-purple-400 transition-colors duration-300 relative group">
                            Projects
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                    </li>
                    <li>
                        <a href="#contact" className="hover:text-purple-400 transition-colors duration-300 relative group">
                            Contact
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
