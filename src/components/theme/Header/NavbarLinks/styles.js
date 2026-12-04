import styled from "styled-components";
import colors from "tokens/colors";

export const Wrapper = styled.div`
  a {
    color: ${colors.ink};
    font-weight: 500;
    font-size: 0.95rem;
    text-decoration: none;
    opacity: 0.85;
    transition: opacity 0.15s ease, color 0.15s ease;

    &:hover {
      opacity: 1;
      color: ${colors.primary};
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }

  ${({ desktop }) =>
    desktop
      ? `
      @media (max-width: 960px) {
        display: none;
      }

      a {
        margin-right: 1.75rem;

        &:last-child {
          margin-right: unset;
        }
      }
    `
      : `
      padding: 3rem;
      display: flex;
      flex-direction: column;

      a {
        margin-bottom: 1.25rem;
        font-size: 1.1rem;

        &:hover {
          color: ${colors.primary};
        }

        &:last-child {
          margin-bottom: unset;
        }
      }
  `}
`;
