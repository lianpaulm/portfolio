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
    font-size: 0.95rem;
    margin-bottom: 0.2rem;
    font-weight: 500;
  }

  input,
  textarea {
    padding: 0.55rem 0.8rem 0.6rem;
    max-width: 100%;
    min-width: 100%;
    font-size: 1rem;
    border: 1px solid #a1a1a1;
    border-radius: 4px;
  }

  input:focus,
  textarea:focus {
    outline-offset: unset;
    /* outline: 1px solid ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary}; */
    outline: 1px solid currentColor;
    border-color: currentColor;
  }

  input.invalid,
  textarea.invalid {
    border: 1px solid hsl(0, 100%, 74%);
    outline: 1px solid hsl(0, 100%, 74%);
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
  padding: 1em 0.9em;
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.primary};
  font-size: 1rem;
  color: #fff;
  transition: ${({ theme }) => theme.transition};
  display: flex;
  align-items: center;
  gap: 0.45rem;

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

export const Error = styled.p`
  color: hsl(0, 100%, 74%);
  font-size: 0.78rem;
  padding-top: 0.5rem;
  line-height: 1;
  font-weight: 600;
`;
