import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { Avatar } from '../../src/components/Avatar';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Avatar name="Your Name" size={80} />
          <Text style={styles.displayName}>Your Name</Text>
          <Text style={styles.username}>@yourname</Text>
          <View style={styles.statsRow}>
            <StatItem value="7" label="Day Streak" icon="flame" color={colors.orange} />
            <StatItem value="23" label="Locks Sent" icon="lock-closed" color={colors.hotPink} />
            <StatItem value="15" label="Locks Got" icon="lock-open" color={colors.cyan} />
          </View>
        </View>

        {/* Pro Upgrade Banner */}
        <TouchableOpacity style={styles.proBanner} activeOpacity={0.8}>
          <View style={styles.proLeft}>
            <Text style={styles.proTitle}>Upgrade to Pro</Text>
            <Text style={styles.proSubtitle}>
              Unlimited groups, memes, AI roasts & more
            </Text>
          </View>
          <View style={styles.proPrice}>
            <Text style={styles.proPriceText}>$1.99</Text>
            <Text style={styles.proPricePeriod}>/mo</Text>
          </View>
        </TouchableOpacity>

        {/* Settings */}
        <Card variant="elevated" style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>Screen Time</Text>
          <SettingsRow
            icon="time"
            label="Daily Goal"
            value="4 hours"
          />
          <SettingsRow
            icon="moon"
            label="Sleep Mode"
            value="11PM - 7AM"
          />
          <SettingsRow
            icon="apps"
            label="Allowed Apps (when locked)"
            value="5 apps"
          />
          <SettingsRow
            icon="shield-checkmark"
            label="Allow friends to lock me"
            toggle
            toggleValue={true}
          />
        </Card>

        <Card variant="elevated" style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>Notifications</Text>
          <SettingsRow
            icon="notifications"
            label="Lock notifications"
            toggle
            toggleValue={true}
          />
          <SettingsRow
            icon="chatbubble"
            label="Group messages"
            toggle
            toggleValue={true}
          />
          <SettingsRow
            icon="trophy"
            label="Achievement alerts"
            toggle
            toggleValue={false}
          />
        </Card>

        <Card variant="elevated" style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>Account</Text>
          <SettingsRow icon="person" label="Edit Profile" chevron />
          <SettingsRow icon="key" label="Privacy" chevron />
          <SettingsRow icon="help-circle" label="Help & Support" chevron />
          <SettingsRow icon="document-text" label="Terms of Service" chevron />
          <SettingsRow icon="log-out" label="Sign Out" danger />
        </Card>

        <Text style={styles.version}>LockIn v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatItem({ value, label, icon, color }: { value: string; label: string; icon: string; color: string }) {
  return (
    <View style={styles.statItem}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon as any} size={18} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SettingsRow({
  icon,
  label,
  value,
  toggle,
  toggleValue,
  chevron,
  danger,
}: {
  icon: string;
  label: string;
  value?: string;
  toggle?: boolean;
  toggleValue?: boolean;
  chevron?: boolean;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity style={styles.settingsRow} activeOpacity={toggle ? 1 : 0.7}>
      <View style={styles.settingsRowLeft}>
        <Ionicons name={icon as any} size={20} color={danger ? colors.red : colors.textSecondary} />
        <Text style={[styles.settingsLabel, danger && styles.settingsLabelDanger]}>{label}</Text>
      </View>
      {value && <Text style={styles.settingsValue}>{value}</Text>}
      {toggle && (
        <Switch
          value={toggleValue}
          trackColor={{ false: colors.surfaceLighter, true: colors.purple }}
          thumbColor={colors.text}
        />
      )}
      {chevron && <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  displayName: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginTop: spacing.md,
  },
  username: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  proBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.purple + '20',
    borderWidth: 1,
    borderColor: colors.purple + '40',
    marginBottom: spacing.lg,
  },
  proLeft: {
    flex: 1,
  },
  proTitle: {
    color: colors.purpleLight,
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
  },
  proSubtitle: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  proPrice: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  proPriceText: {
    color: colors.text,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.extrabold,
  },
  proPricePeriod: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
  },
  settingsCard: {
    marginBottom: spacing.md,
  },
  settingsTitle: {
    color: colors.text,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.md,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md - 2,
  },
  settingsRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  settingsLabel: {
    color: colors.text,
    fontSize: fontSize.md,
  },
  settingsLabelDanger: {
    color: colors.red,
  },
  settingsValue: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
  },
  version: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
