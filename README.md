<div align="center">
  <img src="./public/banner-logo.png" alt="Logo Academia Ultra Fitness NS" width="150" />

  <h1>Academia Ultra Fitness NS</h1>

  <p>
    Website institucional moderno, responsivo e endurecido em segurança e privacidade para a
    <strong>Academia Ultra Fitness NS</strong> (Nova Serrana — MG).
  </p>

  <p>
    <a href="https://www.ultrafitnessns.com.br/" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/Acessar_Site_Ao_Vivo-www.ultrafitnessns.com.br-FF6300?style=for-the-badge&logo=vercel&logoColor=white" alt="Acessar Site Oficial Academia Ultra Fitness NS" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Bootstrap_CSS-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white" alt="Bootstrap 5 CSS" />
    <img src="https://img.shields.io/badge/Oxlint-112_regras-FF6300?style=flat-square" alt="Oxlint" />
    <img src="https://img.shields.io/badge/Security-CSP_%2B_SRI-16A34A?style=flat-square" alt="CSP + SRI" />
  </p>
</div>

---

## Sobre o Projeto

Landing page institucional desenvolvida sob medida para apresentar a estrutura, os planos, os horários de funcionamento e a localização da **Academia Ultra Fitness NS**.

O projeto foi construído priorizando **identidade visual fiel à marca**, **experiência mobile-first**, **acessibilidade (WCAG)** e **defesa em profundidade (segurança e privacidade desde o build até a hospedagem)**.

---

## Funcionalidades Implementadas

- **Navegação fixa e responsiva (React puro):** menu mobile controlado por estado nativo (`useState`), com fechamento automático ao clicar nos links ou pressionar `Esc` — eliminando a dependência de `bootstrap.bundle.min.js`.
- **Hero em tríptico diagonal:** composição com três fotografias reais da academia, logo oficial centralizada, etiqueta de localização, CTAs principais (`Conhecer Planos` e `Horários e Endereço`) e faixa de destaques.
- **Carrossel de Estrutura + Lightbox (`src/components/GaleriaCarrossel.jsx`):**
  - Galeria responsiva com **8 ambientes reais** (salão principal, esteiras Movement, spinning, crossover, inferiores, superiores, área de força e recepção).
  - Exibe **3 cards** no desktop, **2** no tablet e **1 com arraste nativo (`scroll-snap`)** no mobile.
  - Navegação por setas, indicadores, teclado (`←` / `→`), reprodução automática com pausa ao interagir (respeitando `prefers-reduced-motion`) e modal de visualização ampliada (lightbox).
- **Tabela de Planos (`Diária`, `Mensal 3x`, `Mensal Todos os Dias`, `Trimestral`, `Semestral` e `Anual`):** ordenação progressiva com tipografia tabular (`tabular-nums`), indicação clara de valores no cartão, Pix e dinheiro, e destaque visual para o plano **Anual**.
- **Contato Direto:** seção dedicada com CTAs para atendimento via **WhatsApp (`(37) 99100-2326`)** e **Instagram (`@ultrafitnessns`)**.
- **Localização e Horários:** card estruturado com horários completos, botão direto para traçar rotas no Google Maps e mapa interativo incorporado em `iframe` isolado.
- **Rodapé Institucional:** identidade da marca, navegação rápida e direitos autorais.

---

## Identidade Visual e Acessibilidade

- **Paleta extraída da logo oficial:** laranja `#FF6300` combinado com preto grafite `#0F0F12` e variações de alto contraste (`#DC4F00` em botões e `#B84300` sobre fundos claros) para legibilidade WCAG.
- **Tipografia hospedada localmente (`@fontsource`):** `Barlow Condensed` (títulos em caixa alta) e `Montserrat` (corpo de texto), mantendo o visual da marca com zero requisições a servidores de fontes externos.
- **Acessibilidade:** foco visível para teclado (`:focus-visible`), atributos semânticos e ARIA (`role="region"`, `aria-modal`, `aria-expanded`, `aria-label`), alvos de toque mínimos (`>= 44px`) e suporte a `prefers-reduced-motion`.

---

## Segurança e Privacidade

O projeto aplica práticas rigorosas de hardening para hospedagem estática em produção:

