ALTER TABLE properties ADD COLUMN IF NOT EXISTS service_mode varchar(30) NOT NULL DEFAULT 'accompagnement';
ALTER TABLE properties ADD COLUMN IF NOT EXISTS owner_whatsapp varchar(60);
ALTER TABLE owner_leads ADD COLUMN IF NOT EXISTS service_mode varchar(30) NOT NULL DEFAULT 'accompagnement';
