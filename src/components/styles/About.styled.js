import styled from 'styled-components';
import { device } from './Theme';

export const StyledAbout = styled.section`
  padding: 6rem 1.8rem;
  background: #f4f4f4;

  @media ${device.tablet} {
    padding: 3.5rem 1.8rem;
  }

  @media ${device.mobile} {
    padding: 3rem 1.2rem;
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
    margin-bottom: 1.5rem;
  }
`;

export const Text = styled.div`
  max-width: 45rem;
  margin-bottom: 3rem;

  p:first-child {
    margin-bottom: 1rem;
  }

  span {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }

  @media ${device.mobile} {
    margin-bottom: 2.5rem;

    p {
      font-size: 0.95rem;
    }
    p:first-child {
      margin-bottom: 0.9rem;
    }
  }
`;

export const Skills = styled.div`
  h4 {
    font-size: 1.4rem;
    letter-spacing: 1px;
    /* color: ${({ theme }) => theme.colors.primary}; */
    margin-bottom: 1rem;
  }

  section {
    display: flex;
    gap: 4rem;
    margin-bottom: 1rem;

    p {
      font-weight: 600;
      margin-bottom: 0.6rem;
    }

    li {
      display: flex;
      align-items: center;
      gap: 0.3rem;

      svg {
        color: ${({ theme }) => theme.colors.primary};
        margin-left: -0.3rem;
      }
    }
  }

  @media ${device.tablet} {
    section {
      gap: 3rem;
    }
  }

  @media ${device.mobile} {
    h4 {
      font-size: 1.3rem;
      margin-bottom: 0.8rem;
    }
    section {
      gap: 2rem;
      margin-bottom: 0.5rem;
      flex-wrap: wrap;

      p {
        font-size: 0.95rem;
        margin-bottom: 0.5rem;
      }
      li {
        font-size: 0.95rem;
      }
    }
  }
`;
