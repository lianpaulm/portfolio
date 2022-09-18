import styled from 'styled-components';
import { device } from './Theme';

export const StyledContact = styled.section`
  padding: 6rem 1.8rem;

  @media ${device.tablet} {
    padding: 3.5rem 1.8rem 6rem;
  }

  @media ${device.mobile} {
    padding: 3rem 1.2rem 5rem;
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

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media ${device.tablet} {
    grid-template-columns: 1fr;
    gap: 5rem;
  }

  @media ${device.mobile} {
    gap: 4rem;
  }
`;

export const Col = styled.div``;

export const Form = styled.form`
  max-width: 30rem;
`;

export const FormControl = styled.div`
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;

  label {
    margin-bottom: 0.2rem;
    font-weight: 600;
  }

  input,
  textarea {
    padding: 0.6rem 0.7rem 0.7rem;
    max-width: 100%;
    font-size: 1rem;
    border: 1px solid #a1a1a1;
    border-radius: 2px;
  }

  input:focus,
  textarea:focus {
    border-color: #000;
  }

  @media ${device.mobile} {
    label {
      font-size: 0.95rem;
    }

    input,
    textarea {
      padding: 0.5rem 0.7rem 0.6rem;
      font-size: 0.95rem;
    }
  }
`;

export const Button = styled.button`
  padding: 0.8em 1.5em;
  border-radius: 2px;
  background: ${({ theme }) => theme.colors.primary};
  font-size: 1rem;
  color: #fff;
  transition: ${({ theme }) => theme.transition};

  &:hover,
  &:focus {
    background: #7042f0;
  }

  @media ${device.mobile} {
    font-size: 0.95rem;
  }
`;

export const Info = styled.ul`
  padding-top: 1.5rem;
  padding-left: 6rem;

  li {
    display: flex;
    gap: 0.7rem;
    align-items: center;
    margin-bottom: 1.8rem;

    svg {
      font-size: 1.2rem;
      width: 2rem;
      flex-shrink: 0;
    }
    span {
      letter-spacing: 0.5px;
      max-width: 18rem;
    }

    /* &:first-child {
      font-size: 1.09rem;
    } */

    &:last-child {
      align-items: flex-start;

      svg {
        font-size: 1.5rem;
      }
    }
  }

  @media ${device.laptop} {
    padding-left: 2rem;
  }

  @media ${device.tablet} {
    padding: 0;

    li {
      margin-bottom: 1.5rem;

      span {
        letter-spacing: 0.3px;
      }
    }
  }

  @media ${device.mobile} {
    li {
      margin-bottom: 1.2rem;

      svg {
        font-size: 1.1rem;
      }
      span {
        font-size: 0.95rem;
      }
    }
  }
`;
