export const user = {
  name: 'Alex',
  avatar: null,
  createdAt: '2022-01-15T00:00:00.000Z',
  caloriesToday: 1420,
  workoutsThisWeek: 4,
  activeMinutes: 85,
  streak: 6,
};

export const todayWorkouts = [
  { id: 'w1', title: 'Morning HIIT', duration: '20 min', calories: 300, level: 'Intermediate', tags: ['Burpees', 'Mountain Climbers', 'Jump Squats'] },
  { id: 'w2', title: 'Push Day Strength', duration: '45 min', calories: 380, level: 'Intermediate', tags: ['Bench Press', 'Shoulder Press', 'Tricep Dips'] },
  { id: 'w3', title: 'Core Blast', duration: '15 min', calories: 200, level: 'Beginner', tags: ['Planks', 'Russian Twists'] },
];

export const workouts = [
  { id: 'f', title: 'Full Body Burn', featured: true, desc: '60 min · 500 cal · 8 exercises', duration: '60 min', calories: 500, level: 'Advanced', tags: ['Full Body', 'HIIT', 'Cardio'] },
  { id: 'p1', title: 'Push Day', level: 'Intermediate', duration: '50 min', calories: 380, tags: ['Bench Press', 'Shoulder Press', 'Tricep Dips'] },
  { id: 'p2', title: 'Pull Day', level: 'Intermediate', duration: '45 min', calories: 350, tags: ['Deadlift', 'Pull-ups', 'Barbell Rows'] },
  { id: 'l1', title: 'Leg Day', level: 'Advanced', duration: '55 min', calories: 420, tags: ['Squats', 'Leg Press', 'Lunges'] },
  { id: 'c1', title: 'Core & Abs', level: 'Beginner', duration: '25 min', calories: 200, tags: ['Planks', 'Russian Twists', 'Leg Raises'] },
  { id: 'h1', title: 'HIIT Cardio', level: 'Advanced', duration: '30 min', calories: 300, tags: ['Burpees', 'Mountain Climbers', 'Jump Squats'] },
];

export const diet = {
  macros: { protein: 85, carbs: 210, fats: 60 },
  meals: [
    { id: 'm1', name: 'Breakfast - Oats & Berries', calories: 420 },
    { id: 'm2', name: 'Lunch - Grilled Chicken Salad', calories: 560 },
    { id: 'm3', name: 'Snack - Protein Shake', calories: 220 },
    { id: 'm4', name: 'Dinner - Salmon & Veggies', calories: 520 },
  ],
  intake: 1700,
  goal: 2200,
};

export const progress = {
  weight: 78,
  bodyFat: 18,
  muscleMass: 33,
  history: [80, 79, 78.5, 78, 77.5, 78],
  achievements: [
    { id: 'a1', title: '7-Day Streak' },
    { id: 'a2', title: '1000 kcal Burned' },
  ],
};

// expo-router treats every file under `app/` as a route. Provide a harmless
// default export so the router doesn't warn about a missing default React
// component. This does not change the named exports used across the app.
export default function _mockDataPlaceholder() {
  return null;
}
