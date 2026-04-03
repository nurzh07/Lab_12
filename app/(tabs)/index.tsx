import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { ResponsiveHeader, ResponsiveContainer } from '@/src/components/ResponsiveHeader';
import { GridLayout, Card } from '@/src/components/GridLayout';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ResponsiveHeader
        title="Lab 12 - Responsive Layouts"
        rightAction={{
          icon: 'ℹ️',
          onPress: () => alert('Lab 12: Responsive Design with Flexbox')
        }}
      />
      <ResponsiveContainer>
        <ScrollView style={styles.content}>
          <Text style={styles.heading}>Responsive Grid System</Text>
          <GridLayout columns={2} spacing={12}>
            <Card title="GridLayout" subtitle="Responsive Grid">
              <Text style={styles.cardText}>Dynamic column layout</Text>
            </Card>
            <Card title="Flexbox" subtitle="Layout Model">
              <Text style={styles.cardText}>Row & column layouts</Text>
            </Card>
            <Card title="SafeArea" subtitle="Device Safe Zones">
              <Text style={styles.cardText}>Handles notches & cutouts</Text>
            </Card>
            <Card title="Responsive" subtitle="Adaptive Design">
              <Text style={styles.cardText}>Phone & tablet modes</Text>
            </Card>
          </GridLayout>
        </ScrollView>
      </ResponsiveContainer>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F2F2F', // Темно-серый фон
  },
  content: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFD700', // Золотой заголовок
    marginBottom: 16,
    marginTop: 8,
    fontFamily: 'serif',
    textAlign: 'center',
  },
  cardText: {
    fontSize: 13,
    color: '#FFFFFF', // Белый текст
    marginTop: 8,
    fontFamily: 'serif',
  },
});
