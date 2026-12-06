import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, MessageCircle, X } from "lucide-react";
import { whatsappOrderUrl } from "./whatsapp.js";

export function WhatsAppLink({ number, order, className = "" }) {
  const url = whatsappOrderUrl(number, order);
  if (!url) return null;
  return (
    <a
      className={`whatsapp-button ${className}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={17} /> Enviar pelo WhatsApp
    </a>
  );
}

export function OrderSuccess({ order, number, opened, onClose }) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);
  return (
    <motion.div
      className="overlay success-overlay"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.section
        className="modal success-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        initial={reduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.25 }}
      >
        <button
          className="close"
          onClick={onClose}
          aria-label="Fechar"
          autoFocus
        >
          <X />
        </button>
        <span className="success-icon">
          <Check size={26} />
        </span>
        <span className="section-kicker">
          Pedido #{String(order.id).padStart(3, "0")}
        </span>
        <h2 id="success-title">Pedido confirmado!</h2>
        <p>
          Seu pedido já está com a cantina. Acompanhe o preparo em Meus pedidos.
        </p>
        <div className="success-summary">
          <span>Retirada</span>
          <strong>
            {new Date(order.pickup_at).toLocaleString("pt-BR", {
              dateStyle: "short",
              timeStyle: "short",
            })}
          </strong>
          <span>Total</span>
          <strong>
            {(order.total_cents / 100).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </strong>
        </div>
        {number ? (
          <>
            <WhatsAppLink number={number} order={order} className="full" />
            <p className="success-hint">
              {opened
                ? "O WhatsApp foi aberto. Confira a mensagem e confirme o envio. Se não abriu, use o botão acima."
                : "Abra o WhatsApp pelo botão acima, confira a mensagem e confirme o envio."}
            </p>
          </>
        ) : (
          <p className="success-hint">
            O envio pelo WhatsApp ficará disponível quando a cantina configurar
            o número.
          </p>
        )}
        <button className="outline-button full success-close" onClick={onClose}>
          Acompanhar pedido
        </button>
      </motion.section>
    </motion.div>
  );
}

export function WhatsAppSettings({ number, onSave }) {
  const [value, setValue] = useState(number || "");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    setValue(number || "");
  }, [number]);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    const digits = value.replace(/[\s()+.-]/g, "");
    if (digits && !/^[1-9][0-9]{9,14}$/.test(digits)) {
      setError("Informe o número com código do país e DDD, somente dígitos.");
      setBusy(false);
      return;
    }
    try {
      await onSave(digits || null);
      setMessage("WhatsApp atualizado.");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="whatsapp-settings">
      <div>
        <span className="section-kicker">Contato da cantina</span>
        <h2>Pedidos pelo WhatsApp</h2>
        <p>O cliente poderá abrir uma mensagem com os detalhes do pedido.</p>
      </div>
      <form onSubmit={submit}>
        <label>
          Número com código do país e DDD
          <input
            type="tel"
            inputMode="tel"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="5511999999999"
            maxLength="24"
          />
        </label>
        <button className="outline-button" disabled={busy}>
          {busy ? "Salvando..." : "Salvar número"}
        </button>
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
      </form>
    </section>
  );
}
