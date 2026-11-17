"use client";

import { useState } from "react";

const navigation = [
  {
    section: "DADOS",
    items: [
      ["▦", "Painel", "painel"],
      ["⌁", "Análises", "analises"],
      ["▤", "Resumo de compras", "resumo"],
      ["↻", "Sincronização", "sincronizacao"],
      ["◉", "Orçamento", "orcamento"],
      ["▥", "Relatórios", "relatorios"],
      ["％", "Custos de produtos", "custos"],
    ],
  },
  {
    section: "AUDITORIA DE NOTAS",
    items: [
      ["⌕", "Buscar notas", "buscar"],
      ["▧", "Notas fiscais", "notas"],
      ["⇄", "Conciliação", "conciliacao"],
      ["⌁", "Monitor de divergências", "divergencias"],
      ["↥", "Importar documentos", "importar"],
    ],
  },
];

const priceItems = [
  {
    product: "Tomate italiano",
    supplier: "Hortifruti Sol",
    change: "+12,0%",
    impact: "− R$ 255",
    direction: "up",
  },
  {
    product: "Azeite extra virgem",
    supplier: "Empório do Chef",
    change: "+8,4%",
    impact: "− R$ 148",
    direction: "up",
  },
  {
    product: "Cebola amarela",
    supplier: "Hortifruti Sol",
    change: "+6,2%",
    impact: "− R$ 37",
    direction: "up",
  },
  {
    product: "Queijo muçarela",
    supplier: "Laticínios Vale",
    change: "−4,1%",
    impact: "+ R$ 62",
    direction: "down",
  },
  {
    product: "Ovos brancos (dúzia)",
    supplier: "Granja Primavera",
    change: "−9,8%",
    impact: "+ R$ 33",
    direction: "down",
  },
  {
    product: "Óleo de soja (900 ml)",
    supplier: "Distribuidora Central",
    change: "−3,6%",
    impact: "+ R$ 56",
    direction: "down",
  },
];

const spendItems = [
  {
    name: "Hortifruti",
    amount: "R$ 8.488",
    share: "41%",
    change: "−18%",
    color: "orange",
    width: "85%",
  },
  {
    name: "Carnes e aves",
    amount: "R$ 6.932",
    share: "33%",
    change: "−12%",
    color: "green",
    width: "69%",
  },
  {
    name: "Laticínios",
    amount: "R$ 2.294",
    share: "11%",
    change: "+4%",
    color: "blue",
    width: "41%",
  },
  {
    name: "Mercearia",
    amount: "R$ 1.665",
    share: "8%",
    change: "−8%",
    color: "purple",
    width: "32%",
  },
  {
    name: "Bebidas",
    amount: "R$ 817",
    share: "4%",
    change: "−3%",
    color: "pink",
    width: "20%",
  },
];

