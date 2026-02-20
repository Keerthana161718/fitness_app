import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Brand } from '@/constants/theme';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

type Props = {
  title?: string;
  subtitle?: string;
  colors?: string[];
  onPress?: () => void;
  children?: React.ReactNode;
  badge?: string;
  ctaLabel?: string;
  onCtaPress?: () => void;
  showIcon?: boolean;
  variant?: 'default' | 'large';
};

const GradientCard: React.FC<Props> = ({ title, subtitle, colors = Brand.gradient, onPress, children, badge, ctaLabel, onCtaPress, showIcon = true, variant = 'default' }) => {
  const isLarge = variant === 'large';
  const Content = (
    <LinearGradient colors={colors} style={[styles.container, isLarge && styles.containerLarge]} start={[0, 0]} end={[1, 1]}>
      <View style={[styles.inner, isLarge && styles.innerLarge]}>
        {badge ? <View style={styles.badge}><Text style={styles.badgeText}>{badge}</Text></View> : null}
        {title ? <Text style={[styles.title, isLarge && styles.titleLarge]}>{title}</Text> : null}
        {subtitle ? <Text style={[styles.subtitle, isLarge && styles.subtitleLarge]}>{subtitle}</Text> : null}
        {ctaLabel ? (
          <Pressable onPress={onCtaPress} style={({ pressed }) => [styles.cta, isLarge && styles.ctaLarge, pressed && { opacity: 0.85 }]}>
            <Text style={[styles.ctaText, isLarge && styles.ctaTextLarge]}>{ctaLabel}</Text>
          </Pressable>
        ) : null}
        {children}
      </View>
      {showIcon ? (
        <View style={[styles.iconCircle, isLarge && styles.iconCircleLarge]}>
          <MaterialCommunityIcons name="dumbbell" size={isLarge ? 20 : 18} color="rgba(255,255,255,0.95)" />
        </View>
      ) : null}
    </LinearGradient>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.95 : 1 }]}>
        {Content}
      </Pressable>
    );
  }

  return Content;
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    padding: 22,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 8,
  },
  containerLarge: {
    padding: 20,
    borderRadius: 20,
    marginVertical: 12,
  },
  inner: {
    gap: 8,
    position: 'relative',
  },
  innerLarge: {
    gap: 6,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 8,
  },
  badgeText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
  },
  titleLarge: {
    fontSize: 28,
  },
  subtitle: {
    color: '#fff',
    opacity: 0.95,
    fontSize: 14,
    marginTop: 6,
  },
  subtitleLarge: {
    fontSize: 15,
  },
  cta: {
    marginTop: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  ctaLarge: {
    paddingVertical: 16,
    borderRadius: 16,
  },
  ctaText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  ctaTextLarge: { fontSize: 18 },
  iconCircle: {
    position: 'absolute',
    right: 20,
    top: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  iconCircleLarge: {
    right: 22,
    top: 22,
    width: 64,
    height: 64,
    borderRadius: 32,
    shadowOpacity: 0.22,
  },
});

export default GradientCard;
