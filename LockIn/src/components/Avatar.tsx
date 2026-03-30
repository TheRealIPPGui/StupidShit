import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors, borderRadius, fontSize, fontWeight } from '../constants/theme';

interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: number;
  isLocked?: boolean;
  showStatus?: boolean;
}

export function Avatar({ name, imageUrl, size = 44, isLocked, showStatus }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const accentColors = [colors.purple, colors.hotPink, colors.cyan, colors.neonGreen, colors.orange];
  const colorIndex = name.charCodeAt(0) % accentColors.length;
  const bgColor = accentColors[colorIndex];

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={[
            styles.image,
            { width: size, height: size, borderRadius: size / 2 },
            isLocked && styles.locked,
          ]}
        />
      ) : (
        <View
          style={[
            styles.placeholder,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              backgroundColor: bgColor,
            },
            isLocked && styles.locked,
          ]}
        >
          <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
        </View>
      )}
      {showStatus && (
        <View
          style={[
            styles.statusDot,
            { backgroundColor: isLocked ? colors.red : colors.neonGreen },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    resizeMode: 'cover',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: colors.text,
    fontWeight: fontWeight.bold,
  },
  locked: {
    opacity: 0.6,
    borderWidth: 2,
    borderColor: colors.red,
  },
  statusDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.background,
  },
});
