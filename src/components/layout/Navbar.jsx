import { useState, useEffect, useRef } from "react";

import Logo from "../common/Logo";
import ThemeToggle from "../ui/ThemeToggle";
import ResumeButton from "../ui/ResumeButton";
import HamburgerButton from "../ui/HamburgerButton";

import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

import useActiveSection from "../../hooks/useActiveSection";
import useScrolled from "../../hooks/useScrolled";

import useScrollLock from "../../hooks/useScrollLock";
import { AnimatePresence } from "motion/react";

function Navbar({ theme, toggleTheme }) {
  const activeSection = useActiveSection();
  const isScrolled = useScrolled(20);

  // Mobile Menu State
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock background scroll when menu is open
  useScrollLock(isMenuOpen);
  // DOM References
  const navbarRef = useRef(null);
  const hamburgerRef = useRef(null);

  // Toggle Menu
  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Close Menu
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Handle outside click and Escape key
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleOutsideClick(event) {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }

    function handleEscapeKey(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    }

    document.addEventListener("focusin", handleOutsideClick);
    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("focusin", handleOutsideClick);
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [isMenuOpen]);
  // Close mobile menu on desktop screen
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 80rem)");

    function handleScreenChange(event) {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener("change", handleScreenChange);
    };
  }, []);
  return (
    <header
      ref={navbarRef}
      className={`
    sticky
    top-0
    z-50
    w-full
    border-b
    transition-all
    duration-300
    ease-in-out
    ${
      isScrolled || isMenuOpen
        ? "border-default bg-background/80 backdrop-blur-xl shadow-lg shadow-black/5"
        : "border-transparent bg-transparent"
    }
  `}
    >
      <nav
        aria-label="Main Navigation"
        className="
          container-custom
          flex
          h-20
          items-center
          justify-between
          gap-4
        "
      >
        {/* Left - Logo */}
        <Logo onClick={closeMenu} />

        {/* Center - Desktop Links */}
        <NavLinks activeSection={activeSection} />

        {/* Right - Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

          <div className="hidden sm:block">
            <ResumeButton />
          </div>

          <HamburgerButton
            isOpen={isMenuOpen}
            onToggle={toggleMenu}
            buttonRef={hamburgerRef}
          />
        </div>

        {/* Animated Mobile Navigation Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <MobileMenu
              key="mobile-menu"
              activeSection={activeSection}
              onClose={closeMenu}
            />
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

export default Navbar;
