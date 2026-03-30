import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { Avatar } from '../../src/components/Avatar';
import { ScreenTimeBar } from '../../src/components/ScreenTimeBar';

// Mock data for UI preview
const mockUser = { name: 'You', streak: 7, screenTimeToday: 142 };
const mockFriends = [
  { id: '1', name: 'Jake', screenTime: 267, isLocked: false },
  { id: '2', name: 'Sarah', screenTime: 89, isLocked: true },
  { id: '3', name: 'Mike', screenTime: 312, isLocked: false },
  { id: '4', name: 'Emma', screenTime: 45, isLocked: false },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good evening</Text>
            <Text style={styles.title}>You're free</Text>
          </View>
          <View style={styles.streakBadge}>
            <Ionicons name="flame" size={18} color={colors.orange} />
            <Text style={styles.streakText}>{mockUser.streak}</Text>
          </View>
        </View>

        {/* Your Status Card */}
        <Card variant="elevated" style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Text style={styles.statusTitle}>Today's Screen Time</Text>
            <View style={styles.statusBadge}>
              <Ionicons name="checkmark-circle" size={16} color={colors.neonGreen} />
              <Text style={styles.statusBadgeText}>Under goal</Text>
            </View>
          </View>
          <Text style={styles.bigTime}>
            {Math.floor(mockUser.screenTimeToday / 60)}h {mockUser.screenTimeToday % 60}m
          </Text>
          <ScreenTimeBar label="Daily goal: 4h" minutes={mockUser.screenTimeToday} maxMinutes={240} color={colors.neonGreen} />
        </Card>

        {/* Quick Lock Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Lock</Text>
          <Text style={styles.sectionSubtitle}>Tap a friend to lock them out</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.friendScroll}>
            {mockFriends.map((friend) => (
              <TouchableOpacity
                key={friend.id}
                style={styles.friendChip}
                onPress={() => {}}
                activeOpacity={0.7}
              >
                <Avatar name={friend.name} size={52} isLocked={friend.isLocked} showStatus />
                <Text style={styles.friendName}>{friend.name}</Text>
                <Text style={styles.friendTime}>
                  {Math.floor(friend.screenTime / 60)}h {friend.screenTime % 60}m
                </Text>
                {friend.isLocked && (
                  <View style={styles.lockedTag}>
                    <Ionicons name="lock-closed" size={10} color={colors.red} />
                    <Text style={styles.lockedTagText}>Locked</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Card style={styles.activityCard}>
            <ActivityItem
              icon="lock-closed"
              iconColor={colors.hotPink}
              title="Sarah got locked by Jake"
              subtitle='"Get off TikTok and study 📚"'
              time="12m ago"
            />
            <View style={styles.divider} />
            <ActivityItem
              icon="trophy"
              iconColor={colors.orange}
              title="You earned a badge!"
              subtitle="Grass Toucher — Under 2h for 7 days"
              time="1h ago"
            />
            <View style={styles.divider} />
            <ActivityItem
              icon="hand-left"
              iconColor={colors.cyan}
              title="Mike requested mercy"
              subtitle="Vote to unlock him early"
              time="2h ago"
              actionable
            />
          </Card>
        </View>

        {/* Demo Lock Screen Button */}
        <TouchableOpacity
          style={styles.demoButton}
          onPress={() => router.push('/lock-screen')}
          activeOpacity={0.8}
        >
          <Ionicons name="eye" size={20} color={colors.purple} />
          <Text style={styles.demoButtonText}>Preview Lock Screen</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActivityItem({
  icon,
  iconColor,
  title,
  subtitle,
  time,
  actionable,
}: {
  icon: string;
  iconColor: string;
  title: string;
  subtitle: string;
  time: string;
  actionable?: boolean;
}) {
  return (
    <View style={styles.activityItem}>
      <View style={[styles.activityIcon, { backgroundColor: iconColor + '20' }]}>
        <Ionicons name={icon as any} size={18} color={iconColor} />
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{title}</Text>
        <Text style={styles.activitySubtitle}>{subtitle}</Text>
      </View>
      <View style={styles.activityRight}>
        <Text style={styles.activityTime}>{time}</Text>
        {actionable && (
          <View style={styles.voteBadge}>
            <Text style={styles.voteBadgeText}>Vote</Text>
          </View>
        )}
      </View>
    </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.extrabold,
    color: colors.neonGreen,
    marginTop: spacing.xs,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  streakText: {
    color: colors.orange,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.md,
  },
  statusCard: {
    marginBottom: spacing.lg,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statusTitle: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusBadgeText: {
    color: colors.neonGreen,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
  },
  bigTime: {
    fontSize: fontSize.hero,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  friendScroll: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  friendChip: {
    alignItems: 'center',
    marginRight: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    width: 100,
  },
  friendName: {
    color: colors.text,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    marginTop: spacing.sm,
  },
  friendTime: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  lockedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: spacing.xs,
    backgroundColor: colors.red + '20',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  lockedTagText: {
    color: colors.red,
    fontSize: 10,
    fontWeight: fontWeight.semibold,
  },
  activityCard: {
    padding: 0,
    overflow: 'hidden',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  activityIcon: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    color: colors.text,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  activitySubtitle: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  activityRight: {
    alignItems: 'flex-end',
  },
  activityTime: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
  },
  voteBadge: {
    backgroundColor: colors.purple,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.sm,
    marginTop: 4,
  },
  voteBadgeText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: fontWeight.bold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.md,
  },
  demoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.purple + '40',
    borderStyle: 'dashed',
  },
  demoButtonText: {
    color: colors.purple,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
});
