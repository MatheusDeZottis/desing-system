// src/storybook/pages/home/atomic-presentation.stories.ts
import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta = {
  title: 'Pages/Atomic/Apresentação (Docs)',
  parameters: {
    layout: 'fullscreen',
    options: { showPanel: false },
    docs: { source: { state: 'none' } }
  },
};
export default meta;
type Story = StoryObj;

// Utilitário: story "vazia" (somente docs).
const emptyRender = () => ({ template: '<div></div>' });

export const VisaoGeral: Story = {
  name: 'Visão Geral',
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
# Home — Documentação de Arquitetura (Atomic)
Esta página documenta os blocos da **home** e como eles se encaixam na metodologia **Atomic Design**.

**Seções do HTML:** Topbar, Hero, "O que é", Pilares, Vantagens, Desvantagens, Matriz de decisão, Anti-patterns, FAQ e Footer.

**Padrões gerais**
- **Tailwind v4**: utilitários para layout/cores; evitar CSS acidental.
- **Semântica**: \`<header>\`, \`<nav>\`, \`<section>\`, \`<footer>\` com \`id\` para deep-link (\`#o-que-e\`, \`#pilares\`, ...).
- **A11y**: contraste AA, foco visível, navegação por teclado, links com texto descritivo.
- **Atomic mapping**: 
  - Átomos: botões/links/badges/ícones.
  - Moléculas: cartões KPI, cartão de “vantagem/desvantagem”.
  - Organismos: Navbar, Hero, Grid de Pilares, Grid de Vantagens/Desvantagens, FAQ.
  - Template: estrutura de página (container + seções).
  - Página: Home (instância real).
`
      }
    }
  }
};

export const Topbar: Story = {
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Topbar (\`<nav>\`)
**Objetivo:** Navegação âncora para as seções da mesma página; call-to-action “Adotar agora”.

**Atomic:** *Organism* (compõe links [átomos] + container + CTA [átomo]).

**UX:**
- Links âncora: \`#o-que-e\`, \`#pilares\`, \`#vantagens\`, \`#desvantagens\`, \`#matriz\`, \`#anti\`, \`#faq\`.
- CTA destacado (gradiente) no canto direito.
- Em \`md\+\` mostra menu; em mobile manter acessível (considerar menu colapsável no futuro).

**A11y:**
- \`<nav aria-label="Navegação principal">\` (pode ser adicionado).
- Foco visível nos links; texto do link descreve destino.
- Contraste do gradiente e dos links ≥ AA.

**Critérios de aceite:**
- Sticky + blur funcionando.
- Todos os links navegam para IDs existentes.
- CTA claramente distinguível.
`
      }
    }
  }
};

export const Hero: Story = {
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Hero (\`<header id="top">\`)
**Objetivo:** Mensagem central e KPIs de impacto.

**Atomic:** *Organism* (título, subtítulo, CTAs [átomos] + cartões KPI [moléculas]).

**Conteúdo:**
- Headline com destaques por gradiente.
- Subtítulo: benefício resumido.
- Dois CTAs: “Ver estrutura” (linka \`#pilares\`) e “Entender ROI” (\`#vantagens\`).
- KPIs em grid 2x2 (\`+3.1x\`, \`-42%\`, \`A+\`, “↓ retrabalho”).

**A11y:**
- Hierarquia: \`<h1>\` único na página.
- CTAs com \`aria-label\` se necessário.
- Imagens decorativas com \`aria-hidden="true"\`.

**Aceite:**
- Responsivo até mobile, sem quebra de linha no título em telas comuns.
- KPIs alinhados e legíveis.
`
      }
    }
  }
};

export const OQueE: Story = {
  name: '“O que é”',
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## “O que é” (\`<section id="o-que-e">\`)
**Objetivo:** Definir Atomic e mostrar árvore de pastas sugerida.

**Atomic:** mistura de *molecules* (cards informativos) dentro de um *organism* (conteúdo + code block).

**Conteúdo:**
- Definição curta e diagrama de pastas.
- Dois cartões laterais: *Mindset* e *Entrega*.

**A11y & DX:**
- \`<pre>\` com rolagem horizontal; fonte monoespaçada.
- Evitar overflow em telas estreitas.

**Aceite:**
- Highlight visual do bloco com borda/blur conforme HTML.
- Pre legível e não estoura container.
`
      }
    }
  }
};

