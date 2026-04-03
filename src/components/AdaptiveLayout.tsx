import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  Platform
} from 'react-native';

interface AdaptiveLayoutProps {
  header?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
}

export function AdaptiveLayout({
  header,
  content,
  footer
}: AdaptiveLayoutProps) {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLandscape = width > height;

  return (
    <View style={styles.container}>
      {header && <View style={styles.header}>{header}</View>}
      <View
        style={[
          styles.main,
          isLandscape && styles.mainLandscape,
          isTablet && styles.mainTablet
        ]}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            isTablet && styles.scrollContentTablet
          ]}
        >
          {isTablet ? (
            <TabletLayout>{content}</TabletLayout>
          ) : isLandscape ? (
            <LandscapeLayout>{content}</LandscapeLayout>
          ) : (
            <PhoneLayout>{content}</PhoneLayout>
          )}
        </ScrollView>
      </View>
      {footer && <View style={styles.footer}>{footer}</View>}
    </View>
  );
}

function PhoneLayout({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.phoneLayout}>
      {children}
    </View>
  );
}

function LandscapeLayout({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.landscapeLayout}>
      {React.Children.map(children, (child, index) => (
        <View key={index} style={styles.landscapeItem}>
          {child}
        </View>
      ))}
    </View>
  );
}

function TabletLayout({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.tabletLayout}>
      {React.Children.map(children, (child, index) => (
        <View key={index} style={styles.tabletItem}>
          {child}
        </View>
      ))}
    </View>
  );
}

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  variant?: 'primary' | 'secondary' | 'accent';
}

export function FeatureCard({
  icon,
  title,
  description,
  variant = 'primary'
}: FeatureCardProps) {
  const backgroundColors = {
    primary: '#1a1a1a', // Темный для primary
    secondary: '#8B0000', // Темно-красный для secondary
    accent: '#2F2F2F' // Темно-серый для accent
  };

  return (
    <View style={[styles.featureCard, { backgroundColor: backgroundColors[variant] }]}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  );
}

interface StatsRowProps {
  stats: Array<{ label: string; value: string }>;
}

export function StatsRow({ stats }: StatsRowProps) {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLandscape = width > height;

  return (
    <View style={[
      styles.statsRow,
      (isTablet || isLandscape) && styles.statsRowTablet
    ]}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.statItem}>
          <Text style={[
            styles.statValue,
            (isTablet || isLandscape) && styles.statValueTablet
          ]}>
            {stat.value}
          </Text>
          <Text style={[
            styles.statLabel,
            (isTablet || isLandscape) && styles.statLabelTablet
          ]}>
            {stat.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

interface ResponsiveImageProps {
  source: { uri: string };
  style?: object;
}

export function ResponsiveImage({ source, style }: ResponsiveImageProps) {
  const { width } = useWindowDimensions();
  const aspectRatio = 16 / 9;

  return (
    <View style={[styles.imageContainer, { width }]}>
      <View style={[styles.imagePlaceholder, { aspectRatio }]}>
        <Text style={styles.imagePlaceholderText}>Image</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F2F2F', // Темно-серый фон
  },
  header: {
    backgroundColor: '#8B0000', // Темно-красный
    paddingVertical: 12,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 44 : 12,
  },
  main: {
    flex: 1,
  },
  mainLandscape: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  mainTablet: {
    paddingHorizontal: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 16,
  },
  scrollContentTablet: {
    paddingVertical: 24,
  },
  phoneLayout: {
    paddingHorizontal: 16,
  },
  landscapeLayout: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: 12,
  },
  landscapeItem: {
    minWidth: '40%',
    maxWidth: '45%',
    margin: 6,
  },
  tabletLayout: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tabletItem: {
    width: '48%',
    marginBottom: 16,
  },
  footer: {
    backgroundColor: '#1a1a1a', // Темный фон футера
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderTopWidth: 2,
    borderTopColor: '#FFD700', // Золотая рамка
  },
  featureCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFD700', // Золотая рамка
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFD700', // Золотой заголовок
    marginBottom: 8,
    textAlign: 'center',
    fontFamily: 'serif',
  },
  featureDescription: {
    fontSize: 14,
    color: '#FFFFFF', // Белый текст
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: 'serif',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1a1a1a', // Темный фон
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#FFD700', // Золотая рамка
  },
  statsRowTablet: {
    paddingVertical: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFD700', // Золотые цифры
    marginBottom: 4,
    fontFamily: 'serif',
  },
  statValueTablet: {
    fontSize: 32,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF', // Белые лейблы
    textTransform: 'uppercase',
    fontFamily: 'serif',
  },
  statLabelTablet: {
    fontSize: 14,
  },
  imageContainer: {
    marginBottom: 16,
  },
  imagePlaceholder: {
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
  },
  imagePlaceholderText: {
    fontSize: 16,
    color: '#999',
  },
});
