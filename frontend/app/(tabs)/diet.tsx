import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Brand } from '@/constants/theme';
import { diet as fallbackDiet } from '../data/mockData';
import API from '@/utils/auth';
import MealCard from '@/components/MealCard';
import StatCard from '@/components/StatCard';
import GradientCard from '@/components/GradientCard';

export default function DietScreen() {
  const [diet, setDiet] = useState(fallbackDiet);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await API.get('/diet');
        if (mounted && res.data) setDiet(res.data);
      } catch (err) {
        // keep fallback
      }
    })();
    return () => { mounted = false };
  }, []);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Diet Plan</Text>
      <Text style={styles.subtitle}>Fuel your fire</Text>

      <GradientCard
        title={`Today's Intake`}
        subtitle={`${diet.intake.toLocaleString()} of ${diet.goal.toLocaleString()} cal goal`}
        badge=""
        colors={Brand.gradient}
      />

      <View style={styles.macrosRow}>
        <StatCard icon={'food-drumstick'} label="Protein" value={`${diet.macros.protein}g`} sub={'/ 160g'} progress={diet.macros.protein / 160} />
        <StatCard icon={'corn'} label="Carbs" value={`${diet.macros.carbs}g`} sub={'/ 200g'} progress={diet.macros.carbs / 200} />
        <StatCard icon={'oil'} label="Fats" value={`${diet.macros.fats}g`} sub={'/ 80g'} progress={diet.macros.fats / 80} />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}><MaterialCommunityIcons name="food" size={20} color={Brand.accent} style={{ marginRight: 8 }} /><Text style={styles.sectionTitle}>Today Meals</Text></View>
        {diet.meals.map(m => (
          <MealCard key={m.id} subtitle={m.name.split(' - ')[0]} name={m.name} calories={m.calories} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#07080A', paddingTop: 18 },
  container: { padding: 16, paddingBottom: 40 },
  title: { color: '#fff', fontSize: 28, fontWeight: '900', marginBottom: 4 },
  subtitle: { color: '#9CA3AF', marginBottom: 12 },
  macrosRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginTop: 10 },
  section: { marginTop: 18 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 8 },
});