function Icon({ children, className = "" }) {
  return (
    <span className={`icon ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}

function Sidebar({ active, onNavigate, open, onClose }) {
  return (
    <>
      {open && (
        <button
          className="sidebar-scrim"
          aria-label="Fechar menu"
          onClick={onClose}
        />
      )}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <a className="sidebar-brand" href="#inicio">
          <span className="nexora-mark">n</span>
          <span>
            nexora<span className="brand-ia">.ia</span>
          </span>
        </a>
        <div className="workspace-switch">
          <span className="restaurant-avatar">D</span>
          <span>
            <b>Restaurante Dom Marv</b>
            <small>Plano demonstração</small>
          </span>
          <span className="switch-chevron">⌄</span>
        </div>
        {navigation.map((group) => (
          <div className="nav-group" key={group.section}>
            <p>{group.section}</p>
            {group.items.map(([icon, label, id]) => (
              <button
                key={id}
                className={`nav-item ${active === id ? "active" : ""}`}
                onClick={() => {
                  onNavigate(id);
                  onClose();
                }}
              >
                <Icon>{icon}</Icon>
                <span>{label}</span>
                {id === "divergencias" && <b className="nav-count">7</b>}
              </button>
            ))}
          </div>
        ))}
        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon">?</span>
            <span>
              <b>Precisa de ajuda?</b>
              <small>Acesse nosso guia rápido</small>
            </span>
            <span className="help-arrow">↗</span>
          </div>
          <button className="profile-button">
            <span className="profile-avatar">DM</span>
            <span>
              <b>Rosicre Ferreira</b>
              <small>Gestor de compras</small>
            </span>
            <span className="switch-chevron">•••</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function InvoiceCard() {
  const statuses = [
    ["processing", "Em processamento", "1", "◌"],
    ["rejected", "Rejeitadas", "5", "⊘"],
    ["exception", "Com divergências", "31", "△"],
    ["pending", "Aguardando aprovação", "0", "◷"],
    ["mapping", "Itens sem correspondência", "1", "⇄"],
  ];
  return (
    <section className="panel invoice-panel">
      <div className="panel-heading">
        <div>
          <span className="panel-eyebrow">DOCUMENTOS</span>
          <h2>
            Notas fiscais{" "}
            <button
              className="info-button"
              title="Status dos documentos recebidos"
            >
              i
            </button>
          </h2>
        </div>
        <button className="more-button" aria-label="Ver notas fiscais">
          ↗
        </button>
      </div>
      <div className="invoice-total">
        <div>
          <span>Notas analisadas</span>
          <strong>
            60 <small>de 97</small>
          </strong>
        </div>
        <div className="progress-ring">
          <span>62%</span>
        </div>
      </div>
      <div className="list-heading">
        <span>Status da análise</span>
        <span>Quantidade</span>
      </div>
      <div className="status-list">
        {statuses.map(([tone, label, count, icon]) => (
          <div className={`status-row ${tone}`} key={label}>
            <span className="status-label">
              <i>{icon}</i>
              {label}
            </span>
            <b>{count}</b>
          </div>
        ))}
      </div>
      <button className="panel-link">
        Abrir central de notas <span>→</span>
      </button>
    </section>
  );
}

function PriceCard() {
  return (
    <section className="panel price-panel">
      <div className="panel-heading">
        <div>
          <span className="panel-eyebrow">INTELIGÊNCIA DE PREÇOS</span>
          <h2>
            Acompanhamento de preços{" "}
            <button
              className="info-button"
              title="Variação média de preços e impacto estimado"
            >
              i
            </button>
          </h2>
        </div>
        <button className="more-button" aria-label="Ver análise de preços">
          ↗
        </button>
      </div>
      <div className="price-table-head">
        <span>Produto / fornecedor</span>
        <span>Variação</span>
        <span>Impacto est.</span>
      </div>
      <div className="price-list">
        {priceItems.map((item) => (
          <div className="price-row" key={item.product}>
            <div className="product-cell">
              <b>{item.product}</b>
              <small>{item.supplier}</small>
            </div>
            <span className={`change-pill ${item.direction}`}>
              {item.direction === "up" ? "▲" : "▼"} {item.change}
            </span>
            <span className={`impact ${item.direction}`}>{item.impact}</span>
          </div>
        ))}
      </div>
      <div className="price-footer">
        <span>
          <i className="legend-dot increase" /> Preço em alta{" "}
          <i className="legend-dot decrease" /> Preço em queda
        </span>
        <button className="panel-link">
          Ver histórico <span>→</span>
        </button>
      </div>
    </section>
  );
}

function SpendCard() {
  return (
    <section className="panel spend-panel">
      <div className="panel-heading">
        <div>
          <span className="panel-eyebrow">VISÃO FINANCEIRA</span>
          <h2>
            Gastos{" "}
            <button
              className="info-button"
              title="Gastos registrados no período"
            >
              i
            </button>
          </h2>
        </div>
        <button className="more-button" aria-label="Ver gastos">
          ↗
        </button>
      </div>
      <div className="food-cost">
        <div>
          <span>Compras no período</span>
          <strong>R$ 20.196</strong>
        </div>
        <span className="trend-pill good">↓ 12,4%</span>
      </div>
      <div className="spend-chart">
        <div className="chart-ring">
          <div>
            <strong>R$ 20,2k</strong>
            <small>Total do período</small>
          </div>
        </div>
        <div className="chart-legend">
          {spendItems.slice(0, 4).map((item) => (
            <span key={item.name}>
              <i className={item.color} />
              {item.name}
            </span>
          ))}
        </div>
      </div>
      <div className="spend-heading">
        <span>Categoria</span>
        <span>Gasto</span>
        <span>%</span>
        <span>Variação</span>
      </div>
      <div className="spend-list">
        {spendItems.map((item) => (
          <div className="spend-row" key={item.name}>
            <span className="spend-category">
              <i className={item.color} />
              <span>
                {item.name}
                <em style={{ width: item.width }} />
              </span>
            </span>
            <b>{item.amount}</b>
            <span>{item.share}</span>
            <span
              className={`spend-change ${
                item.change.startsWith("−") ? "saving" : "rise"
              }`}
            >
              {item.change}
            </span>
          </div>
        ))}
      </div>
      <button className="panel-link">
        Análise por categoria <span>→</span>
      </button>
    </section>
  );
}

function InsightBanner() {
  return (
    <section className="insight-banner">
      <div className="insight-symbol">✳</div>
      <div className="insight-copy">
        <span>
          INSIGHT DA NEXORA <i>DEMONSTRAÇÃO</i>
        </span>
        <strong>
          Há uma oportunidade de economia de até <em>R$ 740</em> neste período.
        </strong>
        <small>
          Reunindo as compras de hortifruti em uma negociação, com base nos
          preços e volumes registrados.
        </small>
      </div>
      <button>
        Ver evidências <span>→</span>
      </button>
    </section>
  );
}

export default function Home() {
  const [active, setActive] = useState("painel");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [period, setPeriod] = useState("Últimas 4 semanas");
  const [location, setLocation] = useState("Restaurante Dom Marv");
  const activeLabel =
    navigation
      .flatMap((group) => group.items)
      .find((item) => item[2] === active)?.[1] || "Painel";

  return (
    <main className="app-shell" id="inicio">
      <Sidebar
        active={active}
        onNavigate={setActive}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menu"
            >
              ☰
            </button>
            <span className="topbar-product">
              Nexora <span>/</span> Auditoria de compras
            </span>
          </div>
          <div className="topbar-right">
            <span className="demo-label">
              <i /> AMBIENTE DE DEMONSTRAÇÃO
            </span>
            <button className="icon-button" aria-label="Ajuda">
              ?
            </button>
            <button
              className="icon-button notification-button"
              aria-label="Notificações"
            >
              ♧<i />
            </button>
            <button
              className="top-avatar"
              aria-label="Perfil de Rosicre Ferreira"
            >
              DM
            </button>
          </div>
        </header>
        <div className="page-content">
          <div className="welcome-row">
            <div>
              <div className="breadcrumb">
                Início <span>/</span> {activeLabel}
              </div>
              <h1>
                Bom dia, Rosicre Ferreira <span>☀</span>
              </h1>
              <p className="welcome-subtitle">
                Aqui está o resumo das compras e auditorias do seu restaurante.
              </p>
            </div>
            <div className="updated-at">
              <span className="updated-dot" /> Dados atualizados hoje, às 08:42{" "}
              <button
                className="info-button"
                title="Dados ilustrativos para demonstração"
              >
                i
              </button>
            </div>
          </div>
          <div className="filter-row">
            <label className="filter-control">
              <span className="filter-icon">▦</span>
              <span className="filter-values">
                <select
                  value={period}
                  onChange={(event) => setPeriod(event.target.value)}
                  aria-label="Período"
                >
                  <option>Últimas 4 semanas</option>
                  <option>Este mês</option>
                  <option>Últimos 3 meses</option>
                  <option>Este ano</option>
                </select>
                <small>05 out — 01 nov, 2026</small>
              </span>
              <b>⌄</b>
            </label>
            <span className="compare-label">comparado a</span>
            <button className="compare-control">
              <span className="filter-icon">▦</span>
              <span>
                <b>4 semanas anteriores</b>
                <small>07 set — 04 out, 2026</small>
              </span>
              <span>⌄</span>
            </button>
            <label className="filter-control location-control">
              <span className="filter-icon">⌖</span>
              <span className="filter-values">
                <select
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  aria-label="Unidade"
                >
                  <option>Restaurante Dom Marv</option>
                  <option>Unidade Centro</option>
                  <option>Todas as unidades</option>
                </select>
                <small>Unidade selecionada</small>
              </span>
              <b>⌄</b>
            </label>
            <button className="export-button" onClick={() => window.print()}>
              <span>↧</span> Exportar
            </button>
          </div>
          <div className="demo-disclaimer">
            <span>i</span> Os valores e fornecedores exibidos são ilustrativos e
            servem apenas para demonstrar o painel.
          </div>
          <div className="dashboard-grid">
            <InvoiceCard />
            <PriceCard />
            <SpendCard />
          </div>
          <InsightBanner />
          <footer className="dashboard-footer">
            <span>© 2026 Nexora IA</span>
            <span>
              Inteligência de compras com evidências. A decisão é sempre sua.
            </span>
            <button>Central de ajuda ↗</button>
          </footer>
        </div>
      </div>
    </main>
  );
}
