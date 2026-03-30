import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, fontWeight, borderRadius } from '../../src/constants/theme';
import { Button } from '../../src/components/Button';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.iconContainer}>
            <Ionicons name="lock-closed" size={64} color={colors.purple} />
          </View>
          <Text style={styles.title}>LockIn</Text>
          <Text style={styles.subtitle}>
            Your friends decide when{'\n'}you touch grass.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <FeatureRow icon="people" text="Lock your friends out of their phone" />
          <FeatureRow icon="chatbubble-ellipses" text="Send freaky messages on their lock screen" />
          <FeatureRow icon="trophy" text="Compete on leaderboards & earn streaks" />
          <FeatureRow icon="shield-checkmark" text="Actually reduce screen time (for real)" />
        </View>

        {/* Auth Buttons */}
        <View style={styles.buttons}>
          <Button
            title="Continue with Apple"
            onPress={() => router.replace('/(tabs)')}
            variant="primary"
            size="lg"
            icon={<Ionicons name="logo-apple" size={20} color={colors.text} />}
            style={styles.appleButton}
          />
          <Button
            title="Continue with Google"
            onPress={() => router.replace('/(tabs)')}
            variant="secondary"
            size="lg"
            icon={<Ionicons name="logo-google" size={20} color={colors.text} />}
          />
          <Button
            title="Use phone number"
            onPress={() => router.replace('/(tabs)')}
            variant="ghost"
            size="md"
          />
        </View>

        <Text style={styles.terms}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </SafeAreaView>
  );
}

function FeatureRow({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon as any} size={20} color={colors.purple} />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
  },
  hero: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: fontSize.hero + 8,
    fontWeight: fontWeight.extrabold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
  },
  features: {
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    color: colors.text,
    fontSize: fontSize.md,
    flex: 1,
  },
  buttons: {
    gap: spacing.sm,
  },
  appleButton: {
    backgroundColor: colors.text,
  },
  terms: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
});
