import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius } from '@/theme/spacing';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - Spacing.xl * 2;

interface PromoItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  emoji: string;
  bgColor: string;
}

const PROMO_ITEMS: PromoItem[] = [
  {
    id: '1',
    title: '0% Interest on iPhone 15',
    subtitle: 'Own it today. No processing fee.',
    badge: 'LIMITED TIME',
    emoji: '📱',
    bgColor: Colors.primary,
  },
  {
    id: '2',
    title: 'Home Loan @ 8.40% p.a.',
    subtitle: 'PMAY subsidy up to ₹2.67 Lakh',
    badge: 'GOVT SCHEME',
    emoji: '🏠',
    bgColor: Colors.navy,
  },
  {
    id: '3',
    title: 'Business Loan in 24 hrs',
    subtitle: 'No collateral. Up to ₹50 Lakhs.',
    badge: 'FAST DISBURSAL',
    emoji: '💼',
    bgColor: '#0D9488',
  },
];

export function PromoCarousel() {
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentIndexRef = useRef(0);

  const startAutoScroll = () => {
    intervalRef.current = setInterval(() => {
      const next = (currentIndexRef.current + 1) % PROMO_ITEMS.length;
      currentIndexRef.current = next;
      setActiveIndex(next);
      scrollRef.current?.scrollTo({ x: next * CARD_WIDTH, animated: true });
    }, 3000);
  };

  useEffect(() => {
    startAutoScroll();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / CARD_WIDTH);
    currentIndexRef.current = index;
    setActiveIndex(index);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAutoScroll();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        snapToInterval={CARD_WIDTH}
        decelerationRate="fast"
        contentContainerStyle={styles.scrollContent}
      >
        {PROMO_ITEMS.map((item) => (
          <View
            key={item.id}
            style={[styles.card, { backgroundColor: item.bgColor, width: CARD_WIDTH }]}
          >
            {item.badge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>
            )}
            <View style={styles.cardContent}>
              <View style={styles.textContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Pagination dots */}
      <View style={styles.dots}>
        {PROMO_ITEMS.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, index === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  scrollContent: {
    gap: 0,
  },
  card: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    minHeight: 110,
    overflow: 'hidden',
    marginHorizontal: Spacing.xl,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
    marginBottom: Spacing.sm,
  },
  badgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    color: Colors.textWhite,
    letterSpacing: 0.5,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContent: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.textWhite,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
  },
  emoji: {
    fontSize: 44,
    marginLeft: Spacing.md,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.border,
  },
  dotActive: {
    width: 18,
    backgroundColor: Colors.primary,
  },
});
