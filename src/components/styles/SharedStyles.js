import styled from 'styled-components';
import { device } from './Theme';

export const Container = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
`;

export const Heading = styled.h2`
  font-size: 3rem;
  margin-bottom: 2rem;

  @media ${device.mobile} {
    font-size: 2rem;
    margin-bottom: 1.6rem;
  }
`;
