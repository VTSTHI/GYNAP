-- Au Pair Questionnaire Database Schema

-- Create database (run this manually)
-- CREATE DATABASE aupair_db;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Au Pairs table
CREATE TABLE IF NOT EXISTS au_pairs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invitation_token VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    date_of_birth DATE,
    gender VARCHAR(20),
    nationality VARCHAR(100),
    country_of_residence VARCHAR(100),
    email VARCHAR(255),
    phone VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_completed BOOLEAN DEFAULT FALSE
);

-- Questionnaire responses table
CREATE TABLE IF NOT EXISTS questionnaire_responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    au_pair_id UUID REFERENCES au_pairs(id) ON DELETE CASCADE,
    section VARCHAR(50) NOT NULL,
    field_id VARCHAR(100) NOT NULL,
    field_value TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(au_pair_id, section, field_id)
);

-- Change log table
CREATE TABLE IF NOT EXISTS change_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    au_pair_id UUID REFERENCES au_pairs(id) ON DELETE CASCADE,
    section VARCHAR(50) NOT NULL,
    field_id VARCHAR(100) NOT NULL,
    old_value TEXT,
    new_value TEXT,
    changed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    changed_by VARCHAR(50) DEFAULT 'au_pair'
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE
);

-- Invitation links table
CREATE TABLE IF NOT EXISTS invitation_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    token VARCHAR(255) UNIQUE NOT NULL,
    au_pair_id UUID REFERENCES au_pairs(id) ON DELETE CASCADE,
    created_by UUID REFERENCES admin_users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE,
    is_used BOOLEAN DEFAULT FALSE,
    used_at TIMESTAMP WITH TIME ZONE
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_au_pairs_invitation_token ON au_pairs(invitation_token);
CREATE INDEX IF NOT EXISTS idx_au_pairs_email ON au_pairs(email);
CREATE INDEX IF NOT EXISTS idx_questionnaire_responses_au_pair_id ON questionnaire_responses(au_pair_id);
CREATE INDEX IF NOT EXISTS idx_change_logs_au_pair_id ON change_logs(au_pair_id);
CREATE INDEX IF NOT EXISTS idx_invitation_links_token ON invitation_links(token);
CREATE INDEX IF NOT EXISTS idx_invitation_links_au_pair_id ON invitation_links(au_pair_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_au_pairs_updated_at BEFORE UPDATE ON au_pairs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_questionnaire_responses_updated_at BEFORE UPDATE ON questionnaire_responses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to log changes
CREATE OR REPLACE FUNCTION log_questionnaire_changes()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'UPDATE' AND OLD.field_value IS DISTINCT FROM NEW.field_value THEN
        INSERT INTO change_logs (au_pair_id, section, field_id, old_value, new_value)
        VALUES (NEW.au_pair_id, NEW.section, NEW.field_id, OLD.field_value, NEW.field_value);
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to log changes in questionnaire responses
CREATE TRIGGER log_questionnaire_changes_trigger
    AFTER UPDATE ON questionnaire_responses
    FOR EACH ROW EXECUTE FUNCTION log_questionnaire_changes();

-- Insert default admin user (password: admin123)
INSERT INTO admin_users (email, password_hash) 
VALUES ('admin@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi')
ON CONFLICT (email) DO NOTHING;

