import React from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { Wrapper } from "./styles";

export default ({ desktop }) => (
  <Wrapper desktop={desktop}>
    <AnchorLink href="#about">About</AnchorLink>
    <AnchorLink href="#research">Research</AnchorLink>
    <AnchorLink href="#interests">Interests</AnchorLink>
  </Wrapper>
);
