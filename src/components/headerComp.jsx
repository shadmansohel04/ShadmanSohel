import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiFileText, FiMenu, FiX } from "react-icons/fi";
import "../styles/header.css";

export default function HeaderComp() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    // Close mobile menu on Escape key press
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && isMenuOpen) {
                setIsMenuOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isMenuOpen]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <div className="headerWrapper">
            <header className={`headerNav ${isScrolled ? "scrolled" : ""}`}>
                <nav className="desktopNav">
                    <ul className="navList">
                        <li>
                            <NavLink 
                                to="/" 
                                className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
                                end
                            >
                                HOME
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/projects" 
                                className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
                            >
                                PROJECTS
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/resume" 
                                className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
                            >
                                RESUME
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/contact" 
                                className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
                            >
                                CONTACT
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                <div className="headerRight">
                    <a
                        href="https://www.linkedin.com/in/shadman-sohel/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="connectCta"
                    >
                        <span>CONNECT</span>
                        <FiArrowUpRight className="ctaIcon" />
                    </a>

                    <button 
                        className={`hamburgerBtn ${isMenuOpen ? "open" : ""}`}
                        onClick={toggleMenu}
                        aria-label="Open Navigation Menu"
                    >
                        <FiMenu size={24} />
                    </button>
                </div>
            </header>

            {/* Mobile Navigation Overlay */}
            <div 
                className={`mobileNavOverlay ${isMenuOpen ? "isOpen" : ""}`}
                onClick={(e) => {
                    if (e.target === e.currentTarget) closeMenu();
                }}
            >
                <button 
                    className="mobileNavCloseBtn" 
                    onClick={closeMenu}
                    aria-label="Close Navigation Menu"
                >
                    <FiX size={26} />
                </button>

                <div className="mobileNavContent">
                    <ul className="mobileNavList">
                        <li style={{ transitionDelay: "0.05s" }}>
                            <NavLink to="/" onClick={closeMenu} className={({ isActive }) => (isActive ? "active" : "")} end>
                                <span className="navNum">01</span>
                                <span className="navText">HOME</span>
                            </NavLink>
                        </li>
                        <li style={{ transitionDelay: "0.1s" }}>
                            <NavLink to="/projects" onClick={closeMenu} className={({ isActive }) => (isActive ? "active" : "")}>
                                <span className="navNum">02</span>
                                <span className="navText">PROJECTS</span>
                            </NavLink>
                        </li>
                        <li style={{ transitionDelay: "0.15s" }}>
                            <NavLink to="/resume" onClick={closeMenu} className={({ isActive }) => (isActive ? "active" : "")}>
                                <span className="navNum">03</span>
                                <span className="navText">RESUME</span>
                            </NavLink>
                        </li>
                        <li style={{ transitionDelay: "0.2s" }}>
                            <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => (isActive ? "active" : "")}>
                                <span className="navNum">04</span>
                                <span className="navText">CONTACT</span>
                            </NavLink>
                        </li>
                    </ul>

                    <div className="mobileNavFooter">
                        <a href="./RESUME.pdf" target="_blank" rel="noopener noreferrer" className="mobileResumeBtn">
                            <FiFileText /> View Resume PDF
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
