import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { styled } from "styled-components";
import { Menu, X } from "lucide-react";
import { Container } from "./Container";

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: #fff;
  border-bottom: 1px solid #e6edf6;
`;

const Inner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 84px;

  @media (max-width: 940px) {
    height: 72px;
  }

  @media (max-width: 800px) {
    height: 70px;
  }
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 23px;
  letter-spacing: -0.3px;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: 800px) {
    gap: 8px;
    font-size: 18px;
  }
`;

const Mark = styled.span`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1;

  @media (max-width: 800px) {
    width: 29px;
    height: 29px;
    font-size: 16px;
  }
`;

const Nav = styled.nav<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: 36px;
  font-size: 15px;

  @media (max-width: 940px) {
    display: ${({ $open }) => ($open ? "grid" : "none")};
    position: absolute;
    z-index: 4;
    top: 72px;
    left: 0;
    width: 100%;
    padding: 24px 7%;
    gap: 24px;
    background: #fff;
    font-size: 18px;
    box-shadow: 0 16px 30px #020c2224;
  }

  @media (max-width: 800px) {
    top: 70px;
  }
`;

const NavLink = styled(Link)`
  font-weight: 400;
  color: ${({ theme }) => theme.colors.text};
  &:hover,
  &.active {
    color: ${({ theme }) => theme.colors.primary};
  }
  &.active {
    font-weight: 600;
  }
`;

const Toggle = styled.button`
  display: none;
  color: #102142;
  padding: 6px;
  line-height: 1;

  @media (max-width: 940px) {
    display: inline-flex;
  }
`;

const links = [
  { to: "/home", label: "Home" },
  { to: "/sobre", label: "Sobre" },
  { to: "/skills", label: "Skills" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = pathname.replace(/\/$/, "") || "/";

  return (
    <Bar>
      <Inner>
        <Brand to="/home" onClick={() => setOpen(false)}>
          <Mark aria-hidden="true">R</Mark>
          <span>
            <strong>Gabriel</strong> Rocha
          </span>
        </Brand>
        <Nav $open={open} id="portfolio-links">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={current === l.to ? "active" : ""}
            >
              {l.label}
            </NavLink>
          ))}
        </Nav>
        <Toggle
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-controls="portfolio-links"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </Toggle>
      </Inner>
    </Bar>
  );
}
