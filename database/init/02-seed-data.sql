-- Insert an admin user (password: admin123 hashed with bcrypt $2b$12...)
INSERT INTO users (username, email, password, role)
VALUES ('admin', 'admin@localhost.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeE9.SthMUHd5/R0u', 'ADMIN')
ON CONFLICT (username) DO NOTHING;

-- Insert sample connection (replace UUID if needed)
INSERT INTO database_connections (name, type, connection_string, username, password, created_by)
VALUES (
    'Sample Postgres', 'POSTGRESQL',
    'jdbc:postgresql://localhost:5432/sampledb', 'sample_user', 'sample_pass',
    (SELECT id FROM users WHERE username = 'admin')
)
ON CONFLICT (name) DO NOTHING;

