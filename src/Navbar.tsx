// src/components/layout/Navbar.tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';

const NavbarContainer = styled(motion.nav)`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    backdrop-filter: blur(10px);
    background: rgba(0, 0, 0, 0.7);
    border-bottom: 1px solid rgba(0, 148, 255, 0.1);
    transition: all 0.3s ease;
`;

const NavInner = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    height: 100%;
    padding: 0 40px;
`;

const Logo = styled(motion.div)`
    font-size: 1.3rem;
    font-weight: 800;
    color: #fff;
    display: flex;
    align-items: center;
    letter-spacing: 2px;

    img {
        height: 30px;
        margin-right: 1rem;
    }
`;

const NavLinks = styled(motion.div)`
    display: flex;
    gap: 3rem;
`;

const NavLink = styled(motion.a)`
    color: rgba(255, 255, 255, 0.6);
    text-decoration: none;
    font-weight: 500;
    font-size: 0.9rem;
    letter-spacing: 1px;
    text-transform: uppercase;
    position: relative;
    padding: 30px 0;

    &:after {
        content: '';
        position: absolute;
        bottom: 25px;
        left: 0;
        width: 0;
        height: 2px;
        background: #0094FF;
        transition: width 0.3s ease;
    }

    &:hover, &.active {
        color: #fff;

        &:after {
            width: 100%;
        }
    }
`;

const HireButton = styled(motion.button)`
  background: #0094FF;
  border: none;
  color: #000;
  padding: 0.8rem 2rem;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 1px;
  cursor: pointer;
  text-transform: uppercase;
`;

const MobileMenuButton = styled(motion.button)`
  background: transparent;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  display: none;
  
  @media (max-width: 992px) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 0;
  right: 0;
  width: 300px;
  height: 100vh;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(10px);
  padding: 80px 40px;
  z-index: 99;
  
  display: none;
  
  @media (max-width: 992px) {
    display: block;
  }
`;

const MobileNavLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 40px;
`;

const MobileNavLink = styled.a`
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-weight: 500;
  font-size: 1.2rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  
  &:hover, &.active {
    color: #0094FF;
  }
`;

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Handle active section highlighting based on scroll position
            const sections = document.querySelectorAll('section[id]');
            const scrollY = window.scrollY;

            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 100;
                const sectionId = section.getAttribute('id');

                if (
                    scrollY > sectionTop &&
                    scrollY <= sectionTop + sectionHeight
                ) {
                    setActiveSection(sectionId);
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <NavbarContainer
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                    height: scrolled ? '70px' : '90px',
                    boxShadow: scrolled ? '0 5px 20px rgba(0, 0, 0, 0.5)' : 'none'
                }}
            >
                <NavInner>
                    <Logo>
                        <img
                            src="/assets/images/subbunker-logo.svg"
                            alt="SubBunker"
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/100x30/050520/0094FF?text=SUBBUNKER';
                            }}
                        />
                        <span>SUBBUNKER</span>
                    </Logo>

                    <NavLinks className="desktop-only">
                        <NavLink href="#home" className={activeSection === 'home' ? 'active' : ''}>
                            Home
                        </NavLink>
                        <NavLink href="#services" className={activeSection === 'services' ? 'active' : ''}>
                            Services
                        </NavLink>
                        <NavLink href="#work" className={activeSection === 'work' ? 'active' : ''}>
                            Work
                        </NavLink>
                        <NavLink href="#about" className={activeSection === 'about' ? 'active' : ''}>
                            About
                        </NavLink>
                        <NavLink href="#contact" className={activeSection === 'contact' ? 'active' : ''}>
                            Contact
                        </NavLink>
                    </NavLinks>

                    <HireButton
                        className="desktop-only"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Hire Us
                    </HireButton>

                    <MobileMenuButton
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        ☰
                    </MobileMenuButton>
                </NavInner>
            </NavbarContainer>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <MobileMenu
                        initial={{ x: 300 }}
                        animate={{ x: 0 }}
                        exit={{ x: 300 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        <motion.button
                            onClick={() => setMobileMenuOpen(false)}
                            style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                background: 'transparent',
                                border: 'none',
                                color: '#fff',
                                fontSize: '1.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            ✕
                        </motion.button>

                        <MobileNavLinks>
                            <MobileNavLink
                                href="#home"
                                className={activeSection === 'home' ? 'active' : ''}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Home
                            </MobileNavLink>
                            <MobileNavLink
                                href="#services"
                                className={activeSection === 'services' ? 'active' : ''}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Services
                            </MobileNavLink>
                            <MobileNavLink
                                href="#work"
                                className={activeSection === 'work' ? 'active' : ''}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Work
                            </MobileNavLink>
                            <MobileNavLink
                                href="#about"
                                className={activeSection === 'about' ? 'active' : ''}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                About
                            </MobileNavLink>
                            <MobileNavLink
                                href="#contact"
                                className={activeSection === 'contact' ? 'active' : ''}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Contact
                            </MobileNavLink>
                        </MobileNavLinks>

                        <HireButton
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{ width: '100%' }}
                        >
                            Hire Us
                        </HireButton>
                    </MobileMenu>
                )}
            </AnimatePresence>

            {/* Add scanlines effect for that late-night vibe */}
            <div className="scanlines"></div>
        </>
    );
};

export default Navbar;