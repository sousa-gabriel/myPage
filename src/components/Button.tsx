import { css, styled } from "styled-components";

type Variant = "primary" | "outline";

export const Button = styled.button<{ $variant?: Variant; $as?: "a" }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 24px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 16px;
  line-height: 1;
  letter-spacing: 0;
  transition: background 0.2s, color 0.2s, border-color 0.2s;

  ${({ $variant = "primary", theme }) =>
    $variant === "primary"
      ? css`
          background: ${theme.colors.primary};
          color: #fff;
          &:hover {
            background: ${theme.colors.primaryHover};
            color: #fff;
          }
        `
      : css`
          background: #fff;
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};
          &:hover {
            border-color: ${theme.colors.primary};
            color: ${theme.colors.primary};
          }
        `}
`;
