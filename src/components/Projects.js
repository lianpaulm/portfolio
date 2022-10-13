import React from 'react';
import {
  StyledProjects,
  Container,
  CardsWrapper,
  Card,
  Desc,
  Technologies,
  Links,
  ImageLink,
} from './styles/Projects.styled';

import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { projects } from '../data';
import { Heading } from './styles/SharedStyles';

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
                <Desc className="desc">
                  <h3>{subtitle}</h3>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  <Technologies>
                    {technologies.map((item, i) => {
                      return <li key={i}>{item}</li>;
                    })}
                  </Technologies>
                  <Links>
                    <a
                      href={links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiExternalLink />
                      Live
                    </a>
                    <a
                      href={links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub />
                      Github
                    </a>
                  </Links>
                </Desc>

                <ImageLink
                  className="img"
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
