# VII — Vinicius Xavier | Creative Developer Portfolio

Portfólio one-page de **Vinicius Xavier (VII)**: desenvolvedor front-end, UI/UX designer e web designer.
Experiência imersiva com scroll narrativo, túnel 3D de projetos, tipografia cinética e identidade autoral.

## Objetivo
Demonstrar na prática front-end, UI/UX, web design e motion design, com performance e acessibilidade.

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (tokens em `src/styles/index.css`)
- Motion for React (`motion/react`): animações de interface e scroll-driven
- GSAP + ScrollTrigger: túnel 3D pinado e controlado pela rolagem
- Lenis: smooth scroll integrado ao ScrollTrigger
- Lucide React: ícones
- Fontes (self-hosted via Fontsource): Bricolage Grotesque (display), Geist (texto), Geist Mono (técnico)

Three.js não foi usado: o túnel de projetos é CSS 3D com transform/opacity, e o fundo é CSS + SVG + Canvas 2D, mais leve.

## Funcionalidades
- Hero com tipografia cinética sobre o fundo animado; a assinatura VII vive no logo, no contato e no rodapé
- Sobre com texto aceso palavra a palavra pelo scroll
- Competências em faixas tipográficas que correm com a rolagem
- Projetos: túnel 3D no desktop; composição editorial vertical no mobile/tablet e com `prefers-reduced-motion`
- Header com indicador de seção ativa, disponibilidade e menu mobile; barra de progresso do scroll
- Acessibilidade: HTML semântico, skip link, foco visível, `prefers-reduced-motion`
- SEO: title, description, canonical, Open Graph, Twitter Cards, JSON-LD, sitemap, robots

## Estrutura
```
src/
├── components/ (animations, layout, navigation, projects, ui)
├── sections/   (Hero, About, Skills, Projects, Contact)
├── data/       (site.ts, projects.ts, skills.ts)  ← edite aqui
├── hooks/  lib/  styles/  types/
```

## Fundo e interação
- **Fundo (`src/components/background/Backdrop.tsx`)**: um único canvas WebGL2 com um fragment shader. Gradiente, luz difusa, linhas de profundidade e grão saem do mesmo campo de ruído (fbm 3D com o tempo como terceira dimensão e domain warping). O tempo só avança. Há teto de luminância no fim do shader, o que garante contraste do texto. Sem WebGL2, fica um gradiente CSS escuro.
- **Loop único (`src/lib/frame.ts`)**: reaproveita o ticker do GSAP (um só `requestAnimationFrame`). Pausa com a aba oculta e retoma sem salto de tempo; a qualidade desce sozinha se a máquina ficar lenta.
- **Cursor (`src/lib/pointer.ts`, `src/lib/magnet.ts`)**: módulo central, só para mouse com `(hover: hover) and (pointer: fine)` e sem `prefers-reduced-motion`. Alimenta o fundo e o efeito magnético de links e botões (`useMagnetic`, `MagneticAnchor`).
- **Parâmetros (`src/lib/config.ts`)**: opacidade e teto do fundo, velocidades, raio e força do cursor, lerp, qualidade e magnetismo.
- **Camadas**: fundo fixo em `z-index: 0` sem eventos; todo o conteúdo em `.app-layer` (`z-index: 1`, `isolation: isolate`). Nenhum efeito fica por cima do texto.
- **Tradução PT → EN (`src/lib/translate.ts`, `LanguageSwitch.tsx`)**: Google Website Translator oficial, carregado só quando se escolhe EN (ou se o cookie `googtrans` já indica EN). Seletor próprio na navbar e no menu; o widget do Google fica fora da tela. O português é o idioma original e não há versão de URL em inglês. A qualidade é a da tradução automática do Google.
- **Só em desenvolvimento** (`npm run dev`): `?motion` força o modo animado; `?pointer` força "ponteiro fino" para testar o cursor sem mouse real. Ambos somem do build.

## Configuração pendente
- **Links do GitHub dos projetos**: `src/data/projects.ts` (constante `REPO` ou por projeto). Adicione `liveUrl` para exibir o botão Live demo.
- **Redes sociais e e-mail**: `src/data/site.ts` (`socials`). Enquanto o `href` for `"#"` o item não aparece no site (header, contato e rodapé), e sem e-mail o botão "Vamos conversar" do contato também some.
- **URL do site**: substitua `https://www.example.com` em `index.html`, `public/sitemap.xml` e `public/robots.txt`.
- **Imagem Open Graph**: adicione `public/og-image.png` (1200×630).
- **Pré-visualizações dos projetos**: as áreas de imagem estão vazias. Para preencher, informe o campo `image` de cada projeto em `src/data/projects.ts`.

## Execução
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção
npm run preview  # servir o build
```
Em desenvolvimento, `?motion` na URL força o modo animado mesmo com `prefers-reduced-motion` ativo (apenas para testes).

## Créditos
Fontes sob licença OFL via Fontsource. Todos os gráficos são autorais (SVG/CSS/Canvas). Inspiração conceitual: Vesper portfolio (3D scroll tunnel).
