import { createFileRoute } from "@tanstack/react-router";
import { styled } from "styled-components";
import { Mail, Linkedin, Phone, MessageCircle, Instagram } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Container } from "@/components/Container";
import { Section, SectionTitle, SectionLead } from "@/components/Section";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Gabriel Rocha" },
      { name: "description", content: "Entre em contato com Gabriel Rocha por e-mail, LinkedIn, WhatsApp ou Instagram." },
    ],
  }),
  component: Contato,
});

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 18px;
`;

const Card = styled.a`
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
  padding: 22px;
  background: #fff;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  transition: border-color 0.2s;
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const IconBox = styled.div`
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  flex-shrink: 0;
`;

const Label = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Copy = styled.div`
  min-width: 0;
`;

const Value = styled.div`
  font-weight: 600;
  font-size: 15px;
  overflow-wrap: anywhere;
`;

const items = [
  { icon: Mail, label: "Email", value: "gabrielrochamobile@gmail.com", href: "mailto:gabrielrochamobile@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "Gabriel Rocha", href: "https://www.linkedin.com/in/gabriel-rocha-508b62b1/" },
  { icon: Phone, label: "Telefone", value: "(51) 99289-4826", href: "tel:+5551992894826" },
  { icon: MessageCircle, label: "WhatsApp", value: "(51) 99289-4826", href: "https://wa.me/5551992894826" },
  { icon: Instagram, label: "Instagram", value: "@rochagabrielmobile", href: "https://www.instagram.com/rochagabrielmobile" },
];

function Contato() {
  return (
    <Layout>
      <Section>
        <Container>
          <SectionTitle>Entre em <span>contato</span></SectionTitle>
          <SectionLead>
            Vamos conversar sobre seu próximo projeto mobile? Escolha o canal de sua preferência.
          </SectionLead>
          <Grid>
            {items.map((it) => (
              <Card key={it.label} href={it.href} target="_blank" rel="noreferrer">
                <IconBox><it.icon size={22} /></IconBox>
                <Copy>
                  <Label>{it.label}</Label>
                  <Value>{it.value}</Value>
                </Copy>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>
    </Layout>
  );
}
