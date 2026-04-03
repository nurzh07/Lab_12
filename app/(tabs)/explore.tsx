import { View, Text, StyleSheet } from 'react-native';
import { AdaptiveLayout, FeatureCard, StatsRow } from '@/src/components/AdaptiveLayout';
import { ResponsiveHeader, ResponsiveContainer } from '@/src/components/ResponsiveHeader';

export default function TabTwoScreen() {
  return (
    <View style={styles.container}>
      <ResponsiveHeader
        title="Lab 12 Features"
        leftAction={{
          icon: '←',
          onPress: () => alert('Back')
        }}
      />
      <ResponsiveContainer>
        <AdaptiveLayout
          content={
            <View>
              <StatsRow
                stats={[
                  { label: 'Tasks', value: '3' },
                  { label: 'Points', value: '100' },
                  { label: 'Status', value: '✓' }
                ]}
              />

              <FeatureCard
                icon="📐"
                title="Flexbox Layouts"
                description="Responsive grid and adaptive layouts using React Native Flexbox"
                variant="primary"
              />

              <FeatureCard
                icon="📱"
                title="Responsive Design"
                description="Automatic adaptation for phone, tablet, and landscape orientations"
                variant="secondary"
              />

              <FeatureCard
                icon="🛡️"
                title="Safe Area Handling"
                description="Proper notch and safe area support for all devices"
                variant="accent"
              />

              <Text style={styles.sectionTitle}>Implemented Components</Text>
              <Text style={styles.description}>✓ GridLayout - Responsive grid system</Text>
              <Text style={styles.description}>✓ ResponsiveHeader - Safe area header</Text>
              <Text style={styles.description}>✓ AdaptiveLayout - Adaptive layouts</Text>
              <Text style={styles.description}>✓ Card - Content cards</Text>
              <Text style={styles.description}>✓ FeatureCard - Feature display</Text>
              <Text style={styles.description}>✓ StatsRow - Statistics display</Text>
            </View>
          }
        />
      </ResponsiveContainer>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F2F2F', // Темно-серый фон
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFD700', // Золотой заголовок
    marginTop: 20,
    marginBottom: 12,
    fontFamily: 'serif',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#FFFFFF', // Белый текст
    marginBottom: 6,
    fontFamily: 'serif',
  },
});
