import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion"; // 👈 Import motion
// import { motion } from "framer-motion";

const Header = ({ banner }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 👇 Sticky Title + Navbar */}
      <div className="sticky top-0 z-50 bg-white shadow-md">
        {/* Title */}
        <div
          className={`text-center font-bold tracking-wide transition-all duration-300 ease-in-out ${isScrolled ? "text-xl py-2" : "text-3xl py-4"
            }`}
        >
          BEDARI MILLAT
        </div>

        {/* Navbar */}
        <div className="border-t border-b">
          <Navbar />
        </div>
      </div>

      {/* 👇 Banner with entry animation (not sticky) */}
      {banner && (
        <motion.section
          // initial={{ opacity: 0, y: 40 }}
          // animate={{ opacity: 1, y: 0 }}
          // transition={{ duration: 1, ease: "easeOut" }}
          // className="bg-gradient-to-b from-[#f87452] to-[#fc7d54] py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.5,        // Half second delay before animation starts
            duration: 2,       // 2 seconds fade-in (you can make it 2.5 or 3)
            ease: "easeOut"
          }}
          className="bg-gradient-to-b from-[#f87452] to-[#fc7d54] py-6"

        >
          {banner}
        </motion.section>
      )}
    </>
  );
};

export default Header;













// import React, { useEffect, useState } from "react";
// import Navbar from "./Navbar";

// const Header = ({ banner }) => {
//   const [isScrolled, setIsScrolled] = useState(false);

//   // Scroll detect karna
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       {/* 👇 Sticky Title + Navbar */}
//       <div className="sticky top-0 z-50 bg-white shadow-md">
//         {/* Title */}
//         <div
//           className={`text-center font-bold tracking-wide transition-all duration-300 ease-in-out ${
//             isScrolled ? "text-xl py-2" : "text-3xl py-4"
//           }`}
//         >
//           BEDARI MILLAT
//         </div>

//         {/* Navbar */}
//         <div className="border-t border-b">
//           <Navbar />
//         </div>
//       </div>

//       {/* 👇 Ye Banner Sticky nahi hai (Scroll ke sath move karega) */}
//       {banner && (
//         <section className="bg-gradient-to-b from-[#f87452] to-[#fc7d54] py-6">
//           {banner}
//         </section>
//       )}
//     </>
//   );
// };

// export default Header;











// // import React from "react";
// // import Navbar from "./Navbar";

// // const Header = ({ banner }) => {
// //   return (
// //     <header>
// //       {/* Top Title */}
// //       <div className="text-center py-4">
// //         <h1 className="text-3xl font-bold tracking-wide">BEDARI MILLAT</h1>
// //       </div>

// //       {/* Navbar */}
// //       <Navbar />

// //       {/* Dynamic Banner (if provided) */}
// //       {banner && (
// //         <section className="bg-gradient-to-b from-orange-400 to-orange-500 py-8 text-center text-black">
// //           {banner}
// //         </section>
// //       )}
// //     </header>
// //   );
// // };

// // export default Header;







// // import React, { useState } from "react";
// // import { Link } from "react-router-dom";
// // import { Menu, X } from "lucide-react"; // You can use heroicons or lucide-react
// // import logo from "/Images/bismillah.png";

// // const Header = () => {
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   const toggleMenu = () => setMenuOpen(!menuOpen);

// //   const links = [
// //     { path: "/", label: "Home" },
// //     { path: "/books-urdu", label: "Our Books (Urdu)" },
// //     { path: "/books-sindhi", label: "Our Books (Sindhi)" },
// //     { path: "/bedari-urdu", label: "Bedari (Urdu)" },
// //     { path: "/bedari-sindhi", label: "Bedari (Sindhi)" },
// //     { path: "/other-books", label: "Other Books" },
// //     { path: "/about", label: "About Us" },
// //   ];

// //   return (
// //     <header>
// //       {/* Top Title */}
// //       <div className="text-center py-4">
// //         <h1 className="text-3xl font-bold tracking-wide">BEDARI MILLAT</h1>
// //       </div>

// //       {/* Navbar */}
// //       <nav className="border-t border-b text-sm px-4">
// //         <div className="flex justify-between items-center md:hidden py-3">
// //           <span className="font-bold">Menu</span>
// //           <button onClick={toggleMenu}>
// //             {menuOpen ? <X size={24} /> : <Menu size={24} />}
// //           </button>
// //         </div>

// //         <ul className={`md:flex md:justify-center md:space-x-6 ${menuOpen ? "block" : "hidden"} md:block`}>
// //           {links.map((link, idx) => (
// //             <li key={idx} className="py-1 md:py-0">
// //               <Link
// //                 to={link.path}
// //                 className="text-gray-700 hover:text-blue-500 block text-center md:inline"
// //               >
// //                 {link.label}
// //               </Link>
// //             </li>
// //           ))}
// //         </ul>
// //       </nav>

// //       {/* Gradient Banner with Image and Urdu Text */}
// //       <section className="bg-gradient-to-b from-orange-400 to-orange-500 py-8 text-center text-black">
// //         <img src={logo} alt="Bismillah" className="mx-auto w-40" />
// //         <h2 className="text-3xl font-bold mt-4" dir="rtl">اردو کتابیں</h2>
// //       </section>
// //     </header>
// //   );
// // };

// // export default Header;







// // import React from "react";

// // const Header = () => {
// //   return (
// //     <header>
// //       {/* Top Title */}
// //       <div className="text-center py-4">
// //         <h1 className="text-3xl font-bold tracking-wide">BEDARI MILLAT</h1>
// //       </div>

// //       {/* Navbar */}
// //       <nav className="flex justify-center space-x-6 border-t border-b py-3 text-sm">
// //         <a href="#" className="text-gray-700 hover:text-blue-500">Home</a>
// //         <a href="#" className="text-blue-600 font-semibold">Our Books (Urdu)</a>
// //         <a href="#" className="text-gray-700 hover:text-blue-500">Our Books (Sindhi)</a>
// //         <a href="#" className="text-gray-700 hover:text-blue-500">Bedari (Urdu)</a>
// //         <a href="#" className="text-gray-700 hover:text-blue-500">Bedari (Sindhi)</a>
// //         <a href="#" className="text-gray-700 hover:text-blue-500">Other Books</a>
// //         <a href="#" className="text-gray-700 hover:text-blue-500">About Us</a>
// //       </nav>

// //       {/* Gradient Banner with Image and Urdu Text */}
// //       <section className="bg-gradient-to-b from-orange-400 to-orange-500 py-8 text-center text-black">
// //         <img src="/Images/bismillah.png" alt="Bismillah" className="mx-auto w-40" />
// //         <h2 className="text-3xl font-bold mt-4">اردو کتابیں</h2>
// //       </section>
// //     </header>
// //   );
// // };

// // export default Header;