| Camada | Implementação |
| --- | --- |
| **Content Security Policy (CSP)** | Política *zero-trust* (`default-src 'none'`, `script-src 'self'`, `style-src 'self'`, `font-src 'self'`, `worker-src 'none'`, `object-src 'none'`, `frame-ancestors 'none'`) sem `'unsafe-inline'` ou `'unsafe-eval'`, restringindo `frame-src` estritamente a `https://www.google.com/maps/embed`. |
| **Subresource Integrity (SRI)** | Plugin customizado em `vite.config.js` que calcula e injeta hashes **SHA-384** (`integrity="sha384-..."`) nos bundles `.js` e `.css` de produção. |
| **Cabeçalhos HTTP de Produção** | Configurados em `vercel.json`, `public/_headers` (Cloudflare Pages / Netlify) e `vite.config.js`: `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `Origin-Agent-Cluster` e `Cache-Control` seguro. |
| **Privacidade / LGPD** | Fontes 100% locais (zero chamadas ao Google Fonts), imagens sanitizadas (sem EXIF/GPS/XMP e sem bytes excedentes), fotos selecionadas sem exposição de rostos de alunos e links externos com `rel="noopener noreferrer"` + `referrerPolicy="no-referrer"`. |
| **Proteção contra URLs e Iframes** | Validação estrita de protocolo `https:`, domínio e caminho em `src/data/academia.js`; `sandbox` no `iframe` do Google Maps; zero leituras de query/hash para o DOM. |
| **Supply-Chain & Análise Estática** | `.npmrc` com `ignore-scripts=true` (impede scripts automáticos de pacotes na instalação), `build.sourcemap: false`, `.oxlintrc.json` com regras de segurança (`no-eval`, `no-new-func`, `react/no-danger`, `react/jsx-no-target-blank`, `react/iframe-missing-sandbox`), `public/.well-known/security.txt` (RFC 9116) e `npm audit` com **0 vulnerabilidades**. |

---

## Tecnologias Utilizadas

- **[React 19](https://react.dev/)** — Interface declarativa baseada em componentes.
- **[Vite 8](https://vite.dev/)** — Empacotamento rápido com plugin customizado de CSP e SRI.
- **[Bootstrap 5 (apenas CSS)](https://getbootstrap.com/)** — Sistema de grid e utilitários responsivos sem overhead de JS.
- **[@fontsource](https://fontsource.org/)** — Fontes `Barlow Condensed` e `Montserrat` servidas localmente.
- **[Oxlint](https://oxc.rs/)** — Linter ultrarrápido com regras de React e segurança.

---

## Estrutura do Projeto

```text
ultrafitnessns-website/
├── public/
│   ├── .well-known/
│   │   └── security.txt          # Contato padronizado de segurança (RFC 9116)
│   ├── galeria/                  # 8 fotos sanitizadas da estrutura da academia
│   ├── _headers                  # Cabeçalhos HTTP (Cloudflare Pages / Netlify)
│   ├── banner-1.jpg              # Banner principal (esquerda)
│   ├── banner-2.jpg              # Banner principal (centro)
│   ├── banner-3.jpg              # Banner principal (direita)
│   └── banner-logo.png           # Logo oficial e favicon
├── src/
│   ├── components/
│   │   └── GaleriaCarrossel.jsx  # Carrossel responsivo e modal lightbox
│   ├── data/
│   │   └── academia.js           # URLs validadas, planos e metadados da galeria
│   ├── App.css                   # Tokens de marca, layout e responsividade
│   ├── App.jsx                   # Composição principal da landing page
│   ├── index.css                 # Reset global e acessibilidade de movimento
│   └── main.jsx                  # Entry point e importação das fontes locais
├── .gitignore
├── .npmrc                        # Proteção contra scripts maliciosos no npm
├── .oxlintrc.json                # Regras de lint e segurança estática
├── index.html
├── package.json
├── vercel.json                   # Cabeçalhos HTTP e rotas para deploy na Vercel
└── vite.config.js                # Build hardening, CSP de produção e hashes SRI
```

---

## Como Executar Localmente

### Pré-requisitos
- **Node.js** `>= 20` e **npm**

### Passo a passo

```bash
# 1. Clonar o repositório
git clone https://github.com/CauanMoronhe/ultrafitnessns-website.git
cd ultrafitnessns-website

# 2. Instalar dependências
npm install

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local do Vite com HMR |
| `npm run lint` | Executa o Oxlint com regras de qualidade e segurança |
| `npm run build` | Gera o build otimizado em `dist/` com CSP e hashes SRI |
| `npm run preview` | Pré-visualiza o build de produção localmente com cabeçalhos de segurança |

---

## Deploy

O site está publicado em produção em **[www.ultrafitnessns.com.br](https://www.ultrafitnessns.com.br/)**, hospedado na Vercel com cabeçalhos de segurança pré-configurados:
- **Vercel:** configuração automática via `vercel.json` (build `npm run build`, saída `dist`).
- **Cloudflare Pages / Netlify:** cabeçalhos aplicados automaticamente via `public/_headers`.

---

## Autor

Desenvolvido por **Cauan Moronhe** — [GitHub](https://github.com/CauanMoronhe)
