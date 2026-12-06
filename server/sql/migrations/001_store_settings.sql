-- Migração aditiva: não modifica pedidos ou produtos existentes.
CREATE TABLE IF NOT EXISTS store_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  whatsapp_number VARCHAR(15) CHECK (whatsapp_number IS NULL OR whatsapp_number ~ '^[1-9][0-9]{9,14}$')
);
