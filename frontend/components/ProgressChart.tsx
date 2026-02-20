import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Brand } from '@/constants/theme';

type Props = {
  values: number[];
  color?: string;
};

const ProgressChart: React.FC<Props> = ({ values, color = Brand.accent }) => {
  const max = Math.max(...values, 1);
  return (
    <View style={styles.row}>
      {values.map((v, i) => (
        <View key={i} style={styles.barContainer}>
          <View style={[styles.bar, { height: `${(v / max) * 100}%`, backgroundColor: color }]} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 100 },
  barContainer: { flex: 1, justifyContent: 'flex-end' },
  bar: { width: '70%', alignSelf: 'center', borderRadius: 8 },
});

export default ProgressChart;
