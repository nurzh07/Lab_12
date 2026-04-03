import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
  TouchableOpacity,
  Platform,
  StatusBar
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ResponsiveHeaderProps {
  title: string;
  leftAction?: {
    icon: string;
    onPress: () => void;
  };
  rightAction?: {
    icon: string;
    onPress: () => void;
  };
}

export function ResponsiveHeader({
  title,
  leftAction,
  rightAction
}: ResponsiveHeaderProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = width >= 768;

  return (
    <SafeAreaView style={[styles.safeArea, { paddingTop: 0 }]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#8B0000"
        translucent={Platform.OS === 'android'}
      />
      <View
        style={[
          styles.header,
          {
            paddingTop: Platform.OS === 'android' ? insets.top : 0,
            height: 56 + (Platform.OS === 'android' ? insets.top : 0),
          }
        ]}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            {leftAction && (
              <TouchableOpacity
                style={styles.headerButton}
                onPress={leftAction.onPress}
              >
                <Text style={styles.headerIcon}>{leftAction.icon}</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.headerCenter}>
            <Text
              style={[
                styles.headerTitle,
                isTablet && styles.headerTitleTablet
              ]}
              numberOfLines={1}
            >
              {title}
            </Text>
          </View>
          <View style={styles.headerRight}>
            {rightAction && (
              <TouchableOpacity
                style={styles.headerButton}
                onPress={rightAction.onPress}
              >
                <Text style={styles.headerIcon}>{rightAction.icon}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

interface ResponsiveContainerProps {
  children: React.ReactNode;
}

export function ResponsiveContainer({ children }: ResponsiveContainerProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isTablet = width >= 768;
  const isLandscape = width > height;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 56 }
      ]}
    >
      {isTablet ? (
        <View style={styles.tabletContainer}>
          <View style={styles.tabletSidebar}>
            <Text style={styles.sidebarText}>Navigation</Text>
          </View>
          <View style={styles.tabletContent}>
            {children}
          </View>
        </View>
      ) : isLandscape ? (
        <View style={styles.landscapeContainer}>
          <View style={styles.landscapeSidebar}>
            <Text style={styles.sidebarTextLandscape}>Nav</Text>
          </View>
          <View style={styles.landscapeContent}>
            {children}
          </View>
        </View>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#8B0000', // Темно-красный как в GoT
  },
  header: {
    backgroundColor: '#8B0000', // Темно-красный
    borderBottomWidth: 2,
    borderBottomColor: '#FFD700', // Золотая рамка
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    height: 56,
  },
  headerLeft: {
    width: 48,
    alignItems: 'flex-start',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerRight: {
    width: 48,
    alignItems: 'flex-end',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    fontSize: 20,
    color: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFD700', // Золотой текст
    fontFamily: 'serif', // Средневековый шрифт
  },
  headerTitleTablet: {
    fontSize: 22,
  },
  container: {
    flex: 1,
    backgroundColor: '#2F2F2F', // Темно-серый фон
  },
  tabletContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  tabletSidebar: {
    width: 250,
    backgroundColor: '#1a1a1a', // Темный фон боковой панели
    borderRightWidth: 2,
    borderRightColor: '#FFD700', // Золотая рамка
    paddingTop: 20,
    alignItems: 'center',
  },
  sidebarText: {
    fontSize: 16,
    color: '#FFD700', // Золотой текст
    fontFamily: 'serif',
  },
  tabletContent: {
    flex: 1,
    padding: 20,
  },
  landscapeContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  landscapeSidebar: {
    width: 80,
    backgroundColor: '#1a1a1a',
    borderRightWidth: 1,
    borderRightColor: '#FFD700',
    paddingTop: 10,
    alignItems: 'center',
  },
  sidebarTextLandscape: {
    fontSize: 12,
    color: '#FFD700',
    fontFamily: 'serif',
    transform: [{ rotate: '-90deg' }],
  },
  landscapeContent: {
    flex: 1,
    padding: 12,
  },
});
