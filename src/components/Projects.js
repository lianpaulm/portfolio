import React from 'react';
import {
  StyledProjects,
  Container,
  Heading,
  CardsWrapper,
  Card,
  Desc,
  Technologies,
  Links,
  LinkBtn,
  ImageLink,
} from './styles/Projects.styled';

import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects } from '../data';

const Projects = () => {
  return (
    <StyledProjects id="projects">
      <Container>
        <Heading>Projects</Heading>
        <CardsWrapper>
          {projects.map((project) => {
            const {
              id,
              subtitle,
              title,
              description,
              technologies,
              links,
              image,
            } = project;
            return (
              <Card key={id}>
                <Desc>
                  <h3>{subtitle}</h3>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  <Technologies>
                    {technologies.map((item, i) => {
                      return <li key={i}>{item}</li>;
                    })}
                  </Technologies>
                  <Links>
                    <LinkBtn
                      href={links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiExternalLink />
                      Live
                    </LinkBtn>
                    <LinkBtn
                      secondary
                      href={links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub />
                      Github
                    </LinkBtn>
                  </Links>
                </Desc>

                <ImageLink
                  href={links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={image} alt={title} />
                </ImageLink>
              </Card>
            );
          })}
        </CardsWrapper>
      </Container>
    </StyledProjects>
  );
};

export default Projects;
