import { useState } from 'react';

function Sidebar() {
  // Use a boolean instead of hardcoded strings
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <i
        className="menu-icon fa-solid fa-bars"
        onClick={() => setIsOpen(true)}
      ></i>

      {/* Conditionally append your active class rule */}
      <div className={`sidebar ${isOpen ? 'open-sidebar' : 'close-sidebar'}`}>
        <i
          className="close-icon fa-solid fa-xmark"
          onClick={() => setIsOpen(false)}
        ></i>

        <ul className="sidebar-links">
          <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#projects" onClick={() => setIsOpen(false)}>Projects</a></li>
          <li><a href="#skills" onClick={() => setIsOpen(false)}>Skills</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;