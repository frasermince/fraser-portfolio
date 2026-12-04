import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import Container, { OuterContainer } from "components/common/Container";
import {
  Wrapper,
  Header,
  Grid,
  InterestCard,
  Thumbnail,
  Content,
} from "./styles";

const interests = [
  {
    title: "Exploration",
    description:
      "How agents actively gather information and discover useful structure in large, sparse, or reward-free environments without dense supervision.",
    imageComponent: (
      <StaticImage
        height={140}
        objectFit="contain"
        placeholder="none"
        loading="eager"
        src="../../../assets/ancient_ai.png"
        alt="Illustration of a lone explorer facing vast geometric structures across an open landscape"
      />
    ),
  },
  {
    title: "Continual Learning",
    description:
      "Agents that keep learning and adapting over long lifetimes in non-stationary environments without losing plasticity or overwriting what still matters.",
    imageComponent: (
      <StaticImage
        height={140}
        objectFit="contain"
        placeholder="none"
        loading="eager"
        src="../../../assets/slouching_towards_utopia_illustration2.png"
        alt="Illustration of a winding river path continuing across stylized landscapes toward the horizon"
      />
    ),
  },
  {
    title: "Behavioral Foundation Models",
    description:
      "Unsupervised RL representations—like forward-backward representations and successor measures—pretrained on reward-free interaction to produce policies for new tasks without further training.",
    imageComponent: (
      <StaticImage
        height={140}
        objectFit="contain"
        placeholder="none"
        loading="eager"
        src="../../../assets/blog_post_illustration2.png"
        alt="Illustration of a silhouetted profile filled with circuits radiating colorful geometric representations"
      />
    ),
  },
  {
    title: "Agent-First & Big-World RL",
    description:
      "How capacity-bounded agents operate in worlds far larger than themselves: modeling from the agent's own experience, the Big World Hypothesis, and using the environment as memory.",
    imageComponent: (
      <StaticImage
        height={140}
        objectFit="contain"
        placeholder="none"
        loading="eager"
        src="../../../assets/project_header_illustration.png"
        alt="Illustration of a small figure standing at a doorway looking out into a vast swirling world"
      />
    ),
  },
];

const ResearchInterests = () => (
  <OuterContainer id="interests">
    <Wrapper as={Container}>
      <Header>
        <h1>Research Interests</h1>
      </Header>
      <Grid>
        {interests.map(({ title, description, imageComponent }) => (
          <InterestCard key={title}>
            <Thumbnail>{imageComponent}</Thumbnail>
            <Content>
              <h4>{title}</h4>
              <p>{description}</p>
            </Content>
          </InterestCard>
        ))}
      </Grid>
    </Wrapper>
  </OuterContainer>
);

export default ResearchInterests;
