import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { ScreenTimeBar } from '../../src/components/ScreenTimeBar';

const mockWeekData = [
  { day: 'Mon', minutes: 180, locked: 1 },
  { day: 'Tue', minutes: 210, locked: 0 },
  { day: 'Wed', minutes: 145, locked: 2 },
  { day: 'Thu', minutes: 320, locked: 0 },
  { day: 'Fri', minutes: 95, locked: 3 },
  { day: 'Sat', minutes: 260, locked: 1 },
  { day: 'Sun', minutes: 142, locked: 0 },
];

const mockAppUsage = [
  { name: 'TikTok', minutes: 67, color: colors.hotPink },
  { name: 'Instagram', minutes: 34, color: colors.purple },
  { name: 'YouTube', minutes: 22, color: colors.red },
  { name: 'Twitter/X', minutes: 12, color: colors.cyan },
  { name: 'Other', minutes: 7, color: colors.textMuted },
];

const mockLeaderboard = [
  { rank: 1, name: 'Emma', screenTime: 45, trend: 'down' },
  { rank: 2, name: 'Sarah', screenTime: 89, trend: 'down' },
  { rank: 3, name: 'You', screenTime: 142, trend: 'up' },
  { rank: 4, name: 'Alex', screenTime: 178, trend: 'down' },
  { rank: 5, name: 'Jake', screenTime: 267, trend: 'up' },
  { rank: 6, name: 'Mike', screenTime: 312, trend: 'up' },
];

export default function StatsScreen() {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('week');
  const maxMinutes = Math.max(...mockWeekData.map((d) => d.minutes));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <Text style={styles.title}>Stats</Text>

        {/* Time Range Picker */}
        <View style={styles.rangePicker}>
          {(['day', 'week', 'month'] as const).map((range) => (
            <TouchableOpacity
              key={range}
              style={[styles.rangeButton, timeRange === range && styles.rangeButtonActive]}
              onPress={() => setTimeRange(range)}
            >
              <Text style={[styles.rangeText, timeRange === range && styles.rangeTextActive]}>
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Weekly Bar Chart */}
        <Card variant="elevated" style={styles.chartCard}>
          <Text style={styles.cardTitle}>Screen Time</Text>
          <View style={styles.barChart}>
            {mockWeekData.map((day, i) => {
              const height = (day.minutes / maxMinutes) * 120;
              const isToday = i === 6;
              const barColor = day.minutes > 240 ? colors.red : day.minutes > 180 ? colors.orange : colors.neonGreen;
              return (
                <View key={day.day} style={styles.barColumn}>
                  <Text style={styles.barValue}>
                    {Math.floor(day.minutes / 60)}h
                  </Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height,
                          backgroundColor: barColor,
                          opacity: isToday ? 1 : 0.6,
                        },
                      ]}
                    />
                  </View>
                  <Text style={[styles.barLabel, isToday && styles.barLabelToday]}>
                    {day.day}
                  </Text>
                </View>
              );
            })}
          </View>
          <View style={styles.chartLegend}>
            <LegendDot color={colors.neonGreen} label="< 3h" />
            <LegendDot color={colors.orange} label="3-4h" />
            <LegendDot color={colors.red} label="> 4h" />
          </View>
        </Card>

        {/* App Breakdown */}
        <Card variant="elevated" style={styles.sectionCard}>
          <Text style={styles.cardTitle}>App Breakdown (Today)</Text>
          {mockAppUsage.map((app) => (
            <ScreenTimeBar
              key={app.name}
              label={app.name}
              minutes={app.minutes}
              maxMinutes={90}
              color={app.color}
            />
          ))}
        </Card>

        {/* Leaderboard */}
        <Card variant="elevated" style={styles.sectionCard}>
          <View style={styles.leaderboardHeader}>
            <Text style={styles.cardTitle}>Leaderboard</Text>
            <Text style={styles.groupLabel}>Study Squad 📚</Text>
          </View>
          {mockLeaderboard.map((entry) => (
            <View
              key={entry.rank}
              style={[
                styles.leaderboardRow,
                entry.name === 'You' && styles.leaderboardRowHighlight,
              ]}
            >
              <Text
                style={[
                  styles.rank,
                  entry.rank <= 3 && styles.rankTop,
                ]}
              >
                {entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : `#${entry.rank}`}
              </Text>
              <Text style={[styles.leaderName, entry.name === 'You' && styles.leaderNameYou]}>
                {entry.name}
              </Text>
              <View style={styles.leaderRight}>
                <Text style={styles.leaderTime}>
                  {Math.floor(entry.screenTime / 60)}h {entry.screenTime % 60}m
                </Text>
                <Ionicons
                  name={entry.trend === 'down' ? 'trending-down' : 'trending-up'}
                  size={14}
                  color={entry.trend === 'down' ? colors.neonGreen : colors.red}
                />
              </View>
            </View>
          ))}
        </Card>

        {/* Achievements */}
        <Card variant="elevated" style={styles.sectionCard}>
          <Text style={styles.cardTitle}>Achievements</Text>
          <View style={styles.achievementGrid}>
            <AchievementBadge icon="🌱" name="Grass Toucher" unlocked />
            <AchievementBadge icon="🔥" name="7-Day Streak" unlocked />
            <AchievementBadge icon="🔒" name="Warden" unlocked />
            <AchievementBadge icon="👑" name="#1 Spot" />
            <AchievementBadge icon="🧘" name="Zen Master" />
            <AchievementBadge icon="⚡" name="Speed Unlocker" />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

function AchievementBadge({ icon, name, unlocked }: { icon: string; name: string; unlocked?: boolean }) {
  return (
    <View style={[styles.achievement, !unlocked && styles.achievementLocked]}>
      <Text style={styles.achievementIcon}>{icon}</Text>
      <Text style={[styles.achievementName, !unlocked && styles.achievementNameLocked]}>
        {name}
      </Text>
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
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  rangePicker: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: 4,
    marginBottom: spacing.lg,
  },
  rangeButton: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },
  rangeButtonActive: {
    backgroundColor: colors.purple,
  },
  rangeText: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  rangeTextActive: {
    color: colors.text,
  },
  chartCard: {
    marginBottom: spacing.md,
  },
  cardTitle: {
    color: colors.text,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.md,
  },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    marginBottom: spacing.sm,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barValue: {
    color: colors.textSecondary,
    fontSize: 10,
    marginBottom: 4,
  },
  barTrack: {
    width: 24,
    height: 120,
    justifyContent: 'flex-end',
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceLighter,
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    borderRadius: borderRadius.sm,
  },
  barLabel: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    marginTop: 4,
  },
  barLabelToday: {
    color: colors.text,
    fontWeight: fontWeight.bold,
  },
  chartLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
  },
  sectionCard: {
    marginBottom: spacing.md,
  },
  leaderboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  groupLabel: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
  },
  leaderboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    gap: spacing.md,
  },
  leaderboardRowHighlight: {
    backgroundColor: colors.purple + '15',
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  rank: {
    width: 28,
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
  },
  rankTop: {
    fontSize: fontSize.lg,
  },
  leaderName: {
    flex: 1,
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
  },
  leaderNameYou: {
    color: colors.purple,
    fontWeight: fontWeight.bold,
  },
  leaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  leaderTime: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
  },
  achievementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  achievement: {
    width: '31%',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surfaceLighter,
    borderRadius: borderRadius.md,
  },
  achievementLocked: {
    opacity: 0.4,
  },
  achievementIcon: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  achievementName: {
    color: colors.text,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    textAlign: 'center',
  },
  achievementNameLocked: {
    color: colors.textMuted,
  },
});
