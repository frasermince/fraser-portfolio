import React from "react";
import { defaultTitle, email, socialLinks } from "data";
import Container from "components/common/Container";
import { Wrapper, Flex, Details, FooterLinks } from "./styles";

const Footer = () => (
  <Wrapper>
    <Flex as={Container}>
      <Details>
        <h2>{defaultTitle}</h2>
        <span>© {new Date().getFullYear()}</span>
      </Details>
      <FooterLinks>
        <a href={`mailto:${email}`}>Email</a>
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">
          CV
        </a>
        <a
          href={socialLinks.scholar}
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Scholar
        </a>
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href={socialLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
        >
          X / Twitter
        </a>
      </FooterLinks>
    </Flex>
  </Wrapper>
);

export default Footer;