export const Pilares: Story = {
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Pilares (\`<section id="pilares">\`)
**Objetivo:** Explicar os 5 níveis: Átomos, Moléculas, Organismos, Templates, Páginas.

**Atomic:** *Organism* (grid de 5 cartões = *molecules*).

**Conteúdo:**
- Cada card: ícone/letra, título e descrição.
- Grid responsivo: \`md:grid-cols-3\`, \`lg:grid-cols-5\`.

**A11y:**
- Títulos com \`<h3>\`.
- Cartões acessíveis ao teclado (se clicáveis futuramente).

**Aceite:**
- Animação leve (\`hover:-translate-y-1\`) aplicada.
- Borda/elevação consistente com Tailwind.
`
      }
    }
  }
};

export const Vantagens: Story = {
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Vantagens (\`<section id="vantagens">\`)
**Objetivo:** Justificar adoção (reuso, consistência, testabilidade, paralelismo, docs, DX).

**Atomic:** *Organism* com múltiplos cards (*molecules*).

**Aceite:**
- 6 cartões distribuídos em 2–3 colunas responsivas.
- Texto conciso (<= 2 linhas de título, parágrafo curto).
`
      }
    }
  }
};

export const Desvantagens: Story = {
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Desvantagens (\`<section id="desvantagens">\`)
**Objetivo:** Expor trade-offs reais (overhead, granularidade, desvio, onboarding, alinhamento, fit).

**Atomic:** *Organism* (cards de risco).

**Aceite:**
- Lista completa dos 6 riscos.
- Linguagem clara e pragmática (sem jargão excessivo).
`
      }
    }
  }
};

export const MatrizDecisao: Story = {
  name: 'Matriz de decisão',
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Matriz de decisão (\`<section id="matriz">\`)
**Objetivo:** Guiar “quando adotar”.

**Atomic:** *Organism* (grade de critérios = *molecules*).

**Conteúdo:**
- 4 blocos com \`Cenário\`, rótulo e recomendação (Indicado/Talvez/Desaconselhado).

**Aceite:**
- Divisores visuais (\`divide-x\`) ativos em telas \`md+\`.
- Texto legível e contraste mantido no fundo escuro.
`
      }
    }
  }
};

export const AntiPatterns: Story = {
  name: 'Anti-patterns',
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Anti-patterns (\`<section id="anti">\`)
**Objetivo:** Lista de “não faça”.

**Atomic:** *Organism* (cards descritivos).

**Itens chave:**
- Moléculas *stateful* demais.
- Forks de átomos.
- Naming ambíguo.
- Ignorar tokens.

**Aceite:**
- 2 colunas em \`md\`, cartões com título/descrição.
`
      }
    }
  }
};

export const FAQ: Story = {
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## FAQ (\`<section id="faq">\`)
**Objetivo:** Responder objeções executivas (escala, início, ROI, Tailwind).

**Atomic:** *Organism* (blocos de pergunta/resposta = *molecules*).

**A11y:**
- \`<h3>\` para perguntas.
- Texto curto; evitar parágrafos longos.

**Aceite:**
- 4 blocos renderizados, grid 2 colunas em \`md\`.
`
      }
    }
  }
};

export const Footer: Story = {
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Footer (\`<footer>\`)
**Objetivo:** Encerrar com borda superior e marca/ano.

**Atomic:** *Molecule* simples.

**Aceite:**
- Borda superior com \`border-white/10\`.
- Texto pequeno e centralizado.
`
      }
    }
  }
};

export const GuiaDeImplantacao: Story = {
  name: 'Guia de Implantação (resumo)',
  render: emptyRender,
  parameters: {
    docs: {
      description: {
        story: `
## Guia rápido (para o time)
- **Tokens primeiro**: cores, tipografia, espaçamento. Congele nomes.
- **Átomos essenciais**: Button, Link, Badge, Input, Price, Rating.
- **Moléculas core**: Card, InputGroup, ProductCard, QuantitySelector.
- **Organismos**: Header/Nav, ProductGrid, Filters, CheckoutForm.
- **Templates**: Layout base com slots (header, main, footer).
- **Páginas**: PLP, PDP, Cart, Checkout.
- **Storybook**: cada nível com stories + docs; usar controles para variantes.
- **A11y**: \`aria-label\`, foco visível, navegação por teclado, contrastes.
- **Métricas**: reuso, lead time, bugs visuais, retrabalho CSS.
`
      }
    }
  }
};
