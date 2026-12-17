import { styled } from "styled-components";

export const Container = styled.div`
  width: min(86%, ${({ theme }) => theme.maxWidth});
  margin: 0 auto;
`;
