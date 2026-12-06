import { useCallback, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import confetti from "canvas-confetti";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  Coffee,
  Cookie,
  LogOut,
  Menu as MenuIcon,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Soup,
  Store,
  X,
} from "lucide-react";
import { OrderSuccess, WhatsAppLink, WhatsAppSettings } from "./WhatsApp.jsx";
import { whatsappOrderUrl } from "./whatsapp.js";
import { StudentRegistration } from "./StudentRegistration.jsx";
import "./styles.css";

const apiBase = import.meta.env.VITE_API_URL || "";
const money = (cents) =>
  (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dateTime = (value) =>
  new Date(value).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
const statusNames = {
  received: "Recebido",
  preparing: "Em preparo",
  ready: "Pronto para retirada",
  delivered: "Entregue",
  cancelled: "Cancelado",
};
const nextStatuses = {
  received: ["preparing", "Iniciar preparo"],
  preparing: ["ready", "Marcar como pronto"],
  ready: ["delivered", "Confirmar entrega"],
};
const foodImages = [
  {
    match: /hamb[uú]rguer|burger|sandu[ií]che/i,
    url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
  },
  {
    match: /pizza/i,
    url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",
  },
  {
    match: /coxinha|salgado|pastel|empada/i,
    url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
  },
  {
    match: /p[aã]o de queijo|p[aã]o|torrada/i,
    url: "https://images.unsplash.com/photo-1608198093002-ad4e005484a0?auto=format&fit=crop&w=900&q=85",
  },
  {
    match: /suco|[áa]gua|refrigerante|bebida|vitamina/i,
    url: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=85",
  },
  {
    match: /bolo|torta|brownie|doce|brigadeiro/i,
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
  },
  {
    match: /fruta|salada/i,
    url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  },
];
const categoryImages = {
  Salgados:
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
  Bebidas:
    "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=85",
  Doces:
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
};
function productImage(product) {
  return (
    product.image_data ||
    foodImages.find((item) => item.match.test(product.name))?.url ||
    categoryImages[product.category_name] ||
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
  );
}

const initialProduct = {
  name: "",
  description: "",
  categoryId: "",
  price: "",
  stock: "",
  active: true,
  imageData: "",
};

async function request(path, { token, ...options } = {}) {
  const response = await fetch(`${apiBase}/api${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data =
    response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(
      data?.error || "Não foi possível conectar. Tente novamente.",
    );
  return data;
}

function App() {
  const reducedMotion = useReducedMotion();
  const [token, setToken] = useState(
    () => localStorage.getItem("cantina_token") || "",
  );
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("menu");
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [returnToCart, setReturnToCart] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [pickup, setPickup] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({ whatsappNumber: null });
  const [completedOrder, setCompletedOrder] = useState(null);
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const [cart, setCart] = useState({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [c, p] = await Promise.all([
        request("/categories"),
        request("/products"),
      ]);
      setCategories(c);
      setProducts(p);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);
  useEffect(() => {
    request("/settings")
      .then(setSettings)
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    let active = true;
    request("/auth/me", { token })
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem("cantina_token");
          setToken("");
          setUser(null);
        }
      });
    return () => {
      active = false;
    };
  }, [token]);
  const visible = products.filter(
    (product) =>
      (!category || String(product.category_id) === category) &&
      product.name
        .toLocaleLowerCase("pt-BR")
        .includes(search.toLocaleLowerCase("pt-BR")),
  );
  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, quantity]) => ({
          product: products.find((p) => p.id === Number(id)),
          quantity,
        }))
        .filter((item) => item.product),
    [cart, products],
  );
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price_cents * item.quantity,
    0,
  );
  function changeQuantity(product, delta) {
    setCart((current) => {
      const quantity = Math.min(
        product.stock,
        Math.max(0, (current[product.id] || 0) + delta),
      );
      const next = { ...current };
      if (quantity) next[product.id] = quantity;
      else delete next[product.id];
      return next;
    });
  }
  function logout() {
    localStorage.removeItem("cantina_token");
    setToken("");
    setUser(null);
    setPage("menu");
    setNotice("Você saiu da sua conta.");
  }
  async function submitAuth(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const body = {
        email: form.get("email"),
        password: form.get("password"),
        ...(authMode === "register" ? { name: form.get("name") } : {}),
      };
      const result = await request(`/auth/${authMode}`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      localStorage.setItem("cantina_token", result.token);
      setToken(result.token);
      setUser(result.user);
      setAuthOpen(false);
      if (returnToCart) {
        setCartOpen(true);
        setReturnToCart(false);
        setNotice("Confira sua sacola e confirme o pedido.");
      } else setNotice(`Olá, ${result.user.name.split(" ")[0]}!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function registerStudent(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get("password") !== form.get("confirmPassword")) {
      setError("As senhas não coincidem.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      localStorage.setItem("cantina_token", result.token);
      setToken(result.token);
      setUser(result.user);
      setPage("menu");
      if (returnToCart) {
        setCartOpen(true);
        setReturnToCart(false);
        setNotice("Confira sua sacola e confirme o pedido.");
      } else setNotice(`Conta criada! Olá, ${result.user.name.split(" ")[0]}.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function checkout(event) {
    event.preventDefault();
    if (!user) {
      setCartOpen(false);
      setReturnToCart(true);
      setAuthMode("login");
      setAuthOpen(true);
      setNotice("Entre ou crie sua conta para finalizar o pedido.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const pickup = new Date(form.get("pickup"));
    if (Number.isNaN(pickup.getTime())) {
      setError("Escolha o horário de retirada.");
      return;
    }
    let whatsappWindow = null;
    if (settings.whatsappNumber) {
      whatsappWindow = window.open("", "_blank");
      if (whatsappWindow) {
        try {
          whatsappWindow.opener = null;
          whatsappWindow.document.title = "Preparando seu pedido";
          whatsappWindow.document.body.textContent =
            "Preparando seu pedido para o WhatsApp...";
        } catch {
          /* O link ficará disponível na confirmação. */
        }
      }
    }
    setBusy(true);
    setError("");
    try {
      const order = await request("/orders", {
        token,
        method: "POST",
        body: JSON.stringify({
          pickupAt: pickup.toISOString(),
          items: cartItems.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });
      const whatsappUrl = whatsappOrderUrl(settings.whatsappNumber, order);
      let opened = false;
      try {
        if (whatsappWindow && !whatsappWindow.closed && whatsappUrl) {
          whatsappWindow.location.href = whatsappUrl;
          opened = true;
        } else if (whatsappWindow && !whatsappWindow.closed)
          whatsappWindow.close();
      } catch {
        /* O link ficará disponível na confirmação. */
      }
      setWhatsappOpened(opened);
      setCart({});
      setPickup("");
      setCartOpen(false);
      setPage("orders");
      setNotice("");
      setCompletedOrder(order);
      if (!reducedMotion)
        confetti({
          particleCount: 85,
          spread: 65,
          origin: { y: 0.65 },
          colors: ["#264a42", "#e98567", "#f6d574", "#a8d7b6"],
          disableForReducedMotion: true,
        });
      await loadCatalog();
    } catch (err) {
      if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
      await loadCatalog();
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  function navigate(target) {
    setPage(target);
    setMobileNav(false);
    setNotice("");
    setError("");
  }
  const link = (target, label) => (
    <button
      className={`nav-link ${page === target ? "active" : ""}`}
      onClick={() => navigate(target)}
    >
      {label}
    </button>
  );
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button
            className="brand"
            onClick={() => navigate("menu")}
            aria-label="Estação Sabor, ir ao cardápio"
          >
            <span className="brand-mark">
              <Coffee size={21} />
            </span>
            <span>
              Estação Sabor<span className="brand-dot">.</span>
              <small>cantina inteligente</small>
            </span>
          </button>
          <nav
            className={mobileNav ? "navigation open" : "navigation"}
            aria-label="Navegação principal"
          >
            {link("menu", "Cardápio")}
            {!user && link("register", "Criar conta")}
            {user &&
              link(
                "orders",
                user.role === "staff" ? "Pedidos" : "Meus pedidos",
              )}
            {user?.role === "staff" && link("manage", "Produtos")}
          </nav>
          <div className="header-actions">
            {user ? (
              <>
                <span className="user-name">
                  Olá, {user.name.split(" ")[0]}
                </span>
                <button
                  className="icon-button logout"
                  onClick={logout}
                  aria-label="Sair"
                >
                  <LogOut size={19} />
                </button>
              </>
            ) : (
              <button
                className="login-link"
                onClick={() => {
                  setError("");
                  setReturnToCart(false);
                  setAuthMode("login");
                  setAuthOpen(true);
                }}
              >
                Entrar
              </button>
            )}
            <button
              className="bag-button"
              onClick={() => {
                setError("");
                setCartOpen(true);
              }}
              aria-label={`Sacola, ${count} itens`}
            >
              <ShoppingBag size={19} />
              <span>{count}</span>
            </button>
            <button
              className="icon-button mobile-toggle"
              onClick={() => setMobileNav(!mobileNav)}
              aria-label="Abrir menu"
              aria-expanded={mobileNav}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>
      <motion.main
        key={page}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        {notice && (
          <div className="notice" role="status">
            <Check size={17} />
            {notice}
            <button onClick={() => setNotice("")} aria-label="Fechar aviso">
              <X size={16} />
            </button>
          </div>
        )}
        {error && page !== "register" && !authOpen && !cartOpen && (
          <div className="error-banner" role="alert">
            {error}
            <button onClick={() => setError("")} aria-label="Fechar erro">
              <X size={16} />
            </button>
          </div>
        )}
        {page === "menu" && (
          <>
            {!user && (
              <section className="account-shortcut">
                <div>
                  <strong>Ainda não tem conta?</strong>
                  <span> Cadastre-se para fazer seus pedidos.</span>
                </div>
                <button onClick={() => navigate("register")}>
                  Criar conta de estudante <ArrowRight size={16} />
                </button>
              </section>
            )}
            {user?.role === "staff" && (
              <section className="account-shortcut admin-shortcut">
                <div>
                  <strong>Área da cantina</strong>
                  <span> Gerencie seus produtos e o WhatsApp.</span>
                </div>
                <button onClick={() => navigate("manage")}>
                  Cadastrar produto <ArrowRight size={16} />
                </button>
              </section>
            )}
            <section className="hero">
              <div className="hero-copy">
                <span className="hero-tag">
                  <span className="pulse-dot" /> Seu intervalo, do seu jeito
                </span>
                <h1>
                  Menos fila.
                  <br />
                  <em>Mais intervalo.</em>
                </h1>
                <p>
                  Escolha seu lanche antes, acompanhe o preparo e retire na
                  cantina no horário combinado.
                </p>
                <button
                  className="primary dark"
                  onClick={() =>
                    document
                      .getElementById("cardapio")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explorar o cardápio <ArrowDown size={18} />
                </button>
                <div className="hero-foot">
                  <span className="mini-icon">
                    <Clock3 size={16} />
                  </span>
                  <span>
                    Peça com antecedência
                    <br />
                    <strong>e aproveite sua pausa.</strong>
                  </span>
                </div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="art-orbit orbit-one" />
                <div className="art-orbit orbit-two" />
                <div className="art-tray">
                  <div className="art-cup">
                    <Coffee size={60} strokeWidth={1.2} />
                  </div>
                  <div className="art-note">
                    <span>pedido</span>
                    <strong>Prontinho!</strong>
                    <Check size={16} />
                  </div>
                  <div className="art-cookie">
                    <Cookie size={48} strokeWidth={1.3} />
                  </div>
                </div>
                <div className="art-stamp">
                  feito para
                  <br />
                  <b>sua pausa</b>
                </div>
              </div>
            </section>
            <section className="menu-section" id="cardapio">
              <div className="section-heading">
                <div>
                  <span className="section-kicker">A pausa começa aqui</span>
                  <h2>O que vai ser hoje?</h2>
                  <p>Escolha seus favoritos e monte seu pedido.</p>
                </div>
                <div className="menu-count">
                  <span>{products.length}</span> opções no cardápio
                </div>
              </div>
              <div className="filters">
                <div className="category-list">
                  <button
                    className={!category ? "selected" : ""}
                    onClick={() => setCategory("")}
                  >
                    Tudo
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      className={category === String(c.id) ? "selected" : ""}
                      onClick={() => setCategory(String(c.id))}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
                <label className="search">
                  <Search size={18} />
                  <span className="sr-only">Buscar produto</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Buscar no cardápio"
                  />
                </label>
              </div>
              {loading ? (
                <div className="empty">Carregando cardápio...</div>
              ) : error ? (
                <div className="empty">
                  Não foi possível carregar o cardápio.{" "}
                  <button className="text-button" onClick={loadCatalog}>
                    Tentar novamente
                  </button>
                </div>
              ) : visible.length === 0 ? (
                <div className="empty">
                  Nenhum produto encontrado. Experimente outra busca.
                </div>
              ) : (
                <div className="product-grid">
                  {visible.map((product) => {
                    const quantity = cart[product.id] || 0;
                    return (
                      <article className="product-card" key={product.id}>
                        <div
                          className={`product-art art-${product.category_id % 4}`}
                        >
                          <img
                            className="product-photo"
                            src={productImage(product)}
                            alt={product.name}
                            loading="lazy"
                          />
                          <span className="product-category">
                            {product.category_name}
                          </span>
                        </div>
                        <div className="product-info">
                          <div>
                            <h3>{product.name}</h3>
                            <p>
                              {product.description || "Preparado pela cantina."}
                            </p>
                          </div>
                          <div className="product-bottom">
                            <div>
                              <strong>{money(product.price_cents)}</strong>
                              <small>
                                {product.stock
                                  ? `${product.stock} disponíveis`
                                  : "Esgotado"}
                              </small>
                            </div>
                            {quantity ? (
                              <div className="stepper">
                                <button
                                  onClick={() => changeQuantity(product, -1)}
                                  aria-label={`Remover ${product.name}`}
                                >
                                  <Minus size={16} />
                                </button>
                                <span>{quantity}</span>
                                <button
                                  onClick={() => changeQuantity(product, 1)}
                                  disabled={quantity >= product.stock}
                                  aria-label={`Adicionar ${product.name}`}
                                >
                                  <Plus size={16} />
                                </button>
                              </div>
                            ) : (
                              <button
                                className="add-button"
                                disabled={!product.stock}
                                onClick={() => changeQuantity(product, 1)}
                                aria-label={`Adicionar ${product.name} à sacola`}
                              >
                                <Plus size={20} />
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
            <section className="how">
              <div>
                <span className="section-kicker">Simples assim</span>
                <h2>Sua pausa, sem pressa.</h2>
                <p>Do pedido à retirada, você acompanha tudo por aqui.</p>
              </div>
              <div className="how-steps">
                <div>
                  <span>1</span>
                  <strong>Escolha</strong>
                  <small>Monte sua sacola.</small>
                </div>
                <ChevronRight />
                <div>
                  <span>2</span>
                  <strong>Combine</strong>
                  <small>Escolha a retirada.</small>
                </div>
                <ChevronRight />
                <div>
                  <span>3</span>
                  <strong>Aproveite</strong>
                  <small>Retire na cantina.</small>
                </div>
              </div>
            </section>
          </>
        )}
        {page === "register" && !user && (
          <StudentRegistration
            busy={busy}
            error={error}
            onSubmit={registerStudent}
            onBack={() => navigate("menu")}
            onLogin={() => {
              navigate("menu");
              setAuthMode("login");
              setAuthOpen(true);
            }}
          />
        )}
        {page === "orders" && user && (
          <Orders
            token={token}
            user={user}
            onNotice={setNotice}
            onCatalogChange={loadCatalog}
            whatsappNumber={settings.whatsappNumber}
          />
        )}
        {page === "manage" && user?.role === "staff" && (
          <>
            <Manage
              token={token}
              categories={categories}
              onChange={loadCatalog}
            />
            <WhatsAppSettings
              number={settings.whatsappNumber}
              onSave={async (whatsappNumber) => {
                const updated = await request("/settings", {
                  token,
                  method: "PUT",
                  body: JSON.stringify({ whatsappNumber }),
                });
                setSettings(updated);
              }}
            />
          </>
        )}
      </motion.main>
      <footer>
        <div>
          <span className="footer-brand">
            Estação Sabor<span>.</span>
          </span>
          <p>Seu momento, seu sabor!</p>
        </div>
        <span>Feito para a comunidade escolar ♡</span>
      </footer>
      {count > 0 && !cartOpen && page === "menu" && (
        <button className="floating-cart" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={19} /> Ver sacola <span>{count}</span>
          <strong>{money(total)}</strong>
          <ArrowRight size={17} />
        </button>
      )}
      <AnimatePresence>
        {completedOrder && (
          <OrderSuccess
            order={completedOrder}
            number={settings.whatsappNumber}
            opened={whatsappOpened}
            onClose={() => setCompletedOrder(null)}
          />
        )}
      </AnimatePresence>
      {authOpen && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setAuthOpen(false);
              setError("");
            }
          }}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
          >
            <button
              className="close"
              onClick={() => {
                setAuthOpen(false);
                setError("");
              }}
              aria-label="Fechar"
            >
              <X />
            </button>
            <span className="modal-icon">
              <Coffee />
            </span>
            <h2 id="auth-title">
              {authMode === "login"
                ? "Que bom ter você aqui."
                : "Sua pausa começa aqui."}
            </h2>
            <p>
              {authMode === "login"
                ? "Entre para fazer e acompanhar seus pedidos."
                : "Crie sua conta para pedir com antecedência."}
            </p>
            <form onSubmit={submitAuth} className="form-stack">
              {authMode === "register" && (
                <label>
                  Seu nome
                  <input
                    name="name"
                    required
                    minLength="2"
                    maxLength="100"
                    autoComplete="name"
                    placeholder="Como podemos chamar você?"
                  />
                </label>
              )}
              <label>
                E-mail
                <input
                  name="email"
                  type="email"
                  required
                  maxLength="254"
                  autoComplete="email"
                  placeholder="voce@exemplo.com"
                />
              </label>
              <label>
                Senha
                <input
                  name="password"
                  type="password"
                  required
                  minLength={authMode === "register" ? 10 : undefined}
                  maxLength="72"
                  autoComplete={
                    authMode === "login" ? "current-password" : "new-password"
                  }
                  placeholder={
                    authMode === "register"
                      ? "Pelo menos 10 caracteres"
                      : "Sua senha"
                  }
                />
              </label>
              {error && (
                <div className="form-error" role="alert">
                  {error}
                </div>
              )}
              <button className="primary dark full" disabled={busy}>
                {busy
                  ? "Aguarde..."
                  : authMode === "login"
                    ? "Entrar"
                    : "Criar conta"}{" "}
                <ArrowRight size={18} />
              </button>
            </form>
            <p className="auth-switch">
              {authMode === "login" ? "Ainda não tem conta?" : "Já tem conta?"}{" "}
              <button
                onClick={() => {
                  setError("");
                  if (authMode === "login") {
                    setAuthOpen(false);
                    navigate("register");
                  } else setAuthMode("login");
                }}
              >
                {authMode === "login" ? "Criar conta" : "Entrar"}
              </button>
            </p>
          </section>
        </div>
      )}
      {cartOpen && (
        <div
          className="overlay drawer-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setCartOpen(false);
              setError("");
            }
          }}
        >
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <div className="drawer-head">
              <div>
                <span className="section-kicker">Quase lá</span>
                <h2 id="cart-title">
                  Sua sacola <span>{count}</span>
                </h2>
              </div>
              <button
                className="close static"
                onClick={() => {
                  setCartOpen(false);
                  setError("");
                }}
                aria-label="Fechar"
              >
                <X />
              </button>
            </div>
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <ShoppingBag size={38} />
                <h3>Sua sacola está vazia.</h3>
                <p>Que tal escolher algo gostoso no cardápio?</p>
                <button
                  className="primary dark"
                  onClick={() => setCartOpen(false)}
                >
                  Ver cardápio
                </button>
              </div>
            ) : (
              <form onSubmit={checkout} className="cart-form">
                <div className="cart-items">
                  {cartItems.map(({ product, quantity }) => (
                    <div className="cart-item" key={product.id}>
                      <img
                        className="cart-item-photo"
                        src={productImage(product)}
                        alt=""
                      />
                      <div className="cart-item-name">
                        <strong>{product.name}</strong>
                        <small>{money(product.price_cents)} cada</small>
                      </div>
                      <div className="stepper compact">
                        <button
                          type="button"
                          onClick={() => changeQuantity(product, -1)}
                          aria-label={`Remover ${product.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          onClick={() => changeQuantity(product, 1)}
                          disabled={quantity >= product.stock}
                          aria-label={`Adicionar ${product.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <label className="pickup-label">
                  Quando quer retirar?
                  <input
                    type="datetime-local"
                    name="pickup"
                    value={pickup}
                    onChange={(event) => setPickup(event.target.value)}
                    required
                  />
                  <small>Escolha um horário futuro, em até 7 dias.</small>
                </label>
                <div className="cart-summary">
                  <span>Total</span>
                  <strong>{money(total)}</strong>
                </div>
                <p className="cart-disclaimer">
                  Pagamento combinado diretamente com a cantina.
                  {settings.whatsappNumber &&
                    " Após confirmar, o WhatsApp abrirá com a mensagem para você enviar."}
                </p>
                {error && (
                  <div className="form-error" role="alert">
                    {error}
                  </div>
                )}
                <button className="primary dark full" disabled={busy}>
                  {busy
                    ? "Enviando..."
                    : user
                      ? settings.whatsappNumber
                        ? "Confirmar e abrir WhatsApp"
                        : "Confirmar pedido"
                      : "Entrar para pedir"}{" "}
                  <ArrowRight size={18} />
                </button>
              </form>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

function Orders({ token, user, onNotice, onCatalogChange, whatsappNumber }) {
  const reducedMotion = useReducedMotion();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(null);
  const [filter, setFilter] = useState("");
  const load = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      try {
        setOrders(await request("/orders", { token }));
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [token],
  );
  useEffect(() => {
    load();
    const interval = setInterval(() => load(true), 15000);
    return () => clearInterval(interval);
  }, [load]);
  async function update(id, status) {
    setBusy(id);
    setError("");
    try {
      await request(`/orders/${id}/status`, {
        token,
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      await load(true);
      if (status === "cancelled") await onCatalogChange();
      onNotice(
        status === "cancelled"
          ? "Pedido cancelado e estoque devolvido."
          : "Status do pedido atualizado.",
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
    }
  }
  const filtered = orders.filter((order) => !filter || order.status === filter);
  return (
    <section className="inner-page">
      <div className="page-heading">
        <div>
          <span className="section-kicker">
            {user.role === "staff" ? "Área da cantina" : "Acompanhe sua pausa"}
          </span>
          <h1>
            {user.role === "staff" ? "Pedidos da cantina" : "Meus pedidos"}
          </h1>
          <p>
            {user.role === "staff"
              ? "Organize o preparo e confirme as retiradas."
              : "Acompanhe o preparo e saiba quando retirar."}
          </p>
        </div>
        <button className="outline-button" onClick={() => load()}>
          Atualizar
        </button>
      </div>
      <div className="order-filters">
        <button
          className={!filter ? "selected" : ""}
          onClick={() => setFilter("")}
        >
          Todos
        </button>
        {Object.entries(statusNames).map(([key, value]) => (
          <button
            key={key}
            className={filter === key ? "selected" : ""}
            onClick={() => setFilter(key)}
          >
            {value}
          </button>
        ))}
      </div>
      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}
      {loading ? (
        <div className="empty">Carregando pedidos...</div>
      ) : !filtered.length ? (
        <div className="empty order-empty">
          <PackageCheck size={34} />
          <h3>Nenhum pedido por aqui.</h3>
          <p>Quando houver pedidos, eles aparecerão nesta lista.</p>
        </div>
      ) : (
        <div className="order-list">
          {filtered.map((order) => (
            <motion.article
              layout={!reducedMotion}
              className="order-card"
              key={order.id}
            >
              <div className="order-top">
                <div>
                  <span className="order-number">
                    Pedido #{String(order.id).padStart(3, "0")}
                  </span>
                  <h3>
                    {user.role === "staff" ? order.customer_name : "Seu pedido"}
                  </h3>
                  <span className="order-date">
                    Retirada: {dateTime(order.pickup_at)}
                  </span>
                </div>
                <span className={`status status-${order.status}`}>
                  {statusNames[order.status]}
                </span>
              </div>
              <div className="order-items">
                {order.items.map((item) => (
                  <span key={item.productId}>
                    {item.quantity}× {item.name}
                  </span>
                ))}
              </div>
              <div className="order-bottom">
                <strong>{money(order.total_cents)}</strong>
                <div className="order-actions">
                  {user.role === "staff" && nextStatuses[order.status] && (
                    <button
                      className="primary dark small"
                      disabled={busy === order.id}
                      onClick={() =>
                        update(order.id, nextStatuses[order.status][0])
                      }
                    >
                      {busy === order.id
                        ? "Atualizando..."
                        : nextStatuses[order.status][1]}
                    </button>
                  )}
                  {user.role !== "staff" && order.status === "received" && (
                    <button
                      className="outline-button small"
                      disabled={busy === order.id}
                      onClick={() => update(order.id, "cancelled")}
                    >
                      Cancelar pedido
                    </button>
                  )}
                </div>
              </div>
              {user.role !== "staff" &&
                order.status !== "cancelled" &&
                order.status !== "delivered" && (
                  <WhatsAppLink
                    number={whatsappNumber}
                    order={order}
                    className="order-whatsapp"
                  />
                )}
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}

function Manage({ token, categories, onChange }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialProduct);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      setProducts(await request("/admin/products", { token }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);
  useEffect(() => {
    load();
  }, [load]);

  function edit(product) {
    setEditing(product.id);
    setForm({
      name: product.name,
      description: product.description,
      categoryId: String(product.category_id),
      price: (product.price_cents / 100).toFixed(2),
      stock: String(product.stock),
      active: product.active,
      version: product.version,
      imageData: product.image_data || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Escolha uma imagem JPG, PNG ou WEBP.");
      event.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setError("A imagem deve ter no máximo 4 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((current) => ({
        ...current,
        imageData: reader.result,
      }));
      setError("");
    };

    reader.onerror = () => {
      setError("Não foi possível carregar essa imagem.");
    };

    reader.readAsDataURL(file);
  }
  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const priceCents = Math.round(Number(form.price) * 100);
      await request(editing ? `/products/${editing}` : "/products", {
        token,
        method: editing ? "PUT" : "POST",
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          categoryId: Number(form.categoryId),
          priceCents,
          stock: Number(form.stock),
          active: form.active,
          imageData: form.imageData || null,
          ...(editing ? { version: form.version } : {}),
        }),
      });
      setForm(initialProduct);
      setEditing(null);
      await Promise.all([load(), onChange()]);
      setMessage("Produto salvo.");
    } catch (err) {
      setError(err.message);
      if (editing) await load();
    } finally {
      setBusy(false);
    }
  }
  async function disable(id) {
    setBusy(true);
    setError("");
    try {
      await request(`/products/${id}`, { token, method: "DELETE" });
      await Promise.all([load(), onChange()]);
      setMessage("Produto retirado do cardápio.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function addCategory(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const name = new FormData(formEl).get("category");
    setBusy(true);
    setError("");
    try {
      await request("/categories", {
        token,
        method: "POST",
        body: JSON.stringify({ name }),
      });
      formEl.reset();
      await onChange();
      setMessage("Categoria criada.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="inner-page">
      <div className="page-heading">
        <div>
          <span className="section-kicker">Área da cantina</span>
          <h1>Seu cardápio</h1>
          <p>Cadastre produtos e mantenha as quantidades atualizadas.</p>
        </div>
      </div>
      <div className="manage-layout">
        <div>
          <form className="manage-form" onSubmit={save}>
            <div className="manage-title">
              <h2>{editing ? "Editar produto" : "Novo produto"}</h2>
              {editing && (
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setEditing(null);
                    setForm(initialProduct);
                  }}
                >
                  Cancelar edição
                </button>
              )}
            </div>
            <label>
              Nome
              <input
                required
                minLength="2"
                maxLength="100"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              Descrição
              <input
                maxLength="240"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </label>
            <div className="image-upload-field">
              <label htmlFor="product-image">Imagem do produto</label>

              <input
                id="product-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
              />

              <small>Escolha uma foto JPG, PNG ou WEBP de até 4 MB.</small>

              {form.imageData && (
                <div className="image-preview">
                  <img src={form.imageData} alt="Prévia da imagem do produto" />

                  <button
                    type="button"
                    className="text-button danger"
                    onClick={() =>
                      setForm((current) => ({
                        ...current,
                        imageData: "",
                      }))
                    }
                  >
                    Remover imagem
                  </button>
                </div>
              )}
            </div>
            <div className="form-row">
              <label>
                Categoria
                <select
                  required
                  value={form.categoryId}
                  onChange={(e) =>
                    setForm({ ...form, categoryId: e.target.value })
                  }
                >
                  <option value="">Selecione</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Preço (R$)
                <input
                  type="number"
                  min="0.01"
                  max="10000"
                  step="0.01"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>
              <label>
                Estoque
                <input
                  type="number"
                  min="0"
                  max="100000"
                  step="1"
                  required
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />
              </label>
            </div>
            <label className="check-label">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />{" "}
              Disponível no cardápio
            </label>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
            {message && (
              <div className="form-success" role="status">
                {message}
              </div>
            )}
            <button className="primary dark" disabled={busy}>
              {busy ? "Salvando..." : "Salvar produto"}
            </button>
          </form>
          <form className="category-form" onSubmit={addCategory}>
            <label>
              Nova categoria
              <input
                name="category"
                required
                minLength="2"
                maxLength="60"
                placeholder="Ex.: Lanches"
              />
            </label>
            <button className="outline-button" disabled={busy}>
              Adicionar
            </button>
          </form>
        </div>
        <div className="manage-list">
          <h2>Produtos cadastrados</h2>
          {loading ? (
            <p>Carregando...</p>
          ) : products.length === 0 ? (
            <p>Nenhum produto cadastrado.</p>
          ) : (
            products.map((product) => (
              <div className="manage-item" key={product.id}>
                <div>
                  <strong>{product.name}</strong>
                  <small>
                    {product.category_name} · {money(product.price_cents)} ·{" "}
                    {product.stock} em estoque ·{" "}
                    {product.active ? "Ativo" : "Inativo"}
                  </small>
                </div>
                <div>
                  <button className="text-button" onClick={() => edit(product)}>
                    Editar
                  </button>
                  {product.active && (
                    <button
                      className="text-button danger"
                      disabled={busy}
                      onClick={() => disable(product.id)}
                    >
                      Retirar
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
