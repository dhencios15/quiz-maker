import { Group, Text } from '@mantine/core';
import { Link } from '@tanstack/react-router';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Browse Quizzes', to: '/play' },
];

const navLinkBaseStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  fontWeight: 500,
  color: 'var(--mantine-color-text)',
  textDecoration: 'none',
  paddingBottom: 4,
  borderBottom: '2px solid transparent',
  transition: 'color 200ms, border-color 200ms',
};

const navLinkActiveStyle: React.CSSProperties = {
  fontWeight: 700,
  color: 'var(--mantine-color-blue-8)',
  borderBottom: '2px solid var(--mantine-color-blue-8)',
};

export const Navbar = () => {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor:
          'color-mix(in srgb, var(--mantine-color-body) 85%, transparent)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--mantine-color-default-border)',
      }}
    >
      <Group
        justify="space-between"
        align="center"
        px={32}
        style={{ height: 64, maxWidth: 1600, margin: '0 auto' }}
      >
        <Group gap={32} align="center" wrap="nowrap">
          <Text
            component={Link}
            to="/"
            style={{
              fontSize: '1.2rem',
              fontWeight: 800,
              fontFamily: "'Manrope', sans-serif",
              textDecoration: 'none',
              letterSpacing: '-0.02em',
              color: 'var(--mantine-color-blue-8)',
            }}
          >
            Bookquiz
          </Text>

          <nav style={{ display: 'flex', gap: 24 }}>
            {links.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: true }}
                style={navLinkBaseStyle}
                activeProps={{
                  style: { ...navLinkBaseStyle, ...navLinkActiveStyle },
                }}
              >
                {label}
              </Link>
            ))}
          </nav>
        </Group>

        <Link
          to="/builder"
          activeOptions={{ exact: true }}
          style={navLinkBaseStyle}
          activeProps={{
            style: { ...navLinkBaseStyle, ...navLinkActiveStyle },
          }}
        >
          My Quizzes
        </Link>
      </Group>
    </header>
  );
};
