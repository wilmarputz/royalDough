# Contexto 2 — Estrutura de Tela (Arquitetura de Páginas & Componentes)

**Objetivo:** mapa de rotas, layout e decomposição em componentes reutilizáveis.

**Estilo Swiss Style:** grid rigoroso, tipografia bem definida, espaços em branco generosos, simetria e alinhamento.

**Rotas:**  
– `/` (Home)  
– `/menu` (categorias e itens; opcionalmente âncoras)  
– `/sabores-do-mes` (landing dinâmica)  
– `/sobre` (story + valores)  
– `/contacto` (mapa, horários, WhatsApp)  
– metapáginas: `/franchise`, `/ingredientes`, `/faq`  

**Layout base:** `RootLayout` com Header sticky (logo horizontal + nav + botão “Peça agora”), Footer com links e botões Uber/Glovo.  

**Home ordem de seções:**  
1. Hero (H1 + CTAs Uber/Glovo)  
2. Why Royal Dough (4 cartões)  
3. Categorias (Doughs, Bombs, Boxes, Balls)  
4. Sabores do Mês  
5. Reviews  
6. Sobre  
7. Localização/Contacto  

**Componentes:** Header, Footer, Hero, CTAGroup, FeatureCard, CategoryCard, ProductCard, ReviewCarousel, MonthFlavorBanner, MapBlock, SocialBar, SectionHeading.  

**Dados externos:** arquivo `delivery.json` com links oficiais de Uber/Glovo (Lisboa).  

**Acessibilidade/SEO de estrutura:** H1 único por página, H2 por seção, breadcrumbs quando aplicável, `aria-labels` nos CTAs.  

**Critérios de aceite:** Lighthouse ≥90 em todas as categorias; CLS < 0.1; TTI < 2.5s em 4G.
