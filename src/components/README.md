# Lab 12: Styling & Responsive Layouts

## Project 2, Step 5 - Responsive Design Implementation

**Student Name:** Nygyman Nurzhigit
**Date:** 3 April 2026

---

## Overview

This project implements professional responsive layouts for a React Native mobile application using Flexbox principles and React Native's styling system. The implementation includes three main responsive components that adapt to different device sizes and orientations.

## Components Created

### 1. GridLayout.tsx (Task 1 - 30 points)

**Purpose:** Responsive grid system for content organization

**Features:**
- Dynamic grid layout with configurable columns
- Automatic calculation of item widths based on screen size
- Proper spacing between grid items
- Card component for consistent content presentation
- Flexbox implementation with `flexDirection: 'row'` and `justifyContent: 'flex-start'`

**Usage:**
```typescript
import { GridLayout, Card } from './src/components/GridLayout';

<GridLayout columns={2} spacing={12}>
  <Card title="Card 1" subtitle="Subtitle">Content</Card>
  <Card title="Card 2" subtitle="Subtitle">Content</Card>
</GridLayout>
```

**Key Flexbox Properties:**
- `flex: 1` for flexible item sizing
- `flexDirection: 'row'` for horizontal layout
- `justifyContent: 'flex-start'` for item alignment
- Dynamic width calculation: `(width - spacing * (columns + 1)) / columns`

---

### 2. ResponsiveHeader.tsx (Task 2 - 35 points)

**Purpose:** Safe area aware header component with platform-specific handling

**Features:**
- SafeAreaView integration for notch/home indicator handling
- useSafeAreaInsets() hook for precise inset management
- Platform-specific StatusBar configuration
- Responsive title sizing (larger on tablets)
- Left and right action buttons support
- Landscape/tablet layout awareness

**Usage:**
```typescript
import { ResponsiveHeader, ResponsiveContainer } from './src/components/ResponsiveHeader';

<ResponsiveHeader
  title="My App"
  leftAction={{ icon: '☰', onPress: () => {} }}
  rightAction={{ icon: '⚙️', onPress: () => {} }}
/>
<ResponsiveContainer>
  {/* Main content */}
</ResponsiveContainer>
```

**Safe Area Handling:**
- Wraps content in SafeAreaView to prevent content overlap
- Uses `useSafeAreaInsets()` for precise padding calculations
- Platform-specific adjustments: `Platform.OS === 'android'` for StatusBar height
- Android: Additional top padding for StatusBar
- iOS: Automatic safe area handling

**Responsive Features:**
- Tablet detection: `width >= 768`
- Landscape detection: `width > height`
- Dynamic title sizing: larger on tablets
- Tab/sidebar layout on tablets (ResponsiveContainer)

---

### 3. AdaptiveLayout.tsx (Task 3 - 35 points)

**Purpose:** Adaptive content layout system with variant components

**Features:**
- Header, content, and footer sections
- Landscape and tablet-optimized layouts
- FeatureCard component with variant styling (primary/secondary/accent)
- StatsRow component for displaying statistics
- ResponsiveImage placeholder component
- PhoneLayout vs TabletLayout automatic selection

**Usage:**
```typescript
import { 
  AdaptiveLayout, 
  FeatureCard, 
  StatsRow, 
  ResponsiveImage 
} from './src/components/AdaptiveLayout';

<AdaptiveLayout
  header={<Text>Header</Text>}
  content={
    <>
      <FeatureCard
        icon="🎯"
        title="Feature"
        description="Description"
        variant="primary"
      />
      <StatsRow
        stats={[
          { label: 'Users', value: '1.2K' },
          { label: 'Sessions', value: '45K' }
        ]}
      />
    </>
  }
  footer={<Text>Footer</Text>}
/>
```

**Responsive Behavior:**
- Phone: Single column layout (16px horizontal padding)
- Tablet: 2-column grid layout (width: '48%' per item)
- Landscape: Row flex direction for side-by-side content
- Automatic ScrollView with adaptive padding

**Feature Cards:**
- Three variants: primary (white), secondary (light blue), accent (light orange)
- Icon + Title + Description layout
- Centered content with shadow effects
- Responsive padding and shadow on tablets

