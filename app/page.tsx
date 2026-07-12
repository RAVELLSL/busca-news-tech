"use client";

import { FormEvent, useMemo, useState } from "react";

type Theme = { id: string; label: string; group: string };
type Article = {
  id: string;
  title: string;
  link: string;
  source: string;
  publishedAt: string;
  summary: string;
  theme: string;
};

const THEMES: Theme[] = [
  { id: "ia", label: "Inteligência artificial", group: "Em alta" },
  { id: "ciberseguranca", label: "Cibersegurança", group: "Em alta" },
  { id: "startups", label: "Startups", group: "Em alta" },
  { id: "big-techs", label: "Big techs", group: "Em alta" },
  { id: "chips", label: "Chips e semicondutores", group: "Em alta" },
  { id: "computacao-quantica", label: "Computação quântica", group: "Em alta" },
  { id: "smartphones", label: "Smartphones", group: "Dispositivos" },
  { id: "computadores", label: "Computadores e notebooks", group: "Dispositivos" },
  { id: "hardware", label: "Hardware e componentes", group: "Dispositivos" },
  { id: "gadgets", label: "Gadgets", group: "Dispositivos" },
  { id: "wearables", label: "Wearables", group: "Dispositivos" },
  { id: "casa-inteligente", label: "Casa inteligente", group: "Dispositivos" },
  { id: "iot", label: "Internet das Coisas", group: "Dispositivos" },
  { id: "drones", label: "Drones", group: "Dispositivos" },
  { id: "impressao-3d", label: "Impressão 3D", group: "Dispositivos" },
  { id: "software", label: "Software e aplicativos", group: "Software" },
  { id: "open-source", label: "Código aberto", group: "Software" },
  { id: "desenvolvimento", label: "Programação e desenvolvimento", group: "Software" },
  { id: "design-ux", label: "Design e UX", group: "Software" },
  { id: "produtividade", label: "Produtividade digital", group: "Software" },
  { id: "dados", label: "Dados e analytics", group: "Infraestrutura" },
  { id: "cloud", label: "Computação em nuvem", group: "Infraestrutura" },
  { id: "redes", label: "Redes e infraestrutura", group: "Infraestrutura" },
  { id: "telecom", label: "Telecom e 5G", group: "Infraestrutura" },
  { id: "internet", label: "Internet e plataformas", group: "Infraestrutura" },
  { id: "blockchain", label: "Blockchain e Web3", group: "Negócios" },
  { id: "cripto", label: "Criptomoedas", group: "Negócios" },
  { id: "fintech", label: "Fintech", group: "Negócios" },
  { id: "ecommerce", label: "E-commerce", group: "Negócios" },
  { id: "martech", label: "Marketing e tecnologia", group: "Negócios" },
  { id: "carreira", label: "Carreira e mercado de TI", group: "Negócios" },
  { id: "games", label: "Games e eSports", group: "Entretenimento" },
  { id: "streaming", label: "Streaming", group: "Entretenimento" },
  { id: "vr-ar", label: "Realidade virtual e aumentada", group: "Entretenimento" },
  { id: "robotica", label: "Robótica e automação", group: "Futuro" },
  { id: "ciencia", label: "Ciência e pesquisa", group: "Futuro" },
  { id: "espaco", label: "Tecnologia espacial", group: "Futuro" },
  { id: "mobilidade", label: "Mobilidade e carros elétricos", group: "Futuro" },
  { id: "energia", label: "Energia e cleantech", group: "Futuro" },
  { id: "sustentabilidade", label: "Tecnologia sustentável", group: "Futuro" },
  { id: "edtech", label: "Edtech", group: "Setores" },
  { id: "healthtech", label: "Healthtech", group: "Setores" },
  { id: "agritech", label: "Agritech", group: "Setores" },
  { id: "govtech", label: "Govtech", group: "Setores" },
  { id: "legaltech", label: "Legaltech", group: "Setores" },
  { id: "privacidade", label: "Privacidade e LGPD", group: "Sociedade" },
  { id: "regulacao", label: "Regulação e políticas digitais", group: "Sociedade" },
  { id: "inclusao", label: "Inclusão e acessibilidade", group: "Sociedade" },
];

const GROUPS = Array.from(new Set(THEMES.map((theme) => theme.group)));
const DEFAULT_SELECTION = ["ia", "ciberseguranca", "smartphones"];

function relativeDate(value: string) {
  const date = new Date(value);
  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const formatter = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });
  if (Math.abs(seconds) < 3600) return formatter.format(Math.round(seconds / 60), "minute");
  if (Math.abs(seconds) < 86400) return formatter.format(Math.round(seconds / 3600), "hour");
  return formatter.format(Math.round(seconds / 86400), "day");
}

