import styled from "styled-components";
import Card from "components/common/Card";
import colors from "tokens/colors";

export const Wrapper = styled.div`
  padding: 3rem 0 2rem;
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

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 1080px) {
    grid-template-columns: 1fr;
  }
`;

export const InterestCard = styled(Card)`
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const Thumbnail = styled.div`
  flex: 0 0 140px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 600px) {
    flex: none;
    width: 100%;
    height: 150px;
  }

  img {
    margin-bottom: 0;
  }
`;

export const Content = styled.div`
  flex: 1;
  min-width: 0;

  p:last-child {
    margin-bottom: 0;
  }
`;
