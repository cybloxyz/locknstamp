// Navbar.jsx
import React from "react";
import "./navbar.css";
import { motion, easeOut } from "framer-motion";

const Navbar = () => {
  
  return (
    <nav >
      <motion.nav 
         className="navbar"
         initial={{y:-200, opacity: 0}}
         animate={{y: 0, opacity: 1}}
         exit={{y: 200, opacity: 0}}
         transition={{duration: 0.5, ease: easeOut}} >
       <div 
          className="nav-logo cursor-pointer select-none">
          Lock n Stamp
          </div>
      <ul className="nav-links">
        <li><a href="#Home">Diaries</a></li>
        <li><a href="#Me">Moods</a></li>
        <li><a href="#Project">Maps</a></li>
        <li><a href="#Contact">Hopes</a></li>
      </ul>
      </motion.nav>
    </nav>
  );
};

export default Navbar;

