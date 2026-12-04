import styled from "styled-components";
import colors from "tokens/colors";

export const Wrapper = styled.div`
  padding: 3rem 0 1rem;
`;

export const Header = styled.div`
  flex: 1;

  h1 {
    margin-bottom: 1.5rem;
    font-size: 1.85rem;
    letter-spacing: -0.01em;
    color: ${colors.ink};
  }

  p {
    max-width: 64ch;
    margin-bottom: 1.25rem;
    font-size: 1.1rem;
    font-weight: 400;
    line-height: 1.7;
    color: ${colors.muted};

    &:last-child {
      margin-bottom: 0;
    }

    a {
      color: ${colors.primary};
      font-weight: 500;
      transition: color 0.15s ease;

      &:hover {
        color: ${colors.primaryHover};
        text-decoration: underline;
        text-underline-offset: 4px;
      }
    }

    @media (max-width: 680px) {
      font-size: 1.025rem;
    }
  }
`;
