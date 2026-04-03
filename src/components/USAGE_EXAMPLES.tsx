/**
 * Example Usage of Responsive Layout Components
 * 
 * This file demonstrates how to use GridLayout, ResponsiveHeader,
 * and AdaptiveLayout in your application screens.
 */

import React from 'react';
import { View, Text } from 'react-native';
import { GridLayout, Card } from './GridLayout';
import { ResponsiveHeader, ResponsiveContainer } from './ResponsiveHeader';
import { 
  AdaptiveLayout, 
  FeatureCard, 
  StatsRow, 
  ResponsiveImage 
} from './AdaptiveLayout';

/**
 * Example 1: Grid Layout Usage
 * Creates a responsive 2-column grid that adapts to screen size
 */
export function GridLayoutExample() {
  return (
    <GridLayout columns={2} spacing={12}>
      <Card
        title="Product 1"
        subtitle="Description"
      >
        <Text>Content here</Text>
      </Card>
      <Card
        title="Product 2"
        subtitle="Description"
      >
        <Text>Content here</Text>
      </Card>
      <Card
        title="Product 3"
        subtitle="Description"
      >
        <Text>Content here</Text>
      </Card>
      <Card
        title="Product 4"
        subtitle="Description"
      >
        <Text>Content here</Text>
      </Card>
    </GridLayout>
  );
}

/**
 * Example 2: Responsive Header with Container
 * Creates a header with safe area handling and tablet-aware sidebar
 */
export function HeaderExample() {
  return (
    <>
      <ResponsiveHeader
        title="My App"
        leftAction={{
          icon: '☰',
          onPress: () => console.log('Menu pressed')
        }}
        rightAction={{
          icon: '⚙️',
          onPress: () => console.log('Settings pressed')
        }}
      />
      <ResponsiveContainer>
        <View style={{ padding: 16 }}>
          <Text>Main content goes here</Text>
        </View>
      </ResponsiveContainer>
    </>
  );
}

/**
 * Example 3: Adaptive Layout with Feature Cards
 * Full-page layout with header, content, and footer
 */
export function AdaptiveLayoutExample() {
  return (
    <AdaptiveLayout
      header={
        <View>
          <Text style={{ fontSize: 20, fontWeight: '700', color: '#fff' }}>
            Dashboard
          </Text>
        </View>
      }
      content={
        <View>
          {/* Statistics */}
          <StatsRow
            stats={[
              { label: 'Users', value: '2.4K' },
              { label: 'Revenue', value: '$42K' },
              { label: 'Growth', value: '24%' }
            ]}
          />

          {/* Feature Cards */}
          <FeatureCard
            icon="📊"
            title="Analytics"
            description="Track your performance metrics in real-time"
            variant="primary"
          />

          <FeatureCard
            icon="🎯"
            title="Targeting"
            description="Reach your audience with precision"
            variant="secondary"
          />

          <FeatureCard
            icon="🚀"
            title="Optimization"
            description="Maximize your conversion rates"
            variant="accent"
          />

          {/* Image Placeholder */}
          <ResponsiveImage source={{ uri: '' }} />
        </View>
      }
      footer={
        <View>
          <Text style={{ textAlign: 'center', color: '#666' }}>
            © 2026 My Company. All rights reserved.
          </Text>
        </View>
      }
    />
  );
}

/**
 * Example 4: Complete Screen Implementation
 * Combines all responsive components into a complete screen
 */
export function CompleteScreenExample() {
  return (
    <View style={{ flex: 1 }}>
      <ResponsiveHeader
        title="Responsive Demo"
        rightAction={{
          icon: 'ℹ️',
          onPress: () => console.log('Info pressed')
        }}
      />
      <ResponsiveContainer>
        <AdaptiveLayout
          content={
            <GridLayout columns={2} spacing={16}>
              <Card title="Item 1" subtitle="Tap for details">
                <Text>Feature 1 information</Text>
              </Card>
              <Card title="Item 2" subtitle="Tap for details">
                <Text>Feature 2 information</Text>
              </Card>
              <Card title="Item 3" subtitle="Tap for details">
                <Text>Feature 3 information</Text>
              </Card>
              <Card title="Item 4" subtitle="Tap for details">
                <Text>Feature 4 information</Text>
              </Card>
            </GridLayout>
          }
        />
      </ResponsiveContainer>
    </View>
  );
}

/**
 * Component Import Guide
 * 
 * GridLayout.tsx exports:
 * - GridLayout: Responsive grid container
 * - Card: Card component for grid items
 * 
 * ResponsiveHeader.tsx exports:
 * - ResponsiveHeader: Header with safe area handling
 * - ResponsiveContainer: Container with tablet sidebar support
 * 
 * AdaptiveLayout.tsx exports:
 * - AdaptiveLayout: Main adaptive layout component
 * - FeatureCard: Card for feature displays
 * - StatsRow: Component for statistics display
 * - ResponsiveImage: Responsive image placeholder
 */
