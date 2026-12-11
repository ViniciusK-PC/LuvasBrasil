-- O tipo separa os produtos no painel: luva, bola, bolsa... A categoria, mais ampla, continua valendo na loja.
ALTER TABLE produto ADD COLUMN tipo TEXT NOT NULL DEFAULT 'OUTRO_ACESSORIO';

UPDATE produto SET tipo = CASE
    WHEN categoria = 'LUVAS' THEN 'LUVA'
    WHEN categoria = 'ROUPAS' THEN CASE
        WHEN nome ILIKE 'Camiseta%' THEN 'CAMISETA'
        WHEN nome ILIKE 'Camisa%' THEN 'CAMISA'
        WHEN nome ILIKE 'Calça%' THEN 'CALCA'
        WHEN nome ILIKE 'Short%' THEN 'SHORT'
        WHEN nome ILIKE 'Casaco%' OR nome ILIKE 'Corta-vento%' THEN 'CASACO'
        ELSE 'OUTRA_ROUPA'
    END
    WHEN nome ILIKE 'Bola%' OR nome ILIKE 'Reflexball%' THEN 'BOLA'
    WHEN nome ILIKE 'Bolsa%' OR nome ILIKE 'Mala%' THEN 'BOLSA'
    WHEN nome ILIKE 'Meia%' OR nome ILIKE 'Meião%' THEN 'MEIA'
    ELSE 'OUTRO_ACESSORIO'
END;

CREATE INDEX idx_produto_tipo ON produto (tipo);
