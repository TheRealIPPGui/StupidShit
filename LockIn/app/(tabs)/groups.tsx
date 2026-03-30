import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../../src/constants/theme';
import { Card } from '../../src/components/Card';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';

const mockGroups = [
  {
    id: '1',
    name: 'Study Squad',
    emoji: '📚',
    members: [
      { name: 'You', screenTime: 142, isLocked: false },
      { name: 'Jake', screenTime: 267, isLocked: false },
      { name: 'Sarah', screenTime: 89, isLocked: true },
      { name: 'Mike', screenTime: 312, isLocked: false },
    ],
  },
  {
    id: '2',
    name: 'Gym Bros',
    emoji: '💪',
    members: [
      { name: 'You', screenTime: 142, isLocked: false },
      { name: 'Alex', screenTime: 178, isLocked: false },
      { name: 'Chris', screenTime: 95, isLocked: false },
    ],
  },
];

export default function GroupsScreen() {
  const [expandedGroup, setExpandedGroup] = useState<string | null>('1');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Lock Groups</Text>
          <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
            <Ionicons name="add" size={24} color={colors.purple} />
          </TouchableOpacity>
        </View>

        {/* Groups */}
        {mockGroups.map((group) => (
          <Card key={group.id} variant="elevated" style={styles.groupCard}>
            <TouchableOpacity
              style={styles.groupHeader}
              onPress={() => setExpandedGroup(expandedGroup === group.id ? null : group.id)}
              activeOpacity={0.8}
            >
              <View style={styles.groupInfo}>
                <Text style={styles.groupEmoji}>{group.emoji}</Text>
                <View>
                  <Text style={styles.groupName}>{group.name}</Text>
                  <Text style={styles.memberCount}>{group.members.length} members</Text>
                </View>
              </View>
              <Ionicons
                name={expandedGroup === group.id ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>

            {expandedGroup === group.id && (
              <View style={styles.memberList}>
                {group.members.map((member, i) => (
                  <View key={i} style={styles.memberRow}>
                    <Avatar name={member.name} size={40} isLocked={member.isLocked} showStatus />
                    <View style={styles.memberInfo}>
                      <Text style={styles.memberName}>
                        {member.name}
                        {member.isLocked && ' 🔒'}
                      </Text>
                      <Text style={styles.memberTime}>
                        {Math.floor(member.screenTime / 60)}h {member.screenTime % 60}m today
                      </Text>
                    </View>
                    {member.name !== 'You' && !member.isLocked && (
                      <TouchableOpacity style={styles.lockButton} activeOpacity={0.7}>
                        <Ionicons name="lock-closed" size={16} color={colors.hotPink} />
                        <Text style={styles.lockButtonText}>Lock</Text>
                      </TouchableOpacity>
                    )}
                    {member.isLocked && (
                      <View style={styles.lockedBadge}>
                        <Text style={styles.lockedBadgeText}>Locked</Text>
                      </View>
                    )}
                  </View>
                ))}

                {/* Group Actions */}
                <View style={styles.groupActions}>
                  <Button
                    title="Study Mode"
                    onPress={() => {}}
                    variant="outline"
                    size="sm"
                    icon={<Ionicons name="book" size={16} color={colors.purple} />}
                  />
                  <Button
                    title="Invite"
                    onPress={() => {}}
                    variant="ghost"
                    size="sm"
                    icon={<Ionicons name="share" size={16} color={colors.purple} />}
                  />
                </View>
              </View>
            )}
          </Card>
        ))}

        {/* Create Group CTA */}
        <TouchableOpacity style={styles.createGroup} activeOpacity={0.7}>
          <Ionicons name="add-circle-outline" size={32} color={colors.purple} />
          <Text style={styles.createGroupText}>Create a new group</Text>
          <Text style={styles.createGroupSubtext}>Invite friends with a link</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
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
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  groupCard: {
    marginBottom: spacing.md,
    padding: 0,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  groupInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  groupEmoji: {
    fontSize: 28,
  },
  groupName: {
    color: colors.text,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  memberCount: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  memberList: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  memberTime: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  lockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.hotPink + '15',
    borderWidth: 1,
    borderColor: colors.hotPink + '30',
  },
  lockButtonText: {
    color: colors.hotPink,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  lockedBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.red + '20',
  },
  lockedBadgeText: {
    color: colors.red,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  groupActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  createGroup: {
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    marginTop: spacing.sm,
  },
  createGroupText: {
    color: colors.text,
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    marginTop: spacing.sm,
  },
  createGroupSubtext: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    marginTop: 4,
  },
});
