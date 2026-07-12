# Radar Tech Brasil

Ferramenta de busca temática que reúne as notícias mais recentes dos principais
portais brasileiros de tecnologia em uma lista estruturada e ordenada por data.

**Aplicação:** [radar-tech-brasil.ravell.chatgpt.site](https://radar-tech-brasil.ravell.chatgpt.site)

## Recursos

- mais de 45 temáticas de tecnologia para seleção;
- busca adicional por palavra-chave;
- filtros de 24 horas, 7 dias e 30 dias;
- resultados ordenados do mais recente para o mais antigo;
- links diretos para os portais de origem;
- layout responsivo para computadores e celulares;
- estados de carregamento, erro e ausência de resultados.

As notícias são encontradas em fontes brasileiras como Canaltech, TecMundo,
Olhar Digital, Tecnoblog, Mundo Conectado, Adrenaline, Mobile Time, IT Forum,
MacMagazine, Meio Bit, Hardware.com.br e Baguete.

## Executar localmente

Requer Node.js 22.13 ou superior.

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
```

## Estrutura principal

- `app/page.tsx`: interface de seleção, busca e resultados;
- `app/api/noticias/route.ts`: consulta, filtragem e ordenação das notícias;
- `app/globals.css`: identidade visual e comportamento responsivo;
- `worker/index.ts`: entrada compatível com Cloudflare Workers/Vinext.

## Observação

O projeto reúne links e metadados públicos. O conteúdo integral das notícias
permanece nos respectivos portais de origem.
