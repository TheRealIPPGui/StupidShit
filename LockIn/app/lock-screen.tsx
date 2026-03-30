import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../src/constants/theme';
import { Avatar } from '../src/components/Avatar';
import { Button } from '../src/components/Button';

const { width, height } = Dimensions.get('window');

export default function LockScreen() {
  const [timeLeft, setTimeLeft] = useState(27 * 60 + 43); // 27:43 for demo
  const [mercyRequested, setMercyRequested] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <View style={styles.container}>
      {/* Background gradient effect using layered views */}
      <View style={styles.bgGlow} />

      {/* Close button (for demo only) */}
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => router.back()}
      >
        <Ionicons name="close" size={24} color={colors.textMuted} />
      </TouchableOpacity>

      {/* Lock Icon */}
      <View style={styles.lockIconContainer}>
        <Ionicons name="lock-closed" size={48} color={colors.hotPink} />
      </View>

      {/* Title */}
      <Text style={styles.title}>You've been locked!</Text>

      {/* Who locked you */}
      <View style={styles.lockedBy}>
        <Avatar name="Jake" size={36} />
        <Text style={styles.lockedByText}>
          Locked by <Text style={styles.lockedByName}>Jake</Text>
        </Text>
      </View>

      {/* The message */}
      <View style={styles.messageCard}>
        <Text style={styles.messageText}>
          Get off your phone and go study you absolute degenerate 📚🔥{'\n\n'}
          I can see you've been on TikTok for 2 hours straight. Touch grass immediately.
        </Text>
      </View>

      {/* Timer */}
      <View style={styles.timerContainer}>
        <Text style={styles.timerLabel}>Time remaining</Text>
        <Text style={styles.timer}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </Text>
        <View style={styles.timerBar}>
          <View
            style={[
              styles.timerBarFill,
              { width: `${(timeLeft / (30 * 60)) * 100}%` },
            ]}
          />
        </View>
      </View>

      {/* Mercy Button */}
      {!mercyRequested ? (
        <Button
          title="Request Mercy"
          onPress={() => setMercyRequested(true)}
          variant="outline"
          size="lg"
          icon={<Ionicons name="hand-left" size={20} color={colors.purple} />}
          style={styles.mercyButton}
        />
      ) : (
        <View style={styles.mercyStatus}>
          <Ionicons name="hourglass" size={20} color={colors.orange} />
          <Text style={styles.mercyStatusText}>
            Mercy requested — waiting for group vote...
          </Text>
          <Text style={styles.mercyVotes}>1/3 votes to unlock</Text>
        </View>
      )}

      {/* Allowed Apps */}
      <View style={styles.allowedApps}>
        <Text style={styles.allowedAppsTitle}>Allowed apps</Text>
        <View style={styles.allowedAppsList}>
          <AllowedApp icon="call" label="Phone" />
          <AllowedApp icon="chatbubble" label="Messages" />
          <AllowedApp icon="map" label="Maps" />
          <AllowedApp icon="camera" label="Camera" />
          <AllowedApp icon="alarm" label="Clock" />
        </View>
      </View>
    </View>
  );
}

function AllowedApp({ icon, label }: { icon: string; label: string }) {
  return (
    <TouchableOpacity style={styles.allowedApp} activeOpacity={0.7}>
      <View style={styles.allowedAppIcon}>
        <Ionicons name={icon as any} size={20} color={colors.textSecondary} />
      </View>
      <Text style={styles.allowedAppLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  bgGlow: {
    position: 'absolute',
    top: -100,
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width,
    backgroundColor: colors.hotPink,
    opacity: 0.05,
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.hotPink + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    borderWidth: 2,
    borderColor: colors.hotPink + '30',
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  lockedBy: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  lockedByText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
  },
  lockedByName: {
    color: colors.hotPink,
    fontWeight: fontWeight.bold,
  },
  messageCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    width: '100%',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageText: {
    color: colors.text,
    fontSize: fontSize.md,
    lineHeight: 24,
    textAlign: 'center',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    width: '100%',
  },
  timerLabel: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    marginBottom: spacing.xs,
  },
  timer: {
    fontSize: 56,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  timerBar: {
    width: '100%',
    height: 4,
    backgroundColor: colors.surfaceLighter,
    borderRadius: 2,
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  timerBarFill: {
    height: '100%',
    backgroundColor: colors.hotPink,
    borderRadius: 2,
  },
  mercyButton: {
    width: '100%',
    borderColor: colors.purple + '60',
    marginBottom: spacing.lg,
  },
  mercyStatus: {
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.orange + '10',
    borderRadius: borderRadius.lg,
    width: '100%',
  },
  mercyStatusText: {
    color: colors.orange,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  mercyVotes: {
    color: colors.textSecondary,
    fontSize: fontSize.xs,
  },
  allowedApps: {
    width: '100%',
  },
  allowedAppsTitle: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    textAlign: 'center',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  allowedAppsList: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  allowedApp: {
    alignItems: 'center',
    gap: 4,
  },
  allowedAppIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  allowedAppLabel: {
    color: colors.textMuted,
    fontSize: 10,
  },
});
