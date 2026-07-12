export const runtime = "edge";

const THEME_TERMS: Record<string, { label: string; terms: string }> = {
  ia: { label: "Inteligência artificial", terms: '"inteligência artificial" OR IA OR ChatGPT OR Gemini' },
  ciberseguranca: { label: "Cibersegurança", terms: 'cibersegurança OR malware OR ransomware OR hacker' },
  startups: { label: "Startups", terms: 'startup OR venture capital OR unicórnio' },
  "big-techs": { label: "Big techs", terms: 'Google OR Apple OR Microsoft OR Meta OR Amazon' },
  chips: { label: "Chips e semicondutores", terms: 'chips OR semicondutores OR processadores' },
  "computacao-quantica": { label: "Computação quântica", terms: '"computação quântica" OR qubits' },
  smartphones: { label: "Smartphones", terms: 'smartphone OR Android OR iPhone OR celular' },
  computadores: { label: "Computadores e notebooks", terms: 'computador OR notebook OR PC OR Mac' },
  hardware: { label: "Hardware e componentes", terms: 'hardware OR GPU OR placa de vídeo OR processador' },
  gadgets: { label: "Gadgets", terms: 'gadget OR dispositivo tecnológico' },
  wearables: { label: "Wearables", terms: 'wearable OR smartwatch OR relógio inteligente' },
  "casa-inteligente": { label: "Casa inteligente", terms: '"casa inteligente" OR smart home' },
  iot: { label: "Internet das Coisas", terms: 'IoT OR "internet das coisas"' },
  drones: { label: "Drones", terms: 'drone OR drones' },
  "impressao-3d": { label: "Impressão 3D", terms: '"impressão 3D"' },
  software: { label: "Software e aplicativos", terms: 'software OR aplicativo OR app' },
  "open-source": { label: "Código aberto", terms: '"código aberto" OR "open source" OR Linux' },
  desenvolvimento: { label: "Programação e desenvolvimento", terms: 'programação OR desenvolvedores OR linguagem de programação' },
  "design-ux": { label: "Design e UX", terms: 'design digital OR UX OR interface' },
  produtividade: { label: "Produtividade digital", terms: 'produtividade OR ferramentas digitais' },
  dados: { label: "Dados e analytics", terms: 'dados OR analytics OR "big data"' },
  cloud: { label: "Computação em nuvem", terms: 'nuvem OR cloud OR data center' },
  redes: { label: "Redes e infraestrutura", terms: 'redes OR infraestrutura de TI OR Wi-Fi' },
  telecom: { label: "Telecom e 5G", terms: 'telecom OR 5G OR operadora' },
  internet: { label: "Internet e plataformas", terms: 'internet OR plataforma digital OR rede social' },
  blockchain: { label: "Blockchain e Web3", terms: 'blockchain OR Web3' },
  cripto: { label: "Criptomoedas", terms: 'criptomoeda OR bitcoin OR ethereum' },
  fintech: { label: "Fintech", terms: 'fintech OR banco digital OR Pix' },
  ecommerce: { label: "E-commerce", terms: 'e-commerce OR comércio eletrônico OR marketplace' },
  martech: { label: "Marketing e tecnologia", terms: 'martech OR marketing digital OR publicidade online' },
  carreira: { label: "Carreira e mercado de TI", terms: 'carreira em tecnologia OR empregos de TI OR profissionais de tecnologia' },
  games: { label: "Games e eSports", terms: 'games OR videogame OR eSports' },
  streaming: { label: "Streaming", terms: 'streaming OR Netflix OR Disney+ OR Spotify' },
  "vr-ar": { label: "Realidade virtual e aumentada", terms: '"realidade virtual" OR "realidade aumentada" OR headset' },
  robotica: { label: "Robótica e automação", terms: 'robótica OR robô OR automação' },
  ciencia: { label: "Ciência e pesquisa", terms: 'ciência OR pesquisa científica OR inovação' },
  espaco: { label: "Tecnologia espacial", terms: 'tecnologia espacial OR SpaceX OR satélite OR foguete' },
  mobilidade: { label: "Mobilidade e carros elétricos", terms: 'carro elétrico OR mobilidade OR veículo autônomo' },
  energia: { label: "Energia e cleantech", terms: 'energia limpa OR cleantech OR bateria' },
  sustentabilidade: { label: "Tecnologia sustentável", terms: 'tecnologia sustentável OR sustentabilidade digital' },
  edtech: { label: "Edtech", terms: 'edtech OR tecnologia na educação' },
  healthtech: { label: "Healthtech", terms: 'healthtech OR tecnologia na saúde' },
  agritech: { label: "Agritech", terms: 'agritech OR tecnologia no agronegócio' },
  govtech: { label: "Govtech", terms: 'govtech OR governo digital' },
  legaltech: { label: "Legaltech", terms: 'legaltech OR tecnologia jurídica' },
  privacidade: { label: "Privacidade e LGPD", terms: 'privacidade OR LGPD OR proteção de dados' },
  regulacao: { label: "Regulação e políticas digitais", terms: 'regulação de tecnologia OR marco legal OR política digital' },
  inclusao: { label: "Inclusão e acessibilidade", terms: 'acessibilidade digital OR inclusão digital' },
};

