import { type FormEvent, type ReactNode, useState } from "react";
import { Link } from "@tanstack/react-router";
import gabriel from "@/assets/gabriel.png";
import "@/styles/rocha.css";

const WHATSAPP = "5551992894826";

const interests = [
  "Preciso de orientação",
  "Aplicativo móvel",
  "Site ou plataforma web",
  "Sistema de gestão (ERP)",
  "Integração de sistemas",
] as const;

const banners: { category: string; title: ReactNode; intro: string; cta: string; href: string }[] =
  [
    {
      category: "Loja, ótica e rua",
      title: (
        <>
          Software para a
          <br />
          rotina da loja<em>.</em>
        </>
      ),
      intro:
        "Aplicativos, sites e sistemas de gestão para comércio, ótica, assistência e distribuição.",
      cta: "Conheça nossos serviços",
      href: "#solucoes",
    },
    {
      category: "Apps e portais",
      title: (
        <>
          Consulta e pedido
          <br />
          no celular<em>.</em>
        </>
      ),
      intro: "Apps e portais para o cliente ver preço, fazer pedido e acompanhar a entrega.",
      cta: "Ver um exemplo",
      href: "#exemplos",
    },
    {
      category: "Gestão e automação",
      title: (
        <>
          Uma venda<em>.</em>
          <br />
          Tudo atualizado<em>.</em>
        </>
      ),
      intro:
        "Integramos o atendimento, o estoque e o financeiro para que cada pedido seja registrado uma única vez.",
      cta: "Falar sobre meu projeto",
      href: "#contato",
    },
  ];

const services = [
  {
    number: "01",
    title: "Aplicativos móveis",
    text: "Apps para Android e iOS: pedidos, visitas e código de barras, mesmo com a conexão instável.",
    interest: interests[1],
  },
  {
    number: "02",
    title: "Sites e plataformas web",
    text: "Desenvolvemos sites comerciais, lojas virtuais e portais onde seus clientes podem consultar preços, pedir orçamentos e acompanhar entregas.",
    interest: interests[2],
  },
  {
    number: "03",
    title: "Sistemas de gestão e ERP",
    text: "Reunimos vendas, estoque e financeiro para que o mesmo pedido atualize todas as áreas e você acompanhe cada unidade.",
    interest: interests[3],
  },
  {
    number: "04",
    title: "Integrações e automação",
    text: "Ligamos o site, a planilha ou outro sistema à gestão, para a equipe parar de copiar pedido e estoque.",
    interest: interests[4],
  },
];

const examples = [
  {
    label: "Varejo",
    title: "Da venda à entrega dos óculos",
    text: "Ao registrar uma venda, a ótica dá baixa na armação, envia o pedido ao laboratório e atualiza o financeiro da filial. O cliente recebe um aviso quando os óculos ficam prontos.",
  },
  {
    label: "Serviços",
    title: "Visitas técnicas sem papel",
    text: "O técnico consulta a rota pelo app, fotografa o equipamento e coleta a assinatura do cliente. Quando a internet volta, a ordem de serviço chega ao escritório.",
  },
  {
    label: "Distribuição",
    title: "Pedidos de reposição pelo portal",
    text: "O lojista acessa seu catálogo com preços negociados e repete o último pedido. A plataforma confere o estoque e envia os itens para separação.",
  },
];