export default function Home() {
  const [selected, setSelected] = useState<string[]>(DEFAULT_SELECTION);
  const [period, setPeriod] = useState("7d");
  const [keyword, setKeyword] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");

  const selectedLabels = useMemo(
    () => THEMES.filter((theme) => selected.includes(theme.id)).map((theme) => theme.label),
    [selected],
  );

  function toggleTheme(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  async function search(event?: FormEvent) {
    event?.preventDefault();
    if (!selected.length && !keyword.trim()) {
      setError("Selecione ao menos um tema ou digite uma palavra-chave.");
      return;
    }

    setLoading(true);
    setError("");
    setSearched(true);
    try {
      const params = new URLSearchParams({
        temas: selected.join(","),
        periodo: period,
        q: keyword.trim(),
      });
      const response = await fetch(`/api/noticias?${params.toString()}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Não foi possível concluir a busca.");
      setArticles(payload.articles || []);
      setLastUpdated(new Date().toISOString());
    } catch (searchError) {
      setArticles([]);
      setError(searchError instanceof Error ? searchError.message : "A busca falhou. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Radar Tech Brasil — início">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>Radar Tech <b>Brasil</b></span>
        </a>
        <span className="source-note"><i /> Fontes brasileiras verificadas</span>
      </header>

      <section className="hero" id="inicio">
        <div className="eyebrow"><span>MONITOR DE NOTÍCIAS</span><span>ATUALIZAÇÃO EM TEMPO REAL</span></div>
        <h1>O que está movimentando<br /><em>a tecnologia hoje?</em></h1>
        <p>Escolha seus temas e encontre as notícias mais recentes dos principais portais brasileiros de tecnologia.</p>
      </section>

      <section className="workspace" aria-label="Busca de notícias">
        <aside className="filters">
          <div className="filter-heading">
            <div>
              <span className="step">01</span>
              <h2>Escolha os temas</h2>
            </div>
            <span className="count">{selected.length} selecionados</span>
          </div>

          <div className="quick-actions">
            <button type="button" onClick={() => setSelected(THEMES.map((theme) => theme.id))}>Selecionar todos</button>
            <button type="button" onClick={() => setSelected([])}>Limpar</button>
          </div>

          <div className="theme-groups">
            {GROUPS.map((group) => (
              <fieldset key={group}>
                <legend>{group}</legend>
                <div className="theme-grid">
                  {THEMES.filter((theme) => theme.group === group).map((theme) => {
                    const active = selected.includes(theme.id);
                    return (
                      <button
                        className={active ? "theme active" : "theme"}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleTheme(theme.id)}
                        key={theme.id}
                      >
                        <span className="check" aria-hidden="true">{active ? "✓" : "+"}</span>
                        {theme.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>
        </aside>

        <section className="results-panel">
          <form className="search-card" onSubmit={search}>
            <div className="search-title"><span className="step">02</span><h2>Refine e busque</h2></div>
            <label className="keyword-label" htmlFor="keyword">Palavra-chave <small>(opcional)</small></label>
            <div className="keyword-row">
              <input id="keyword" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Ex.: OpenAI, Pix, Android..." />
              <button className="search-button" disabled={loading} type="submit">
                <span aria-hidden="true">⌕</span>{loading ? "Buscando…" : "Buscar notícias"}
              </button>
            </div>
            <div className="period-row" role="group" aria-label="Período das notícias">
              <span>Período</span>
              {[{ id: "1d", label: "24 horas" }, { id: "7d", label: "7 dias" }, { id: "30d", label: "30 dias" }].map((option) => (
                <button key={option.id} type="button" className={period === option.id ? "active" : ""} onClick={() => setPeriod(option.id)}>{option.label}</button>
              ))}
            </div>
            <div className="selection-summary">
              <strong>Buscando em:</strong>
              <span>{selectedLabels.length ? selectedLabels.slice(0, 3).join(" · ") : "palavra-chave livre"}</span>
              {selectedLabels.length > 3 && <b>+{selectedLabels.length - 3}</b>}
            </div>
          </form>

          <div className="result-header">
            <div>
              <span className="step">03</span>
              <div><h2>Notícias encontradas</h2><p>{lastUpdated ? `Atualizado ${relativeDate(lastUpdated)}` : "Ordenadas da mais recente para a mais antiga"}</p></div>
            </div>
            {articles.length > 0 && <span className="result-count">{articles.length} resultados</span>}
          </div>

          <div className="results" aria-live="polite" aria-busy={loading}>
            {loading && Array.from({ length: 4 }).map((_, index) => <div className="skeleton" key={index}><i /><span /><span /><span /></div>)}

            {!loading && error && (
              <div className="state error-state"><span>!</span><h3>Não conseguimos carregar as notícias</h3><p>{error}</p><button onClick={() => search()} type="button">Tentar novamente</button></div>
            )}

            {!loading && !error && !searched && (
              <div className="state empty-state">
                <div className="radar" aria-hidden="true"><i /><i /><b /></div>
                <h3>Seu radar está pronto</h3>
                <p>Revise os temas selecionados e clique em <strong>Buscar notícias</strong> para ver os destaques mais recentes.</p>
                <div className="portal-list"><span>Canaltech</span><span>TecMundo</span><span>Olhar Digital</span><span>Tecnoblog</span><span>+ outros</span></div>
              </div>
            )}

            {!loading && !error && searched && articles.length === 0 && (
              <div className="state"><h3>Nenhuma notícia recente encontrada</h3><p>Tente ampliar o período, escolher mais temas ou usar outra palavra-chave.</p></div>
            )}

            {!loading && articles.map((article, index) => (
              <article className="news-item" key={article.id}>
                <div className="news-index">{String(index + 1).padStart(2, "0")}</div>
                <div className="news-content">
                  <div className="news-meta"><span className="portal">{article.source}</span><span>{relativeDate(article.publishedAt)}</span><span>{new Date(article.publishedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</span></div>
                  <h3><a href={article.link} target="_blank" rel="noreferrer">{article.title}</a></h3>
                  {article.summary && <p>{article.summary}</p>}
                  <div className="news-footer"><span>{article.theme}</span><a href={article.link} target="_blank" rel="noreferrer" aria-label={`Ler notícia: ${article.title}`}>Ler no portal <b>↗</b></a></div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>

      <footer><span>Radar Tech Brasil</span><p>As notícias pertencem aos portais de origem. A busca reúne links públicos e não reproduz o conteúdo integral.</p></footer>
    </main>
  );
}
