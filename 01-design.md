# Contexto 1 — Design (UI Kit + Direção de Arte)

**Objetivo:** definir identidade visual, tokens e padrões de componentes para manter consistência e apetite visual.

**Estilo geral:** Swiss Style (tipografia limpa, grid rigoroso, uso forte de branco/negativo, alinhamento preciso). A marca deve transmitir refinamento (Royal) mas com frescor divertido (donuts coloridos).

**Direção de Arte:**  
– Estrutura grid modular suíço (colunas, alinhamento tipográfico rígido).  
– Contraste entre tipografia bold (Poppins/Nunito) e espaços em branco generosos.  
– Uso de cores como acentos (rosa, amarelo, pistácio), mas base limpa (branco, creme).  
– Hierarquia visual clara: títulos grandes, subtítulos médios, corpo discreto.  

**Paleta (tokens):**  
– `--pink-600:#F54C8D`, `--pink-500:#FF6FA7`, `--pink-100:#FFE3EF`  
– `--yellow-500:#FFD66C`, `--yellow-600:#F8C447`  
– `--choco-700:#4A2E2A`, `--pistachio-500:#7BBF6A`  
– `--cream-50:#FFF7F0`, `--white:#FFFFFF`, `--black:#121212`  

**Tipografia:**  
– Títulos: família “Poppins” (700/800) ou “Nunito” 800 (rounded).  
– Texto: “Inter”/“Nunito” 400–600.  
– Escala: h1 44/52, h2 32/40, h3 24/32, body 16/24, small 14/20.  

**Componentes base:** Header sticky com logo horizontal, Nav desktop clara + menu mobile; Hero com foto grande + 2 CTAs (Uber/Glovo); Cards de produto; Carrossel de reviews; Grid de categorias; Seção “Sabores do Mês”; Mapa/Local; Footer limpo.  

**Acessibilidade:** contraste mínimo AA, foco visível, alt text descritivo, ordem lógica de headings.  

**Animações:** micro-interações com **Framer Motion** (fade/scale suave ≤ 150ms). Nada chamativo demais.  

**Entregáveis:** tokens (CSS variables), classes utilitárias (Tailwind), variantes de botão, cards, badges “Novidade do mês”, seção de destaque com bordas orgânicas.
