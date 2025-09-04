import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';
import MainTabs from '../components/TabNavigation/bottomBar';

// Import screens
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LoadingScreen from '../screens/LoadingScreen';
import OnboardingBMIScreen from '../screens/OnboardingBMIScreen';
import ShopScreen from '../screens/ShopScreen';
import ScheduleScreen from '../screens/ScheduleScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Stack Navigator
const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
};

// Main Tab Navigator
// const MainTabs = () => {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ focused, color, size }) => {
//           let iconName;

//           switch (route.name) {
//             case 'Home':
//               iconName = focused ? 'home' : 'home-outline';
//               break;
//             case 'Diet':
//               iconName = focused ? 'restaurant' : 'restaurant-outline';
//               break;
//             case 'Shop':
//               iconName = focused ? 'storefront' : 'storefront-outline';
//               break;
//             case 'Metrics':
//               iconName = focused ? 'stats-chart' : 'stats-chart-outline';
//               break;
//             case 'Schedule':
//               iconName = focused ? 'calendar' : 'calendar-outline';
//               break;
//             case 'Profile':
//               iconName = focused ? 'person' : 'person-outline';
//               break;
//             default:
//               iconName = 'home-outline';
//           }

//           return <Ionicons name={iconName} size={size} color={color} />;
//         },
//         tabBarActiveTintColor: '#FF6B6B',
//         tabBarInactiveTintColor: '#999',
//         headerShown: false,
//         tabBarStyle: {
//           height: 70,
//           paddingBottom: 10,
//           paddingTop: 10,
//           backgroundColor: '#fff',
//           borderTopWidth: 1,
//           borderTopColor: '#f0f0f0',
//         },
//         tabBarLabelStyle: {
//           fontSize: 12,
//           fontWeight: '500',
//         },
//       })}
//     >
//       <Tab.Screen name="Home" component={HomeScreen} />
//       <Tab.Screen name="Diet" component={DashboardScreen} />
//       <Tab.Screen name="Shop" component={SettingsScreen} />
//       <Tab.Screen name="Metrics" component={DashboardScreen} />
//       <Tab.Screen name="Schedule" component={SettingsScreen} />
//       <Tab.Screen name="Setting" component={SettingsScreen} />
//     </Tab.Navigator>
//   );
// };

// Main Stack Navigator for authenticated users
const MainStack = () => {
  const { user } = useAuth();
  const needsOnboarding = !user?.metrics;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {needsOnboarding ? (
        <Stack.Screen name="OnboardingBMI" component={OnboardingBMIScreen} />
      ) : (
        <Stack.Screen name="MainTabs" component={MainTabs} />
      )}
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{
          presentation: 'modal',
          headerShown: false,
        }}
      />
      <Stack.Screen name="Shop" component={ShopScreen} />
      <Stack.Screen name="Schedule" component={ScheduleScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;
