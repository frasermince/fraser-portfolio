import React from "react";
import Helmet from "react-helmet";
import Thumbnail from "assets/thumbnail/thumbnail.png";
import {
  url,
  defaultDescription,
  social,
  defaultTitle,
  socialLinks,
  legalName,
} from "data";

const SEO = ({
  title = defaultTitle,
  description = defaultDescription,
  location = ""
}) => {
  const structuredDataPerson = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: legalName,
    url,
    jobTitle: "PhD Student",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "University of Massachusetts Amherst",
    },
    sameAs: Object.values(socialLinks),
  });

  return (
    <Helmet>
      <meta name="description" content={description} />
      <meta name="image" content={Thumbnail} />

      <meta property="og:url" content={`${url}${location}/?ref=frasermince.com`} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={Thumbnail} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:creator" content={socialLinks.twitter} />
      <meta name="twitter:site" content={social.twitter} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image:src" content={Thumbnail} />
      <script type="application/ld+json">{structuredDataPerson}</script>
      <title>{title}</title>
      <html lang="en" dir="ltr" />
    </Helmet>
  );
};

export default SEO;
