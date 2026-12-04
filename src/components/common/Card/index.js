import styled from "styled-components";
import colors from "tokens/colors";

const Card = styled.div`
  padding: 1.5rem;
  background: ${colors.surface};
  width: 100%;
  overflow: hidden;
  border: 1px solid ${colors.border};
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(31, 45, 61, 0.04);
  text-decoration: none;
  color: ${colors.muted};
  line-height: 1.6;
  overflow-wrap: anywhere;

  h4 {
    color: ${colors.ink};
    font-size: 1.2rem;
    line-height: 1.3;
    margin-bottom: 0.6rem;
    transition: color 0.15s ease;
  }

  p {
    color: ${colors.muted};
    font-size: 0.96rem;
    line-height: 1.6;
    margin-bottom: 0.65rem;
  }
`;

export default Card;
