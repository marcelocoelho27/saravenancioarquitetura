import cover from "../assets/images/projects/cover.jpg";
import p1 from "../assets/images/projects/projeto-01.jpg";
import p2 from "../assets/images/projects/projeto-02.jpg";
import p3 from "../assets/images/projects/projeto-03.jpg";
import p4 from "../assets/images/projects/projeto-04.jpg";

export const projects = [
  {
    id: "casa-terrea",
    title: "Casa Térrea Contemporânea",
    category: "Residencial",
    city: "Vitória • ES",
    area: "280m²",
    cover,
    images: [cover, p1, p2, p3, p4],
    description:
      "Projeto residencial contemporâneo pensado para integrar iluminação natural, conforto e elegância."
  },
  {
    id: "apartamento-elegance",
    title: "Apartamento Elegance",
    category: "Interiores",
    city: "Vila Velha • ES",
    area: "145m²",
    cover: p1,
    images: [p1, p2, p3],
    description:
      "Ambientes sofisticados com materiais naturais e iluminação aconchegante."
  },
  {
    id: "casa-brisa",
    title: "Casa Brisa",
    category: "Arquitetura",
    city: "Serra • ES",
    area: "320m²",
    cover: p2,
    images: [p2, p3, p4],
    description:
      "Volumes marcantes e integração entre área interna e externa."
  }
];