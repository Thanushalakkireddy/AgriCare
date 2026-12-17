// AgriCare AI design tokens — premium agricultural technology theme.
export const colors = {
  primary: '#176B3A',
  primaryDark: '#0F4C28',
  secondary: '#65A84F',
  background: '#F7FAF6',
  card: '#FFFFFF',
  text: '#14281C',
  muted: '#5F6F63',
  border: '#E3EBE2',
  danger: '#C0392B',
  warning: '#B9770E',
  info: '#2E86C1',
  chipBg: '#EAF3E6',
  white: '#FFFFFF'
};

export const radius = { sm: 10, md: 16, lg: 22, pill: 999 };

export const spacing = { xs: 6, sm: 10, md: 16, lg: 22, xl: 30 };

export const shadow = {
  card: {
    shadowColor: '#0F4C28',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3
  }
};

export const typography = {
  h1: { fontSize: 26, fontWeight: '800', color: colors.text },
  h2: { fontSize: 20, fontWeight: '700', color: colors.text },
  h3: { fontSize: 16, fontWeight: '700', color: colors.text },
  body: { fontSize: 14, color: colors.text },
  small: { fontSize: 12.5, color: colors.muted },
  label: { fontSize: 11, fontWeight: '700', color: colors.muted, letterSpacing: 0.6 }
};
