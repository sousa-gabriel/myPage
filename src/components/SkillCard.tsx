import { styled } from "styled-components";
import type { LucideIcon } from "lucide-react";

const Card = styled.article`
  background: #fff;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 28px;
  transition: border-color 0.2s;
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const IconWrap = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
`;

const Title = styled.h3`
  font-size: 20px;
  margin-bottom: 8px;
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 15px;
  line-height: 1.58;
`;

export function SkillCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <Card>
      <IconWrap>
        <Icon size={22} />
      </IconWrap>
      <Title>{title}</Title>
      <Desc>{description}</Desc>
    </Card>
  );
}
