import React, { useEffect, useState } from 'react';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { animateScroll as scroll } from 'react-scroll';
import { navLinks } from '../data';

// styles
import {
  StyledHeader,
  NavContainer,
  Navbar,
  Logo,
  MenuIcon,
  Sidebar,
  NavLinkS,
  Button,
  BlurBG,
} from './styles/Header.styled';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isShow] = useState(true);
  const [isChange, setIsChange] = useState(false);

  // change background on scroll
  const changeBackground = () => {
    if (window.scrollY >= 1) {
      setIsChange(true);
    } else {
      setIsChange(false);
    }
  };

  // remove sidebar when width of window is greater then 768px
  const onResize = (e) => {
    if (e.currentTarget.innerWidth > 768) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', changeBackground);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', changeBackground);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // remove scroll when sidebar open
  isOpen
    ? (document.body.style.overflow = 'hidden')
    : (document.body.style.overflow = 'visible');

  return (
    <StyledHeader isShow={isShow} isChange={isChange}>
      <NavContainer>
        <Logo to="/" onClick={() => scroll.scrollToTop()}>
          lp.
        </Logo>

        <Navbar>
          <ul>
            {navLinks.map((link) => {
              const { id, url, text } = link;
              return (
                <li key={id}>
                  <NavLinkS
                    to={url}
                    href={url}
                    smooth={true}
                    duration={500}
                    spy={true}
                    exact="true"
                  >
                    {text}
                  </NavLinkS>
                </li>
              );
            })}
          </ul>
          <Button
            to="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            secondary
          >
            Resume
          </Button>
        </Navbar>

        <MenuIcon onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </MenuIcon>

        <BlurBG isOpen={isOpen} onClick={() => setIsOpen(false)} />

        <Sidebar isOpen={isOpen}>
          <ul>
            {navLinks.map((link) => {
              const { id, url, text } = link;
              return (
                <li key={id}>
                  <NavLinkS
                    to={url}
                    href={url}
                    smooth={true}
                    duration={500}
                    spy={true}
                    exact="true"
                    onClick={() => setIsOpen(false)}
                  >
                    {text}
                  </NavLinkS>
                </li>
              );
            })}
          </ul>
          <Button
            to="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            secondary
          >
            Resume
          </Button>
        </Sidebar>
      </NavContainer>
    </StyledHeader>
  );
};

export default Header;
