import { useState } from "react";
import "./Header.css";
import wichologo from "../../../public/WICHODEV.svg";

function Header() {
  const [activeLink, setActiveLink] = useState("me");

  const scrollToSection = (id) => {
    setActiveLink(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <img src={wichologo} alt="Wicho Dev Logo" className="header__logo" />
      <ul className="header__nav">
        <li
          className={`header__link ${activeLink === "me" ? "active" : ""}`}
          onClick={() => scrollToSection("me")}
        >
          Me
        </li>
        <li
          className={`header__link ${activeLink === "projects" ? "active" : ""}`}
          onClick={() => scrollToSection("projects")}
        >
          Projects
        </li>
        {/*  <li
          className={`header__link ${activeLink === "experience" ? "active" : ""}`}
          onClick={() => scrollToSection("experience")}
        >
          Experience
        </li> */}
        <li
          className={`header__link ${activeLink === "contact" ? "active" : ""}`}
          onClick={() => scrollToSection("contact")}
        >
          Contact
        </li>
      </ul>
    </header>
  );
}

export default Header;
