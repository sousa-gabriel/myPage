import { Link } from "@tanstack/react-router";
import { styled } from "styled-components";
import { Container } from "./Container";

const Wrap = styled.footer`
  border-top: 1px solid #e6edf6;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 14px;
`;

const Inner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 32px 0;

  a {
    font-weight: 600;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 800px) {
    flex-wrap: wrap;
  }
`;

export function Footer() {
  return (
    <Wrap>
      <Inner>
        <span>© {new Date().getFullYear()} Gabriel Rocha — Engenheiro de Software</span>
        <Link to="/">Rocha Software</Link>
      </Inner>
    </Wrap>
  );
}
