import { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [active, setActive] = useState("home");

  const links = [
    "home",
    "about",
    "skills",
    "projects",
    "contact",
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold text-purple-500">
          Sreehitha.dev
        </h1>

        <ul className="hidden md:flex gap-8">
          {links.map((link) => (
            <li
              key={link}
              onClick={() => setActive(link)}
              className={`capitalize cursor-pointer transition
              ${
                active === link
                  ? "text-purple-500"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <a href={`#${link}`}>{link}</a>
            </li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;