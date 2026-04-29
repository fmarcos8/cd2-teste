USE db_cep;

CREATE TABLE IF NOT EXISTS addresses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cep VARCHAR(8) NOT NULL UNIQUE,
  street VARCHAR(255) NULL,
  neighborhood VARCHAR(255) NULL,
  city VARCHAR(255) NULL,
  state VARCHAR(2) NULL,
  INDEX IDX_addresses_cep (cep)
);