import { createGlobalStyle } from "styled-components";
import colors from "tokens/colors";

export const Global = createGlobalStyle`
  html {
    box-sizing: border-box;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 100%;
    line-height: 1.6;
    -ms-text-size-adjust: 100%;
    -webkit-text-size-adjust: 100%;
    overflow-y: scroll;
    background-color: ${colors.background};
    color: ${colors.ink};
  }

  *,
  *::before,
  *::after {
    box-sizing: inherit;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background-color: ${colors.background};
    color: ${colors.ink};
    font-weight: 400;
    word-wrap: break-word;
    font-kerning: normal;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1,
  h2,
  h3,
  h4 {
    font-family: 'Fraunces', Georgia, serif;
    font-optical-sizing: auto;
    color: ${colors.ink};
    margin-top: 0;
    text-rendering: optimizeLegibility;
  }

  h1 {
    font-weight: 600;
    line-height: 1.15;
    margin-bottom: 1.25rem;
  }

  h2 {
    font-weight: 600;
    line-height: 1.2;
    margin-bottom: 1rem;
  }

  h3 {
    font-weight: 600;
    line-height: 1.25;
    margin-bottom: 0.75rem;
  }

  h4 {
    font-weight: 600;
    line-height: 1.3;
    margin-bottom: 0.5rem;
  }

  p {
    margin-top: 0;
    margin-bottom: 1.25rem;
  }

  img {
    max-width: 100%;
    border-style: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  strong,
  b {
    font-weight: 600;
  }

  input,
  select,
  textarea,
  button {
    &:focus {
      outline: none;
    }
  }
`;
