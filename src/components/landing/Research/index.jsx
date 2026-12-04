import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import Container, { OuterContainer } from "components/common/Container";
import {
  Wrapper,
  Header,
  PaperList,
  PaperCard,
  PaperContent,
  Content,
  Authors,
  Venue,
  Description,
  PaperLink,
  Thumbnail,
} from "./styles";

const papers = [
  {
    title: "Artifacts as Memory Beyond the Agent Boundary",
    authors: ["John D. Martin*", "Fraser Mince*", "Esra'a Saleh", "Amy Pajak"],
    venue: "CCN 2026 · * equal contribution",
    description:
      "How an agent's environment can serve as its memory: we prove that certain observations, which we call artifacts, reduce the information needed to represent history.",
    url: "https://arxiv.org/abs/2604.08756",
    linkLabel: "arXiv",
    imageComponent: (
      <StaticImage
        height={200}
        objectFit="contain"
        placeholder="none"
        loading="eager"
        src="../../../assets/unchart_illustration.png"
        alt="Illustration of an open book embedded with circuitry resting in a leafy landscape"
      />
    ),
  },
  {
    title:
      "The Grand Illusion: The Myth of Software Portability and Implications for ML Progress",
    authors: [
      "Fraser Mince*",
      "Dzung Dinh*",
      "Jonas Kgomo",
      "Neil Thompson",
      "Sara Hooker",
    ],
    venue: "NeurIPS 2023 · * equal contribution",
    description:
      "ML frameworks can lose more than 40% of their key functions when moved to other hardware, which makes it costly to experiment outside the dominant hardware and software stack.",
    url: "https://proceedings.neurips.cc/paper_files/paper/2023/hash/42c40aff7814e9796266e12053b1c610-Abstract-Conference.html",
    linkLabel: "NeurIPS Proceedings",
    imageComponent: (
      <StaticImage
        height={200}
        objectFit="contain"
        placeholder="none"
        loading="eager"
        src="../../../assets/research_project_illustration.png"
        alt="Man teaching a machine to think"
      />
    ),
  },
];

const Research = () => (
  <OuterContainer id="research">
    <Wrapper as={Container}>
      <Header>
        <h1>Research</h1>
      </Header>
      <PaperList>
        {papers.map((paper, index) => (
          <PaperCard
            key={paper.title}
            as="a"
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <PaperContent reversed={index % 2 === 0}>
              <Thumbnail>{paper.imageComponent}</Thumbnail>
              <Content>
                <h4>{paper.title}</h4>
                <Authors>
                  {paper.authors.map((author, i) => (
                    <React.Fragment key={author}>
                      {i > 0 ? ", " : ""}
                      {author.startsWith("Fraser Mince") ? (
                        <strong>{author}</strong>
                      ) : (
                        author
                      )}
                    </React.Fragment>
                  ))}
                </Authors>
                <Venue>{paper.venue}</Venue>
                <Description>{paper.description}</Description>
                <PaperLink>{paper.linkLabel} ↗</PaperLink>
              </Content>
            </PaperContent>
          </PaperCard>
        ))}
      </PaperList>
    </Wrapper>
  </OuterContainer>
);

export default Research;
