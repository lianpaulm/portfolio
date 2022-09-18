import styled from 'styled-components';
import { device } from './Theme';

export const StyledHero = styled.section`
  height: 100vh;
  background-image: linear-gradient(rgba(39, 39, 39, 1), rgba(39, 39, 39, 0.85)),
    url('/images/blue.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  color: #fff;

  @media screen and (min-height: 780px) {
    height: 780px;
  }
`;

export const HeroContainer = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 0 1.8rem;

  @media ${device.mobile} {
    padding: 0 1.4rem;
  }
`;

export const HeroText = styled.div`
  text-align: center;

  h1 {
    font-family: monospace;
    color: #fff;
    font-size: 3.5rem;
    font-weight: 600;
    letter-spacing: -1px;
    line-height: 1;
    margin-top: 2rem;
    margin-bottom: 1.5rem;
  }

  p {
    color: #bbbbbb;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 2rem;
    font-size: 1.2rem;
    max-width: 30rem;
    line-height: 1.6;
  }

  button {
    margin-bottom: 1.8rem;
  }

  @media ${device.tablet} {
    h1 {
      margin-top: unset;
      font-size: 3rem;
    }
  }

  @media ${device.mobile} {
    h1 {
      font-size: 2.5rem;
      margin-bottom: 1.2rem;
    }

    p {
      font-size: 1.1rem;
      margin-bottom: 1.7rem;
    }

    button {
      margin-bottom: 1.5rem;
    }
  }

  @media screen and (max-width: 450px) {
    h1 {
      font-size: 2rem;
    }

    p {
      font-size: 1rem;
    }
  }
`;

export const Button = styled.button`
  padding: 1em 1.4em;
  border-radius: 2rem;
  background: ${({ theme }) => theme.colors.secondary};
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: ${({ theme }) => theme.transition};

  &:hover {
    transform: scale(1.03);
  }

  @media ${device.tablet} {
    padding: 1em 1.4em;
    font-size: 0.95rem;
  }

  @media ${device.mobile} {
    font-size: 0.9rem;
  }
`;
