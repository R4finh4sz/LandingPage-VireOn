# Vireon

Landing page em React e Vite, com Tailwind CSS e ícones Lucide.

## Desenvolvimento

Requer Node.js e npm.

```sh
npm ci
npm run dev
```

`npm run build` gera a versão de produção em `dist/`. `npm run preview` permite conferir essa versão localmente.

## Organização

- `src/App.jsx`: composição e ordem das seções da página.
- `src/components/`: navegação, seções e rodapé. `ui.jsx` reúne os elementos visuais compartilhados.
- `src/lib/branding.js`: cores da marca, número de contato e montagem do link do WhatsApp.
- `src/validation/contactForm.js`: validação dos dados e formatação do telefone.
- `src/index.css`: fontes, estilos globais e animações.
- `index.html`: idioma, título e descrição da página.

Mantenha os textos de cada seção no próprio componente. Estilos usados por toda a página ficam no CSS global; cores e contato ficam em `branding.js`.

## Linguagem visual

Tema escuro com aparência técnica: fundo `ink`, linhas finas (`edge`), cantos retos e um único azul de destaque (`accent`), com ciano (`signal`) só como sinal de estado ou de foco. Evite gradientes de fundo, cards arredondados e ícones em fundo pastel. Cores e fontes estão no `tailwind.config.js`; `src/lib/branding.js` repete só as cores usadas no canvas.

## Interações

Todas ficam em `src/components/ui.jsx` (e `NetworkCanvas.jsx` no hero) e respeitam `prefers-reduced-motion` e dispositivos sem mouse:

- `Reveal`: entrada ao rolar. `Scramble`: texto que decodifica. `Magnetic`/`Cta`: botão atraído pelo cursor.
- `Spotlight`: brilho e borda que seguem o cursor; com `tilt`, inclina o card em 3D.
- `CursorGlow`: halo de luz que segue o cursor. `NetworkCanvas`: rede de nós que reage ao mouse e pausa fora da tela.
- Hero: terminal que digita o diagnóstico (ilustrativo). Processo: linha do tempo ligada à rolagem. Rotina: interruptor "Hoje / Com a Vireon".

## Espaçamento

- Contêiner `WRAP` (`ui.jsx`): até 1280 px, margens laterais de 24 px no celular e 48 px a partir de 768 px.
- Seções: `py-20` no celular e `py-28` no desktop. Seções alternam entre `ink` e `panel`, separadas por linha `edge`.
- Cabeçalho de seção (`SectionHeader`): índice técnico, título à esquerda e texto à direita; 48 px abaixo no celular e 64 px no desktop.
- Barra de navegação fixa de 72 px; links internos reservam 72 px (`scroll-margin-top`).

## Tipografia

- Space Grotesk para títulos, IBM Plex Sans para textos e JetBrains Mono para rótulos, navegação e botões (sempre em caixa alta, com `tracking` aberto).
- Texto de leitura e campos: `text-base` (16 px) ou maior. Rótulos mono, categorias e mensagens auxiliares: `text-sm` (14 px). Nada abaixo disso.
- Títulos de seção: 30 px no celular, 36 px a partir de 640 px e 48 px a partir de 768 px. Títulos de item: `text-xl`.
- O menu completo aparece a partir de 1024 px; abaixo disso, menu em tela cheia.

## Conteúdo e contato

O formulário valida os dados e prepara uma mensagem no WhatsApp. O visitante precisa enviar a mensagem por lá para concluir o contato.

As fontes são carregadas pelo Google Fonts, com fonte local de fallback. Os indicadores de resultados exibidos na página precisam ser sustentados por dados reais antes da publicação.
