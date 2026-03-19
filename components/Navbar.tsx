export default function Navbar() {
    return (
      <nav className="absolute top-0 left-0 w-full z-20">
        <div className="flex items-center justify-between px-8 py-4 text-white">
          {/* Logo */}
          <div className="text-2xl font-bold">MyBrand</div>
  
          {/* Links */}
          <div className="flex space-x-8">
            <a href="#" className="hover:text-blue-400 transition">
              Product
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Features
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Marketplace
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Company
            </a>
          </div>
  
          {/* Log in */}
          <div>
            <a
              href="#"
              className="hover:text-blue-400 transition font-semibold flex items-center"
            >
              Log in →
            </a>
          </div>
        </div>
      </nav>
    );
  }
  