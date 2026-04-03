import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

interface GridLayoutProps {
  children: React.ReactNode;
  columns?: number;
  spacing?: number;
}

export function GridLayout({
  children,
  columns = 2,
  spacing = 12
}: GridLayoutProps) {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  // В landscape режиме используем больше колонок и учитываем padding
  const actualColumns = isLandscape ? Math.max(columns + 1, 3) : columns;
  const containerPadding = spacing * 2; // padding слева и справа
  const availableWidth = width - containerPadding;
  const itemWidth = (availableWidth - spacing * (actualColumns - 1)) / actualColumns;

  const items = React.Children.toArray(children);
  const rows: React.ReactNode[][] = [];

  for (let i = 0; i < items.length; i += actualColumns) {
    rows.push(items.slice(i, i + actualColumns));
  }

  return (
    <View style={[styles.container, { padding: spacing }]}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={[styles.row, { marginBottom: spacing }]}>
          {row.map((item, colIndex) => (
            <View
              key={colIndex}
              style={[
                styles.item,
                {
                  width: itemWidth,
                  marginRight: colIndex < actualColumns - 1 ? spacing : 0
                }
              ]}
            >
              {item}
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

interface CardProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function Card({ title, subtitle, children }: CardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {subtitle && <Text style={styles.cardSubtitle}>{subtitle}</Text>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  item: {
    flex: 1,
  },
  card: {
    backgroundColor: '#1a1a1a', // Темный фон карточек
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFD700', // Золотая рамка
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFD700', // Золотой заголовок
    marginBottom: 4,
    fontFamily: 'serif',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#FFFFFF', // Белый подзаголовок
    marginBottom: 8,
    fontFamily: 'serif',
  },
});
