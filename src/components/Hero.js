import React from 'react';
import {
  HeroContainer,
  HeroText,
  StyledHero,
  Button,
} from './styles/Hero.styled';
import SocialLinks from './SocialLinks';

const Hero = () => {
  return (
    <StyledHero id="home">
      <HeroContainer>
        <HeroText>
          <h1>Hi! I am Lian Paul</h1>
          <p>
            A Frontend Developer who creates UX rich performat websites and web
            applications.
          </p>
          <Button>Checkout my work</Button>
          <SocialLinks />
        </HeroText>
      </HeroContainer>
    </StyledHero>
  );
};

export default Hero;
