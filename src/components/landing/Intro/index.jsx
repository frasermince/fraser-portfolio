import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import Header from "components/theme/Header";
import Container from "components/common/Container";
import { email, socialLinks } from "data";
import {
  Wrapper,
  IntroWrapper,
  Details,
  Links,
  Thumbnail,
  ImageWrapper,
} from "./styles";
import { StaticImage } from "gatsby-plugin-image";

export default () => {
  const {
    content: {
      frontmatter: { title, description_one, description_two },
    },
  } = useStaticQuery(graphql`
    query {
      content: markdownRemark(frontmatter: { section: { eq: "intro" } }) {
        frontmatter {
          title
          description_one
          description_two
        }
      }
    }
  `);
  return (
    <Wrapper>
      <Header />
      <IntroWrapper as={Container}>
        <Details>
          <h1>{title}</h1>
          <h4>{description_one}</h4>
          <h4>{description_two}</h4>
          <Links>
            <a href={`mailto:${email}`}>Email</a>
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">
              CV
            </a>
            <a href={socialLinks.scholar} target="_blank" rel="noopener noreferrer">
              Google Scholar
            </a>
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
              X / Twitter
            </a>
          </Links>
        </Details>
        <Thumbnail>
          <ImageWrapper>
            <StaticImage
              src="../../../assets/round_abstract_final.png"
              alt="Circular Abstract AI Illustration"
              placeholder="none"
              loading="eager"
              style={{ justifyContent: "center" }}
            />
          </ImageWrapper>
        </Thumbnail>
      </IntroWrapper>
    </Wrapper>
  );
};
