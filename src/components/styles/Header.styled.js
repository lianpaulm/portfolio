import styled, { css } from 'styled-components';
import { Link as LinkR } from 'react-router-dom';
import { Link as LinkS } from 'react-scroll';
import { device } from './Theme';

export const StyledHeader = styled.header`
  height: 6rem;
  width: 100%;
  display: flex;
  align-items: center;
  background: transparent;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  transform: translateY(${({ isShow }) => (isShow ? '0' : '-100%')});
  transition: height ${({ theme }) => theme.transition},
    background ${({ theme }) => theme.transition};
  padding: 0 1.8rem;

  ${(props) =>
    props.isChange &&
    css`
      height: 4.3rem;
      background: #fff;
      border-bottom: 1px solid #e2e8f0;
    `};

  @media ${device.tablet} {
    height: 4.5rem;
    padding: 0 1.8rem;
  }

  @media ${device.mobile} {
    height: 4rem;
    padding: 0 1.2rem;
  }
`;

export const Logo = styled(LinkR)`
  font-family: ${({ theme }) => theme.fonts.logo};
  font-size: 1.6rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.heading};
  border-radius: ${({ theme }) => theme.borderRadius};

  @media ${device.tablet} {
    font-size: 1.5rem;
  }
`;

export const NavContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
`;

export const Navbar = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;

  ul {
    display: flex;
    gap: 1.4rem;
  }

  @media ${device.tablet} {
    display: none;
  }
`;

export const NavLinkS = styled(LinkS)`
  padding: 0.3rem 0.5rem;
  text-transform: capitalize;
  font-weight: 400;
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.heading};
  transition: ${({ theme }) => theme.transition};
  border-radius: ${({ theme }) => theme.borderRadius};

  &:hover,
  &.active {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media ${device.tablet} {
    font-size: 0.95rem;
  }
`;

export const Button = styled(LinkR)`
  display: flex;
  align-items: center;
  padding: 0.4rem 0.7rem;
  background: none;
  border-radius: ${({ theme }) => theme.borderRadius};
  color: ${({ theme }) => theme.colors.primary};
  border: 1px solid currentColor;
  font-size: 1rem;
  transition: ${({ theme }) => theme.transition};

  &:hover {
    background: ${({ theme }) => theme.colors.hoverSecondary};
    color: ${({ theme }) => theme.colors.primary};
  }

  @media ${device.tablet} {
    font-size: 0.95rem;
  }
`;

export const MenuIcon = styled.button`
  display: none;

  @media ${device.tablet} {
    display: block;
    font-size: 1.9rem;
    color: ${({ theme }) => theme.colors.text};
    position: relative;
    z-index: 200;
  }
`;

export const Sidebar = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  z-index: 50;
  width: min(75vw, 400px);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${({ theme }) => theme.shadow[0]};
  transition: ${({ theme }) => theme.transition};
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
  transform: translateX(${({ isOpen }) => (isOpen ? '0' : '100%')});
  flex-direction: column;

  li {
    margin-bottom: 3rem;
  }
`;

export const BlurBG = styled.div`
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
`;
