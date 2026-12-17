import { styled } from "styled-components";

export const Section = styled.section`
  padding: 92px 0;
  @media (max-width: 800px) {
    padding: 58px 0;
  }
`;

export const SectionTitle = styled.h2`
  font-size: clamp(36px, 4vw, 52px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.04;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.colors.text};
  span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const SectionLead = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 17px;
  line-height: 1.58;
  max-width: 640px;
  margin-bottom: 40px;
`;
