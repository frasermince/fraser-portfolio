import SEO from "components/common/SEO";
import Intro from "components/landing/Intro";
import Research from "components/landing/Research";
import ResearchInterests from "components/landing/ResearchInterests";
import About from "components/landing/About";
import Footer from "components/theme/Footer";
import Layout from "components/common/Layout";

import type { HeadFC, PageProps } from "gatsby";

import * as React from "react";

const IndexPage: React.FC<PageProps> = () => {
  return (
    <Layout>
      <SEO />
      <Intro />
      <About />
      <Research />
      <ResearchInterests />
      <Footer />
    </Layout>
  );
};

export default IndexPage;

export const Head: HeadFC = () => <title>Fraser Mince</title>;
