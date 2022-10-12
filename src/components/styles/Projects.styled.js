import styled from 'styled-components';
import { device } from './Theme';

export const StyledProjects = styled.section`
  padding: 6rem 1.8rem;

  @media ${device.tablet} {
    padding: 3.5rem 1.8rem;
  }

  @media ${device.mobile} {
    padding: 3rem 1.2rem 3.5rem;
  }
`;

export const Container = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  max-width: 1000px;
`;

export const Heading = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;

  @media ${device.mobile} {
    font-size: 2rem;
    margin-bottom: 1.6rem;
  }
`;

export const CardsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5rem;

  @media ${device.tablet} {
    gap: 3rem;
  }

  @media ${device.mobile} {
    gap: 2rem;
  }
`;

export const Card = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1fr;
  align-items: center;
  gap: 2.5rem;
  width: 100%;
  margin: 0 auto;
  position: relative;

  @media ${device.laptop} {
    grid-template-columns: 45% auto;
    gap: 1rem;
  }

  @media ${device.tablet} {
    grid-template-columns: 1fr;

    .desc {
      z-index: 10;
      padding: 2rem;
      color: #fff;

      h3 {
        color: #d6c2ff;
      }

      h4 {
        color: #fff;
      }

      a {
        color: #d6c2ff;
        border: 1px solid #d6c2ff;
      }

      a:hover,
      a:focus {
        background-color: #d6c2ff;
        color: #222;
      }

      li {
        color: #fff;
        background-color: transparent;
        border: 1px solid #fff;
      }
    }

    .img {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(39, 39, 39, 0.95);
        border-radius: 4px;
      }

      img {
        border-radius: 4px;
        object-fit: cover;
        height: 100%;
        width: 100%;
      }
    }
  }

  @media ${device.mobile} {
    .desc {
      padding: 1.5rem;

      h3 {
        font-size: 0.75rem;
      }
      h4 {
        font-size: 1.65rem;
        margin-bottom: 0.8rem;
      }
      p {
        font-size: 0.925rem;
      }
      li {
        font-size: 0.75rem;
      }
      a {
        font-size: 0.9rem;
      }
    }
  }
`;

export const Desc = styled.div`
  h3 {
    font-size: 0.95rem;
    color: ${({ theme }) => theme.colors.primary};
    font-family: ${({ theme }) => theme.fonts.body};
    text-transform: uppercase;
    font-weight: 400;
  }

  h4 {
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 1.9rem;
    font-weight: 800;
    margin-bottom: 1rem;
  }

  p {
    margin-bottom: 1.2rem;
  }

  @media screen and (min-width: 769px) and (max-width: 920px) {
    margin-right: -6rem;
    position: relative;
    z-index: 1;

    p {
      background: #f4f4f4;
      padding: 1rem;
      border-radius: 4px;
    }
  }
`;

export const Technologies = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.6rem;

  li {
    font-size: 0.8rem;
    /* color: #f4f4f4;
    background-color: #333;
    border: 1px solid #333; */
    color: #333;
    background-color: #fff;
    border: 1px solid currentColor;
    padding: 0 0.6em;
    border-radius: 1rem;
  }
`;

export const Links = styled.div`
  display: flex;
  gap: 1rem;

  a {
    display: flex;
    align-items: center;
    gap: 0.45em;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    padding: 0.25em 0.85em;
    border-radius: 4px;
    transition: ${({ theme }) => theme.transition};
    color: ${({ theme }) => theme.colors.primary};

    &:hover,
    &:focus {
      color: #fff;
      background: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const ImageLink = styled.a`
  overflow: hidden;
  position: relative;

  img {
    transition: 200ms;
  }

  &::after {
    content: '';
    display: block;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background: rgba(0, 0, 0, 0.25);
    transition: 200ms;
    opacity: 0;
  }

  &:hover {
    &::after {
      opacity: 1;
    }

    img {
      transform: scale(1.03);
    }
  }

  @media screen and (min-width: 980px) {
    img {
      margin-left: auto;
      max-width: 32rem;
    }
  }
`;