const PORTAL_GROUPS = [
  ["tecmundo.com.br", "canaltech.com.br", "olhardigital.com.br", "tecnoblog.net"],
  ["mundoconectado.com.br", "adrenaline.com.br", "mobiletime.com.br", "itforum.com.br"],
  ["macmagazine.com.br", "meiobit.com", "hardware.com.br", "baguete.com.br"],
];

const PORTAL_NAMES: Record<string, string> = {
  "TecMundo": "TecMundo",
  "Canaltech": "Canaltech",
  "Olhar Digital": "Olhar Digital",
  "Tecnoblog": "Tecnoblog",
  "Mundo Conectado": "Mundo Conectado",
  "Adrenaline": "Adrenaline",
  "Mobile Time": "Mobile Time",
  "IT Forum": "IT Forum",
  "MacMagazine": "MacMagazine",
  "Meio Bit": "Meio Bit",
  "Hardware.com.br": "Hardware.com.br",
  "Baguete": "Baguete",
};

function decodeEntities(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&#x([\da-f]+);/gi, (_, number) => String.fromCodePoint(parseInt(number, 16)))
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

function tag(item: string, name: string) {
  const match = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"));
  return match ? decodeEntities(match[1]).trim() : "";
}

function cleanText(value: string) {
  return decodeEntities(value.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function hash(value: string) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return (result >>> 0).toString(36);
}

function themeCandidates(id: string) {
  const config = THEME_TERMS[id];
  if (!config) return [];
  return config.terms
    .replace(/\bOR\b/g, "|")
    .replace(/["()]/g, "")
    .split("|")
    .map((term) => term.trim().toLocaleLowerCase("pt-BR"))
    .filter((term) => term.length > 1);
}

function containsTerm(text: string, term: string) {
  if (term.length > 3 || term.includes(" ")) return text.includes(term);
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}([^\\p{L}\\p{N}]|$)`, "iu").test(text);
}

function detectTheme(text: string, selected: string[]) {
  const normalized = text.toLocaleLowerCase("pt-BR");
  const match = selected.find((id) => themeCandidates(id).some((term) => containsTerm(normalized, term)));
  return match ? THEME_TERMS[match].label : (selected[0] && THEME_TERMS[selected[0]]?.label) || "Tecnologia";
}

function isRelevant(text: string, selected: string[], keyword: string) {
  const normalized = text.toLocaleLowerCase("pt-BR");
  if (keyword) return normalized.includes(keyword.toLocaleLowerCase("pt-BR"));
  if (selected.length > 18) return true;
  return selected.some((id) => themeCandidates(id).some((term) => containsTerm(normalized, term)));
}

function parseRss(xml: string, selected: string[], keyword: string) {
  return Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)).map((match) => {
    const item = match[1];
    const rawTitle = cleanText(tag(item, "title"));
    const sourceTag = cleanText(tag(item, "source"));
    const suffix = rawTitle.match(/\s+-\s+([^-]+)$/)?.[1]?.trim() || "";
    const source = PORTAL_NAMES[sourceTag] || PORTAL_NAMES[suffix] || sourceTag || suffix || "Portal brasileiro";
    const title = suffix && rawTitle.endsWith(` - ${suffix}`) ? rawTitle.slice(0, -(suffix.length + 3)).trim() : rawTitle;
    const description = cleanText(tag(item, "description"));
    const summaryCandidate = description.replace(rawTitle, "").replace(source, "").trim();
    const summary = summaryCandidate.length > 55 ? `${summaryCandidate.slice(0, 220).replace(/\s+\S*$/, "")}…` : "";
    const link = cleanText(tag(item, "link"));
    const publishedAt = cleanText(tag(item, "pubDate"));
    return {
      id: hash(`${link}-${title}`), title, link, source, publishedAt,
      summary, theme: detectTheme(`${title} ${description}`, selected),
      relevant: isRelevant(`${title} ${description}`, selected, keyword),
    };
  }).filter((article) => article.title && article.link && article.relevant && !Number.isNaN(new Date(article.publishedAt).getTime()))
    .map(({ relevant: _relevant, ...article }) => article);
}

async function fetchGoogleRss(query: string) {
  const url = new URL("https://news.google.com/rss/search");
  url.searchParams.set("q", query);
  url.searchParams.set("hl", "pt-BR");
  url.searchParams.set("gl", "BR");
  url.searchParams.set("ceid", "BR:pt-419");
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; RadarTechBrasil/1.0)" },
    cf: { cacheTtl: 600, cacheEverything: true },
  } as RequestInit & { cf: { cacheTtl: number; cacheEverything: boolean } });
  if (!response.ok) throw new Error(`Fonte indisponível (${response.status})`);
  return response.text();
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const selected = (url.searchParams.get("temas") || "").split(",").filter((id) => THEME_TERMS[id]);
  const keyword = (url.searchParams.get("q") || "").trim().slice(0, 80);
  const period = ["1d", "7d", "30d"].includes(url.searchParams.get("periodo") || "") ? url.searchParams.get("periodo")! : "7d";

  if (!selected.length && !keyword) {
    return Response.json({ error: "Selecione um tema ou informe uma palavra-chave." }, { status: 400 });
  }

  const chosen = selected;
  const topicQuery = keyword || (chosen.length > 10
    ? '(tecnologia OR inovação OR digital)'
    : (chosen.length ? `(${chosen.map((id) => THEME_TERMS[id].terms).join(" OR ")})` : "tecnologia"));
  const queries = PORTAL_GROUPS.map((domains) => `${topicQuery} (${domains.map((domain) => `site:${domain}`).join(" OR ")}) when:${period}`);

  try {
    const feeds = await Promise.allSettled(queries.map(fetchGoogleRss));
    const successful = feeds.filter((result): result is PromiseFulfilledResult<string> => result.status === "fulfilled");
    if (!successful.length) throw new Error("Os portais não responderam agora. Aguarde alguns instantes e tente novamente.");

    const unique = new Map<string, ReturnType<typeof parseRss>[number]>();
    successful.flatMap((result) => parseRss(result.value, chosen, keyword)).forEach((article) => {
      const key = article.title.toLocaleLowerCase("pt-BR").replace(/\W/g, "");
      if (!unique.has(key)) unique.set(key, article);
    });
    const articles = Array.from(unique.values())
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, 40);

    return Response.json({ articles, selectedCount: selected.length, searchedThemes: chosen.length }, {
      headers: { "Cache-Control": "public, max-age=300, s-maxage=600" },
    });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Não foi possível buscar as notícias." }, { status: 502 });
  }
}
