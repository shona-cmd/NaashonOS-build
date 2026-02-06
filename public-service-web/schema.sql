-- PostgreSQL schema for Public Service Registration System

-- Create database
CREATE DATABASE public_service_registration;

-- Use the database
\c public_service_registration;

-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    nik VARCHAR(16) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    pin_hash VARCHAR(255) NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_nik ON users(nik);
CREATE INDEX idx_users_status ON users(status);

-- Create registration_logs table for audit trail
CREATE TABLE registration_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR(50) NOT NULL,
    details TEXT,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data (for testing purposes)
INSERT INTO users (username, password_hash, name, nik, phone, pin_hash, status) VALUES
('john_doe', '$2b$10$example.hash.here', 'John Doe', '1234567890123456', '+6281234567890', '$2b$10$pin.hash.here', 'approved'),
('jane_smith', '$2b$10$example.hash.here', 'Jane Smith', '9876543210987654', '+6289876543210', '$2b$10$pin.hash.here', 'pending');

-- Grant permissions (adjust as needed for your application)
GRANT SELECT, INSERT, UPDATE ON users TO public_service_user;
GRANT SELECT, INSERT ON registration_logs TO public_service_user;
GRANT USAGE, SELECT ON SEQUENCE users_id_seq TO public_service_user;
GRANT USAGE, SELECT ON SEQUENCE registration_logs_id_seq TO public_service_user;
