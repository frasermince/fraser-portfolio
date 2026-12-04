import React from "react";
import Container, { OuterContainer } from "components/common/Container";
import { Wrapper, Header } from "./styles";

export default () => {
  return (
    <OuterContainer id="about">
      <Wrapper as={Container}>
        <Header>
          <h1>About</h1>
          <p>
            I am a first-year PhD student at UMass Amherst, advised by Scott
            Niekum in the SCALAR Lab. I work on unsupervised reinforcement
            learning: how agents can learn from reward-free interaction in ways
            that transfer to new tasks.
          </p>
          <p>
            Before the PhD I spent over a decade as a software engineer at
            Waymark, Welcome (YC W20), and thoughtbot. I also founded{" "}
            <a
              href="https://unchart.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              Unchart
            </a>
            , an app for reading books in other languages. Along the way I did
            research with the Cohere For AI community.
          </p>
          <p>
            In my free time, I am deeply interested in the fields of politics,
            economics, and urbanism. I enjoy running and staying active. Reading
            fiction and non-fiction literature is one of my favorite pastimes.
          </p>
        </Header>
      </Wrapper>
    </OuterContainer>
  );
};
