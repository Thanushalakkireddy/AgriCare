import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, radius, spacing, shadow, typography } from '../constants/theme';

export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ title, subtitle, right }) {
  return (
    <View style={styles.sectionTitle}>
      <View style={{ flex: 1 }}>
        <Text style={typography.h3}>{title}</Text>
        {subtitle ? <Text style={typography.small}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function Pill({ children, tone = 'primary' }) {
  const toneStyles = {
    primary: { backgroundColor: colors.chipBg, color: colors.primaryDark },
    warning: { backgroundColor: '#FDF1DC', color: colors.warning },
    danger: { backgroundColor: '#FBE4E1', color: colors.danger }
  }[tone] || {};
  return (
    <View style={[styles.pill, { backgroundColor: toneStyles.backgroundColor }]}>
      <Text style={[styles.pillText, { color: toneStyles.color }]}>{children}</Text>
    </View>
  );
}

export function InfoList({ title, items = [], tone = 'primary' }) {
  return (
    <View style={styles.infoList}>
      <Text style={styles.infoTitle}>{title}</Text>
      {items && items.length ? (
        items.map((item, i) => (
          <View style={styles.bulletRow} key={`${title}-${i}`}>
            <View style={[styles.bullet, { backgroundColor: tone === 'warning' ? colors.warning : colors.secondary }]} />
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))
      ) : (
        <Text style={typography.small}>No verified information for this section.</Text>
      )}
    </View>
  );
}

export function Loader({ label = 'Loading...' }) {
  return (
    <View style={styles.loader}>
      <ActivityIndicator color={colors.primary} />
      <Text style={[typography.small, { marginTop: spacing.xs }]}>{label}</Text>
    </View>
  );
}

export function EmptyState({ title, message }) {
  return (
    <View style={styles.empty}>
      <Text style={{ fontSize: 34 }}>🌿</Text>
      <Text style={[typography.h3, { marginTop: spacing.sm }]}>{title}</Text>
      <Text style={[typography.small, { textAlign: 'center', marginTop: 4 }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card
  },
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    marginTop: spacing.md
  },
  pill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill
  },
  pillText: { fontSize: 11.5, fontWeight: '700' },
  infoList: { marginTop: spacing.md },
  infoTitle: { ...typography.h3, marginBottom: spacing.xs, fontSize: 14.5 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  bullet: { width: 7, height: 7, borderRadius: 4, marginTop: 6, marginRight: spacing.sm },
  bulletText: { flex: 1, ...typography.body, lineHeight: 20 },
  loader: { alignItems: 'center', paddingVertical: spacing.xl },
  empty: { alignItems: 'center', paddingVertical: spacing.xl, paddingHorizontal: spacing.lg }
});
