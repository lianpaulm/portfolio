import React from 'react';
import { socialLinks } from '../data';
import styled from 'styled-components';
import { device } from './styles/Theme';

const StyledSocialLinks = styled.ul`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.2rem;

  a {
    font-size: 2rem;
    padding: 0.2rem;
    display: inline-block;
  }

  @media ${device.mobile} {
    a {
      font-size: 1.6rem;
    }
  }
`;

const SocialLinks = () => {
  return (
    <StyledSocialLinks>
      {socialLinks.map((link) => {
        const { id, url, icon } = link;
        return (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {icon}
            </a>
          </li>
        );
      })}
    </StyledSocialLinks>
  );
};

export default SocialLinks;
