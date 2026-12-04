import styled from "styled-components";
import Card from "components/common/Card";
import colors from "tokens/colors";

export const Wrapper = styled.div`
  padding: 3rem 0 1rem;
`;

export const Header = styled.div`
  margin-bottom: 1.75rem;

  h1 {
    margin-bottom: 0;
    font-size: 1.85rem;
    letter-spacing: -0.01em;
    color: ${colors.ink};
  }
`;

export const PaperList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const PaperCard = styled(Card)`
  display: block;
  padding: 1.75rem 2rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(31, 45, 61, 0.08);
    border-color: ${colors.borderHover};

    h4 {
      color: ${colors.primary};
    }
  }

  @media (max-width: 680px) {
    padding: 1.5rem;
  }
`;

export const PaperContent = styled.div`
  align-items: center;
  display: flex;
  gap: 2rem;
  ${({ reversed }) =>
    reversed &&
    `
    flex-direction: row-reverse;
  `}

  @media (max-width: 960px) {
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
  }
`;

export const Content = styled.div`
  flex: 3;
  min-width: 0;
`;

export const Authors = styled.p`
  color: ${colors.muted};
  margin-bottom: 0.35rem;

  strong {
    color: ${colors.ink};
  }
`;

export const Venue = styled.p`
  color: ${colors.subtle};
  font-style: italic;
  margin-bottom: 0.85rem;
`;

export const Description = styled.p`
  margin-bottom: 0.9rem;
`;

export const PaperLink = styled.span`
  display: inline-block;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${colors.primary};
`;

export const Thumbnail = styled.div`
  flex: 0 0 200px;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 960px) {
    flex: none;
    width: 100%;
  }

  img {
    margin-bottom: 0;
  }
`;
