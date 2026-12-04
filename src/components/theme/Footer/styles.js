import styled from "styled-components";
import colors from "tokens/colors";

export const Wrapper = styled.footer`
  border-top: 1px solid ${colors.border};
  margin-top: 3rem;
  padding: 2.5rem 0 3rem;
`;

export const Flex = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;

  @media (max-width: 680px) {
    flex-direction: column;
    text-align: center;
    align-items: center;
  }
`;

export const Details = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  flex-wrap: wrap;

  @media (max-width: 680px) {
    justify-content: center;
  }

  h2 {
    margin: 0;
    font-size: 1.1rem;
    color: ${colors.ink};
  }

  span {
    font-size: 0.9rem;
    color: ${colors.subtle};
  }
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  font-size: 0.95rem;
  font-weight: 500;

  @media (max-width: 680px) {
    justify-content: center;
  }

  a {
    color: ${colors.muted};
    transition: color 0.15s ease;

    &:hover {
      color: ${colors.primary};
    }
  }
`;
