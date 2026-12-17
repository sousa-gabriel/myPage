import { createFileRoute } from "@tanstack/react-router";
import { styled } from "styled-components";
import { Layout } from "@/components/Layout";
import { Container } from "@/components/Container";
import { Section, SectionTitle, SectionLead } from "@/components/Section";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre — Gabriel Rocha" },
      { name: "description", content: "Conheça a trajetória de Gabriel Rocha, engenheiro de software e desenvolvedor mobile senior." },
    ],
  }),
  component: Sobre,
});

const Intro = styled(Section)`
  padding-bottom: 48px;
`;

const Prose = styled.div`
  max-width: 720px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 17px;
  p + p {
    margin-top: 18px;
  }
  strong {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const Band = styled.div`
  background: ${({ theme }) => theme.colors.bgAlt};
`;

const Facts = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 36px 28px;
  padding: 48px 0 56px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    padding: 40px 0 48px;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 28px;
  }
`;

const Fact = styled.article`
  b {
    display: block;
    margin-bottom: 10px;
    color: ${({ theme }) => theme.colors.primary};
    font-size: 15px;
    font-weight: 600;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.text};
    font-size: 16px;
    line-height: 1.45;
  }
`;

const points = [
  {
    label: "Produção",
    text: "Mais de 5 anos desenvolvendo aplicativos React Native em produção.",
  },
  {
    label: "Testes",
    text: "Especialista em testes unitários e arquitetura offline-first.",
  },
  {
    label: "Tecnologias",
    text: "Experiência com MobX, Redux, WatermelonDB e CI/CD.",
  },
  {
    label: "Mentoria",
    text: "Mentoria técnica e cultura de code review.",
  },
];

function Sobre() {
  return (
    <Layout>
      <Intro>
        <Container>
          <SectionTitle>
            Sobre <span>mim</span>
          </SectionTitle>
          <SectionLead>Engenheiro de software focado em mobile, performance e qualidade de código.</SectionLead>
          <Prose>
            <p>
              Sou <strong>Gabriel Rocha</strong>, desenvolvedor mobile senior com forte experiência em{" "}
              <strong>React Native</strong> e <strong>ReactJS</strong>. Construo aplicações de alto impacto
              priorizando arquitetura limpa, testes e experiência do usuário.
            </p>
            <p>
              Ao longo da carreira atuei em squads multidisciplinares, liderei revisões técnicas e contribuí
              para a evolução de bibliotecas internas e pipelines de entrega contínua.
            </p>
          </Prose>
        </Container>
      </Intro>
      <Band>
        <Container>
          <Facts>
            {points.map((point) => (
              <Fact key={point.label}>
                <b>{point.label}</b>
                <p>{point.text}</p>
              </Fact>
            ))}
          </Facts>
        </Container>
      </Band>
    </Layout>
  );
}
