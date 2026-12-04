import styled from "styled-components";
import colors from "tokens/colors";

// Page-corner shape plus round blob, for the wide layout.
const cornerBlob = (color) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 837.3 703.7'%3E%3Cdefs%3E%3Cstyle%3E.a%7Bfill:%23${color}%7D%3C/style%3E%3C/defs%3E%3Cpath d='M0 0s147.8 100.8 67.5 300.3S620 377.5 620 377.5l-24.2 180.4 40.6 131.5 201-62.8V0z' class='a'/%3E%3Cpath d='M439.4 310.9c-45.1-1.6-88-16.1-129-32s-81.5-33.6-125.5-42c-28.3-5.4-60.7-6.2-83.4 9-22 14.6-29 39.7-32.9 63.1-2.8 17.6-4.5 36.1 3.3 52.6 5.5 11.4 15.2 21 21.9 32 23.3 38 6.8 85-18.5 122.2-11.8 17.5-25.5 34.1-34.7 52.7s-13.3 39.8-5.3 58.8C43.2 646 62 660.2 82.5 670c41.6 20.1 90.5 26 138.3 29.2 105.7 7.2 212 4 318 1a934 934 0 0 0 117.1-8.4c21.4-3.4 43.5-8.8 59.1-21.6a49.5 49.5 0 0 0 11.4-64.7c-22.2-34.4-83.5-43-99-80-8.6-20.3.2-43 12.6-61.9 26.6-40.5 71.2-76 73.6-122.3 1.6-31.8-19.9-63.6-53-78.6C625.8 247 577.6 249 552 275c-26.5 26.8-72.9 37.2-112.6 35.8z' class='a'/%3E%3C/svg%3E")`;

// Just the round blob, to sit behind the illustration when stacked.
const roundBlob = (color) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='15 230 790 480'%3E%3Cdefs%3E%3Cstyle%3E.a%7Bfill:%23${color}%7D%3C/style%3E%3C/defs%3E%3Cpath d='M439.4 310.9c-45.1-1.6-88-16.1-129-32s-81.5-33.6-125.5-42c-28.3-5.4-60.7-6.2-83.4 9-22 14.6-29 39.7-32.9 63.1-2.8 17.6-4.5 36.1 3.3 52.6 5.5 11.4 15.2 21 21.9 32 23.3 38 6.8 85-18.5 122.2-11.8 17.5-25.5 34.1-34.7 52.7s-13.3 39.8-5.3 58.8C43.2 646 62 660.2 82.5 670c41.6 20.1 90.5 26 138.3 29.2 105.7 7.2 212 4 318 1a934 934 0 0 0 117.1-8.4c21.4-3.4 43.5-8.8 59.1-21.6a49.5 49.5 0 0 0 11.4-64.7c-22.2-34.4-83.5-43-99-80-8.6-20.3.2-43 12.6-61.9 26.6-40.5 71.2-76 73.6-122.3 1.6-31.8-19.9-63.6-53-78.6C625.8 247 577.6 249 552 275c-26.5 26.8-72.9 37.2-112.6 35.8z' class='a'/%3E%3C/svg%3E")`;

export const Wrapper = styled.div`
  padding-bottom: 2.5rem;
  background-image: ${({ color = colors.primaryOverlay }) => cornerBlob(color)};
  background-size: contain;
  background-position: right top;
  background-repeat: no-repeat;
  @media (max-width: 960px) {
    margin: auto;
    padding-bottom: 0;
    background-image: none;
  }
`;

export const IntroWrapper = styled.div`
  padding: 3.5rem 0 2.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 960px) {
    flex-direction: column;
    margin: 0;
    width: 90%;
    margin-left: 5%;
    padding-bottom: 0;
  }
`;

export const Details = styled.div`
  flex: 4;

  @media (max-width: 960px) {
    width: 100%;
    margin-bottom: 2rem;
    justify-content: center;
  }

  h1 {
    margin-bottom: 1.25rem;
    font-size: 3.25rem;
    letter-spacing: -0.02em;
    color: ${colors.ink};

    @media (max-width: 680px) {
      font-size: 2.5rem;
    }
  }

  h4 {
    font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont,
      "Segoe UI", sans-serif;
    font-size: 1.25rem;
    line-height: 1.5;
    font-weight: 400;
    color: ${colors.muted};
    margin-bottom: 0.35rem;

    @media (max-width: 680px) {
      font-size: 1.1rem;
    }
  }
`;

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-top: 1.5rem;
  font-size: 1rem;
  font-weight: 500;

  a {
    color: ${colors.primary};
    transition: color 0.15s ease;

    &:hover {
      color: ${colors.primaryHover};
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }
`;

export const ImageWrapper = styled.div`
  width: 85%;

  @media (max-width: 960px) {
    width: 55%;
  }

  @media (max-width: 680px) {
    width: 75%;
  }
`;

export const Thumbnail = styled.div`
  flex: 3;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 960px) {
    width: 100%;
    margin-bottom: 2rem;
    padding: 1rem 0;
    background-image: ${({ color = colors.primaryOverlay }) => roundBlob(color)};
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
  }
`;
