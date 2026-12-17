import { createFileRoute, Link } from "@tanstack/react-router";
import { styled } from "styled-components";
import { Layout } from "@/components/Layout";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SkillCard } from "@/components/SkillCard";
import { Section, SectionTitle, SectionLead } from "@/components/Section";
import { skills } from "@/data/skills";
import gabriel from "@/assets/gabriel.png";

export const Route = createFileRoute("/home/")({
  head: () => ({
    meta: [
      { title: "Gabriel Rocha — Desenvolvedor Mobile" },
      {
        name: "description",
        content:
          "Especialista React Native & ReactJS. Desenvolvendo experiências mobile de alto impacto.",
      },
      { property: "og:title", content: "Gabriel Rocha — Desenvolvedor Mobile" },
      {
        property: "og:description",
        content: "Especialista React Native & ReactJS. Desenvolvedor Mobile.",
      },
    ],
  }),
  component: Home,
});

const Hero = styled.section`
  background: ${({ theme }) => theme.colors.bgAlt};
  padding: 72px 0 80px;

  @media (max-width: 800px) {
    padding: 48px 0 56px;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 64px;
  align-items: center;
  position: relative;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const Eyebrow = styled.span`
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 22px;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;

  &::before {
    content: "";
    width: 29px;
    height: 3px;
    background: currentColor;
    flex: none;
  }

  @media (max-width: 900px) {
    justify-content: center;
  }
`;

const Title = styled.h1`
  font-size: clamp(48px, 5.4vw, 76px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.04;
  margin-bottom: 18px;
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 18px;
  line-height: 1.58;
  margin-bottom: 32px;
  max-width: 540px;
  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 600;
  }
  @media (max-width: 900px) {
    margin-inline: auto;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  @media (max-width: 900px) {
    justify-content: center;
  }
`;

const PhotoWrap = styled.div`
  justify-self: center;
  width: min(340px, 100%);
  aspect-ratio: 1;
`;

const Photo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 18%;
  border-radius: 50%;
  background: #e7eef8;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 22px;
`;

function Home() {
  return (
    <Layout>
      <Hero>
        <Container>
          <HeroGrid>
            <div>
              <Eyebrow>Engenheiro de Software</Eyebrow>
              <Title>Gabriel Rocha</Title>
              <Subtitle>
                Desenvolvedor Mobile Senior — especialista em <strong>React Native</strong> &{" "}
                <strong>ReactJS</strong>. Desenvolvendo experiências mobile de alto impacto.
              </Subtitle>
              <Actions>
                <Link to="/contato">
                  <Button>Entre em contato</Button>
                </Link>
                <Link to="/skills">
                  <Button $variant="outline">Ver skills</Button>
                </Link>
              </Actions>
            </div>
            <PhotoWrap>
              <Photo src={gabriel} alt="Gabriel Rocha" />
            </PhotoWrap>
          </HeroGrid>
        </Container>
      </Hero>

      <Section>
        <Container>
          <SectionTitle>
            O que eu <span>faço</span>
          </SectionTitle>
          <SectionLead>
            Atuo na engenharia de aplicações mobile robustas, escaláveis e bem testadas — do design
            da arquitetura até o deploy contínuo.
          </SectionLead>
          <Grid>
            {skills.slice(0, 6).map((s) => (
              <SkillCard key={s.title} {...s} />
            ))}
          </Grid>
        </Container>
      </Section>
    </Layout>
  );
}