**Stats Component:**
- Horizontal row of statistics
- Responsive font sizes (24/32px based on device)
- Color-coded values in blue (#0066cc)

---

## Flexbox Implementation Details

### Container Properties Used

| Property | Values | Purpose |
|----------|--------|---------|
| `flexDirection` | 'row', 'column' | Defines main axis direction |
| `justifyContent` | 'flex-start', 'center', 'space-between', 'space-around' | Alignment along main axis |
| `alignItems` | 'flex-start', 'center', 'flex-end', 'stretch' | Alignment along cross axis |
| `flex` | 1 | Growth factor for child elements |
| `flexWrap` | 'wrap' | Allows items to wrap to next line |

### Common Patterns Applied

```typescript
// Center content
<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>

// Row with space between
<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

// Equal width columns
<View style={{ flexDirection: 'row' }}>
  <View style={{ flex: 1 }} />
  <View style={{ flex: 1 }} />
</View>

// Grid layout
<View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
  <View style={{ width: '48%', marginBottom: 16 }} /> {/* Items */}
</View>
```

---

## Responsive Design Patterns

### Device Detection

```typescript
const { width, height } = useWindowDimensions();
const isTablet = width >= 768;        // Tablet threshold
const isLandscape = width > height;   // Orientation check
```

### Platform-Specific Styling

```typescript
// StatusBar handling
<StatusBar
  barStyle="light-content"
  backgroundColor="#0066cc"
  translucent={Platform.OS === 'android'}
/>

// Safe area adjustments
paddingTop: Platform.OS === 'android' ? insets.top : 0
```

### Dynamic Sizing

```typescript
// Grid item calculation
const itemWidth = (width - spacing * (columns + 1)) / columns;

// Responsive padding
padding: isTablet ? 24 : 16
```

---

## Safe Area Handling

The implementation uses two approaches:

1. **SafeAreaView:** Wraps entire header section
   - Automatically handles notch and home indicator
   - Platform-aware padding application

2. **useSafeAreaInsets() Hook:** Precise control
   - Returns inset values: `{ top, bottom, left, right }`
   - Used in ResponsiveContainer for precise padding
   - Example: `paddingTop: insets.top + 56`

---

## Styling Specifications

### Color Scheme
- Primary Blue: `#0066cc`
- Background: `#f5f5f5`
- Cards: `#ffffff`
- Text Primary: `#333`
- Text Secondary: `#666`
- Borders: `#e0e0e0`

### Shadows
- **iOS:** `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`
- **Android:** `elevation` (0-24)
- Standard shadow: `elevation: 3` or `elevation: 4`

### Typography
- Headers: fontSize 18-22, fontWeight '600'-'700'
- Body: fontSize 14-16, fontWeight '400'
- Labels: fontSize 12-14, uppercase

### Border Radius
- Cards: `borderRadius: 12-16`
- Buttons: `borderRadius: 20` (circular)
- Images: `borderRadius: 8`

---

## Testing Recommendations

### Device Sizes to Test
1. **Phone Portrait:** 375×812px (iPhone-like)
2. **Phone Landscape:** 812×375px
3. **Tablet:** 768×1024px or larger

### Features to Verify
- ✅ Grid items display correctly with proper spacing
- ✅ SafeAreaView prevents content overlap on notched devices
- ✅ Header adjusts size on tablets
- ✅ Sidebar navigation appears on tablets
- ✅ Cards scale responsively
- ✅ Stats row adjusts font sizes
- ✅ ScrollView proper height and padding
- ✅ Platform-specific shadows render correctly

---

## File Structure

```
src/
├── components/
│   ├── GridLayout.tsx          (Responsive grid system)
│   ├── ResponsiveHeader.tsx    (Safe area header)
│   └── AdaptiveLayout.tsx      (Adaptive layouts & cards)
```

---

## TypeScript Compliance

All components are fully typed with:
- Explicit interface definitions for props
- Type-safe callbacks
- Proper React component typing
- No implicit `any` types

---

## References

- React Native Documentation: Flexbox Layout
- React Native Styling & StyleSheet API
- Chapter 18: Building Responsive Layouts with Flexbox
  - Introducing Flexbox (p. 280)
  - React Native styles (p. 281)
  - Building Flexbox layouts (p. 285)
  - Flexible grids (p. 294)

---

## Deliverables Checklist

- ✅ GridLayout.tsx - Responsive grid with Card component
- ✅ ResponsiveHeader.tsx - Safe area header & container
- ✅ AdaptiveLayout.tsx - Adaptive layouts with feature cards & stats
- ✅ Flexbox implementation throughout all components
- ✅ Safe area handling on all screens
- ✅ Responsive sizing based on device type
- ✅ Platform-specific styling (iOS/Android)
- ✅ TypeScript type safety
- ✅ Comprehensive documentation (this README)

---

**Date Completed:** April 3, 2026
