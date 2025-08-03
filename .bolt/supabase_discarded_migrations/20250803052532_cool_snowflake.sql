/*
  # Create Demo Invite Codes

  1. New Data
    - Demo invite codes for testing signup functionality
    - Codes for all user roles (tenant, owner, admin, vendor)
    - Set to expire in 1 year from now

  2. Security
    - Codes are marked as unused (used_at is NULL)
    - Proper expiration dates set
*/

-- Insert demo invite codes for testing
INSERT INTO invite_codes (code, role, expires_at, created_by) VALUES
  ('TENANT_INVITE_123', 'tenant', (NOW() + INTERVAL '1 year'), (SELECT id FROM auth.users LIMIT 1)),
  ('OWNER_INVITE_456', 'owner', (NOW() + INTERVAL '1 year'), (SELECT id FROM auth.users LIMIT 1)),
  ('ADMIN_INVITE_789', 'admin', (NOW() + INTERVAL '1 year'), (SELECT id FROM auth.users LIMIT 1)),
  ('VENDOR_INVITE_101', 'vendor', (NOW() + INTERVAL '1 year'), (SELECT id FROM auth.users LIMIT 1))
ON CONFLICT (code) DO NOTHING;