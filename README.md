# Portfólio de Italo Henrique

Aplicação de página única em português brasileiro e inglês. O topo contém apenas o seletor de idioma. Os botões da apresentação levam a Projetos e Contato. Os dados, as fontes e as imagens ficam no próprio projeto. A hospedagem requer somente arquivos estáticos.

## Ambiente local

Use Node.js 22.12+ e npm. Para rodar os testes de navegador, instale o Google Chrome ou use o Chromium do Playwright.

```sh
npm install
npm run dev
```

Abra o endereço exibido pelo Vite. Para reproduzir as versões do arquivo de lock em um ambiente limpo, use `npm ci`.

## Tecnologias e organização

React com TypeScript estrito, Vite, Tailwind CSS, Motion for React, Embla Carousel, Lucide, React Icons e fontes locais via Fontsource. ESLint, Prettier e Playwright fazem a validação.

| Caminho                        | Conteúdo                                                     |
| ------------------------------ | ------------------------------------------------------------ |
| `src/App.tsx` e `src/state.ts` | Idioma, progresso de leitura e rodapé                        |
| `src/components/sections/`     | Apresentação, trajetória, experiência, tecnologias e contato |
| `src/components/Common.tsx`    | Títulos, badges, ícones, currículo e redes                   |
| `src/components/projects/`     | Cards, carrossel e diálogo nativo                            |
| `src/components/space/`        | Foto de perfil e iniciais                                    |
| `src/data/`                    | Informações pessoais e conteúdo bilíngue                     |
| `src/styles/main.css`          | Tokens em `:root`, fontes, animações e responsividade        |
| `public/`                      | Arquivos distribuídos sem transformação                      |
| `vite.config.ts`               | Detecção de arquivos, metadados e SEO                        |
| `tests/`                       | Fluxos de navegador                                          |

## Foto, currículo e capturas

O Vite lê os diretórios ao iniciar e ao gerar a versão de produção. **Reinicie o servidor local depois de adicionar, renomear ou remover arquivos. Gere um novo build antes do deploy.**

- A foto atual fica em `public/images/profile/italo_henrique.jpeg`. Se existir, `public/images/profile/italo-henrique.webp` tem prioridade. Prefira uma foto quadrada. Sem esses arquivos, a página exibe as iniciais IH.
- Salve o PDF em `public/curriculo/Curriculo_Italo_Henrique.pdf` para habilitar o download na abertura.
- Para as capturas, crie arquivos numerados como `01.webp`, `02.webp` e `03.webp`. São aceitos WebP, AVIF, JPEG e PNG. Use imagens otimizadas e remova dados privados. Tudo em `public/` fica acessível na web. Inclua apenas material autorizado pela papelaria.

| Projeto                         | Pasta dentro de `public/images/projects/` |
| ------------------------------- | ----------------------------------------- |
| Sistema de Comércio Papelaria   | `papelaria/`                              |
| Portal de Solicitações Internas | `portal-solicitacoes/`                    |
| Cardapiu                        | `cardapiu/`                               |
| Cardapiu Mobile                 | `cardapiu-mobile/`                        |

Os projetos aparecem em colunas independentes. Manter o cursor sobre um projeto inicia a prévia. Sem capturas, a capa alterna entre um ícone do projeto e suas tecnologias. A preferência por movimento reduzido desativa a rotação automática.

Clique, toque ou use Enter para abrir os detalhes. As setas no topo alternam entre projetos. Na galeria, use as setas, os indicadores ou arraste as imagens. Selecione uma imagem para ampliar. Escape fecha primeiro a ampliação e depois os detalhes.

## Novo projeto

Acrescente um objeto ao array `projects` em `src/data/projects.ts`. O identificador precisa ser único e corresponder à pasta. O exemplo abaixo ilustra o formato e deve ser adaptado com dados reais.

```ts
{
  id: "meu-projeto",
  title: tr("Nome do projeto", "Project name"),
  category: tr("Aplicação web", "Web application"),
  tech: ["React", "TypeScript"],
  description: tr("Descrição em português.", "Description in English."),
  features: [tr("Busca por nome", "Search by name")],
}
```

Adicione as capturas em `public/images/projects/meu-projeto/`. Para definir manualmente a ordem e textos alternativos específicos, inclua a propriedade abaixo no objeto. Essa lista substitui a detecção automática.

```ts
images: [
  { src: "/images/projects/meu-projeto/01.webp", alt: tr("Resultados da busca por nome", "Name search results") },
],
```

Use `vertical: true` para capturas de celular. Preencha `githubUrl` ou `demoUrl` somente com URLs públicas válidas, incluindo o protocolo. Omita campos sem destino.

## Edição de conteúdo e idiomas

- Altere nome, apresentação, resumo, biografia, redes e contato em `src/data/profile.ts`. Revise também o título, a descrição e o JSON-LD em `index.html` ao alterar a identidade.
- Edite curso, período, datas e áreas em `education.ts`. Ao avançar de período, atualize também a apresentação em `profile.ts`.
- Inclua cargos e atividades em `experience.ts`. As descrições e contribuições de cada projeto ficam em `projects.ts`.
- Edite `mainSkills` e `groups` em `skills.ts`. Registre ícones adicionais no mapa `icons` em `Common.tsx`. Um símbolo de código atende nomes sem ícone específico.
- Use `tr("Português", "English")` nos dados. Os textos de interface e nomes de seções ficam em `src/data/ui.ts`. O seletor grava o idioma na chave `language` do localStorage.

## Cenário espacial

O fundo estrelado está em `public/images/sky.webp`. O componente `Space.tsx` exibe a foto estática ou as iniciais. Ajuste o enquadramento em `.face` no CSS. As transições de interface respeitam a preferência do sistema por movimento reduzido.

## Qualidade e produção

```sh
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
```

O Playwright inicia o Vite na porta 5181. Os testes usam imagens locais injetadas no navegador de teste para exercitar o carrossel sem publicar capturas de exemplo. Em Linux sem Google Chrome, execute `npx playwright install chromium` e depois `PW_CHROMIUM=1 npm test`. Use `npm run format` para formatar os fontes. O build verifica os tipos e grava os arquivos em `dist/`. O preview serve essa pasta localmente.

## Vercel e domínio

1. Envie o código para um repositório de sua escolha e importe-o na Vercel.
2. Use a raiz deste repositório, preset Vite, instalação com `npm ci`, build com `npm run build` e saída `dist`.
3. Revise a prévia e publique quando desejar. As seções usam fragmentos de URL, dispensando regras de reescrita e servidor Node em produção.
4. Quando tiver o domínio, defina `VITE_SITE_URL` com a origem HTTPS completa nas variáveis de produção e gere outro deploy. A configuração gera `sitemap.xml`, a URL canônica, `og:url` e URLs absolutas para a imagem social. Sem essa variável, a imagem tem caminho relativo à raiz e alguns serviços de compartilhamento podem não exibi-la.
5. Confira `/robots.txt`, `/sitemap.xml`, o cartão social em `/images/og/portfolio.png` e os links externos. Para trocar a arte de compartilhamento, substitua o PNG de 1200 × 630 pixels. Use HTTPS para a cópia via área de transferência.
