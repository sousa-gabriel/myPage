import { createFileRoute } from "@tanstack/react-router";
import { styled } from "styled-components";
import { Layout } from "@/components/Layout";
import { Container } from "@/components/Container";
import { Section, SectionTitle, SectionLead } from "@/components/Section";
import { SkillCard } from "@/components/SkillCard";
import { skills } from "@/data/skills";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Gabriel Rocha" },
      { name: "description", content: "Habilidades técnicas de Gabriel Rocha: React Native, ReactJS, testes, CI/CD e mais." },
    ],
  }),
  component: Skills,
});

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 22px;
`;

function Skills() {
  return (
    <Layout>
      <Section>
        <Container>
          <SectionTitle>Minhas <span>skills</span></SectionTitle>
          <SectionLead>
            Conjunto de competências técnicas que aplico no dia a dia para entregar produtos mobile de qualidade.
          </SectionLead>
          <Grid>
            {skills.map((s) => (
              <SkillCard key={s.title} {...s} />
            ))}
          </Grid>
        </Container>
      </Section>
    </Layout>
  );
}