const steps = [
  {
    number: "01",
    title: "Entendemos sua rotina",
    text: "Você mostra como trabalha hoje e onde perde tempo ou oportunidades de venda.",
  },
  {
    number: "02",
    title: "Definimos a primeira versão",
    text: "Juntos, escolhemos as funções essenciais. Você recebe uma proposta com entregas, prazos e investimento.",
  },
  {
    number: "03",
    title: "Você testa antes de lançar",
    text: "Sua equipe testa as telas com um pedido de verdade. Depois dos ajustes, colocamos em uso.",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}

function Logo() {
  return (
    <a className="logo" href="#topo">
      <span className="mark" aria-hidden="true">
        R
      </span>
      <span>
        <strong>Rocha</strong> Software
      </span>
    </a>
  );
}

export function RochaSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [example, setExample] = useState(0);
  const [interest, setInterest] = useState<string>(interests[0]);
  const [message, setMessage] = useState("");
  const banner = banners[slide];
  const story = examples[example];

  function closeMenu() {
    setMenuOpen(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = `Olá, Gabriel! Gostaria de conversar sobre um projeto.\n${interest}\n${message.trim()}`;
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener",
    );
  }

  return (
    <div className="site" id="topo">
      <header>
        <Logo />
        <nav id="links" className={menuOpen ? "open" : undefined}>
          <a href="#solucoes" onClick={closeMenu}>
            Serviços
          </a>
          <a href="#exemplos" onClick={closeMenu}>
            Exemplos
          </a>
          <a href="#processo" onClick={closeMenu}>
            Como atuamos
          </a>
          <a href="#sobre" onClick={closeMenu}>
            Quem somos
          </a>
        </nav>
        <a href="#contato" className="btn" onClick={closeMenu}>
          Fale conosco <Arrow />
        </a>
        <button
          className="menu"
          type="button"
          aria-controls="links"
          aria-expanded={menuOpen}
          aria-label="Menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          ☰
        </button>
      </header>

      <main>
        <div className="hero">
          <div className="wrap">
            <div aria-live="polite">
              <div className="eyebrow">{banner.category}</div>
              <h1>{banner.title}</h1>
              <p>{banner.intro}</p>
              <a href={banner.href} className="btn">
                <span>{banner.cta}</span> <Arrow />
              </a>
            </div>
            <div className="controls">
              <button
                className="control"
                type="button"
                aria-label="Destaque anterior"
                onClick={() => setSlide((current) => (current + banners.length - 1) % banners.length)}
              >
                <Arrow />
              </button>
              <button
                className="control"
                type="button"
                aria-label="Próximo destaque"
                onClick={() => setSlide((current) => (current + 1) % banners.length)}
              >
                <Arrow />
              </button>
              <span className="count">{String(slide + 1).padStart(2, "0")}</span>
              <div className="track" aria-hidden="true">
                <div style={{ width: `${((slide + 1) / banners.length) * 100}%` }} />
              </div>
              <span>{String(banners.length).padStart(2, "0")}</span>
            </div>
          </div>
        </div>

        <section className="split" id="solucoes">
          <div>
            <div className="eyebrow">Serviços</div>
            <h2>O que fazemos</h2>
            <p>Aplicativo, site, gestão e a ligação com o que a equipe já usa.</p>
          </div>
          <div>
            {services.map((service) => (
              <details key={service.number}>
                <summary>
                  <span>{service.number}</span>
                  {service.title}
                </summary>
                <p>{service.text}</p>
                <a
                  href="#contato"
                  onClick={() => setInterest(service.interest)}
                >
                  Conversar sobre o projeto →
                </a>
              </details>
            ))}
          </div>
        </section>

        <div className="blue">
          <section id="exemplos" className="split">
            <div>
              <div className="eyebrow">Exemplos</div>
              <h2>Como funciona na prática?</h2>
            </div>
            <div>
              <div className="tabs" role="tablist" aria-label="Exemplos">
                {examples.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    role="tab"
                    aria-pressed={index === example}
                    aria-selected={index === example}
                    onClick={() => setExample(index)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                <h3>{story.title}</h3>
                <p>{story.text}</p>
              </div>
              <a href="#contato">Tenho um desafio parecido →</a>
            </div>
          </section>
        </div>

        <div className="soft">
          <section className="split" id="processo">
            <div>
              <div className="eyebrow">Como funciona</div>
              <h2>Da primeira conversa ao lançamento.</h2>
            </div>
            <div>
              {steps.map((step) => (
                <div className="step" key={step.number}>
                  <b>{step.number}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section id="sobre" className="split">
          <div>
            <div className="eyebrow">Quem somos</div>
            <h2>Contato direto com quem desenvolve.</h2>
          </div>
          <div>
            <div className="person">
              <img src={gabriel} alt="Gabriel Rocha" />
              <div>
                <h3>
                  <Link to="/home">Gabriel Rocha</Link>
                </h3>
                <p className="role">Engenheiro de software · São Leopoldo</p>
              </div>
            </div>
            <p>
              Sou engenheiro de software e também vivo a rotina do varejo. Sei como um cadastro
              repetido no balcão pode atrasar o atendimento e complicar o fechamento do dia.
            </p>
            <p>
              Minha experiência inclui aplicativos que funcionam sem internet e leitura de códigos
              de barras. O projeto fica comigo, da primeira conversa até o uso no balcão.
            </p>
          </div>
        </section>

        <div className="dark">
          <section className="split" id="contato">
            <div>
              <div className="eyebrow">Orçamento</div>
              <h2>Conte como você trabalha.</h2>
              <p>
                Se ainda não sabe por onde começar, fale da tarefa que mais toma tempo da sua
                equipe.
              </p>
              <a href="mailto:gabrielrochamobile@gmail.com">gabrielrochamobile@gmail.com</a>
            </div>
            <form onSubmit={onSubmit}>
              <label>
                O que você procura?
                <select value={interest} onChange={(event) => setInterest(event.target.value)}>
                  {interests.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                Sobre o projeto (opcional)
                <textarea
                  rows={4}
                  maxLength={800}
                  placeholder="Hoje controlo os pedidos em três planilhas e gostaria de…"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>
              <button className="btn" type="submit">
                Continuar no WhatsApp <Arrow />
              </button>
              <p className="note">Você revisa a mensagem antes de enviar.</p>
            </form>
          </section>
        </div>
      </main>

      <footer>
        <span>© Rocha Software · São Leopoldo, RS</span>
        <a href="#topo">Voltar ao topo ↑</a>
      </footer>
    </div>
  );
}
