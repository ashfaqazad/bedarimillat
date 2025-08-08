import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const links = [
    { path: "/", label: "Home" },
    { path: "/books-urdu", label: "Our Books (Urdu)" },
    { path: "/books-sindhi", label: "Our Books (Sindhi)" },
    { path: "/bedari-urdu", label: "Bedari (Urdu)" },
    { path: "/bedari-sindhi", label: "Bedari (Sindhi)" },
    { path: "/other-books", label: "Other Books" },
    { path: "/about", label: "About Us" },
  ];

  return (
    <nav className="text-sm px-4 mb-6 mt-4">
      <div className="flex justify-between items-center md:hidden py-3">
        <span className="font-bold">Menu</span>
        <button onClick={toggleMenu}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <ul className={`md:flex md:justify-center md:space-x-6 ${menuOpen ? "block" : "hidden"} md:block`}>
        {links.map((link, idx) => (
          <li key={idx} className="py-1 md:py-0">
            <Link
              to={link.path}
              className="text-gray-700 hover:text-blue-500 block text-center md:inline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
