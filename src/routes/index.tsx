import { createFileRoute } from "@tanstack/react-router";
import { RochaSite } from "@/components/RochaSite";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rocha Software | Aplicativos, sites e ERP sob medida" },
      {
        name: "description",
        content:
          "Aplicativos, sites e sistemas de gestão para comércio, ótica, assistência e distribuição. Converse com Gabriel Rocha sobre seu projeto.",
      },
      {
        property: "og:title",
        content: "Rocha Software | Aplicativos, sites e ERP sob medida",
      },
      {
        property: "og:description",
        content:
          "Aplicativos, sites e sistemas de gestão para comércio, ótica, assistência e distribuição. Converse com Gabriel Rocha sobre seu projeto.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
    ],
  }),
  component: RochaSite,
});
