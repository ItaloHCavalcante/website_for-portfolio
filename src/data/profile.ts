export type Lang = "pt-BR" | "en";
export interface Copy {
  "pt-BR": string;
  en: string;
}
export const tr = (pt: string, en: string): Copy => ({ "pt-BR": pt, en });
export const profile = {
  name: "Italo Henrique",
  full: "Italo Henrique Cavalcante de Jesus",
  location: tr("João Pessoa, PB • Brasil", "João Pessoa, PB • Brazil"),
  github: "https://github.com/ItaloHCavalcante",
  linkedin: "https://www.linkedin.com/in/italo-henrique-fullstack/",
  email: "italohenriquecavalcante@hotmail.com",
  photo: __photo__,
  cv: "/curriculo/Curriculo_Italo_Henrique.pdf",
  intro: tr(
    "Sou desenvolvedor com foco em back-end e estudante do 6º período de Ciência da Computação no UNIPÊ. Tenho experiência no desenvolvimento de APIs REST, integração de sistemas, automação de tarefas e containerização de aplicações. Trabalho principalmente com Python, Django, Java e Spring Boot, além de desenvolver aplicações Full Stack com React.",
    "I’m a back-end developer and a sixth-semester Computer Science student at UNIPÊ. I have experience building REST APIs, integrating systems, automating tasks and containerizing applications. I work mainly with Python, Django, Java and Spring Boot, and build full-stack applications with React.",
  ),
  about: [
    tr(
      "Minha trajetória no desenvolvimento de software começou com o interesse em entender como sistemas funcionam e como a tecnologia pode resolver problemas reais.",
      "I started developing software out of curiosity about how systems work and how technology can solve real problems.",
    ),
    tr(
      "Durante minha formação em Ciência da Computação, desenvolvi aplicações web e mobile, trabalhando com diferentes linguagens, frameworks e arquiteturas.",
      "During my Computer Science degree, I’ve built web and mobile applications using different languages, frameworks and architectures.",
    ),
    tr(
      "Minha experiência na Fábrica de Software da UBTech permitiu aplicar esses conhecimentos em um projeto para um cliente real, participando do desenvolvimento de funcionalidades, integração de serviços, automação de processos e preparação de ambientes com Docker.",
      "At UBTech’s Fábrica de Software, I applied these skills on a client project. I developed features, integrated services, automated processes and set up environments with Docker.",
    ),
    tr(
      "Tenho maior afinidade com o desenvolvimento back-end, especialmente na construção de APIs, implementação de regras de negócio e integração entre sistemas. Também possuo experiência com desenvolvimento front-end utilizando React.",
      "I particularly enjoy back-end work, especially building APIs, implementing business rules and integrating systems. I also have front-end development experience with React.",
    ),
  ],
};
