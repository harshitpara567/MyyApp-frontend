import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const { user } = useAuth();

  const bodyParts = [
    { name: 'Uda', image: '👤', color: '#FF6B6B' },
    { name: 'plecy', image: '💪', color: '#4ECDC4' },
    { name: 'Obliques', image: '🧘‍♂️', color: '#45B7D1' },
    { name: 'Lower B', image: '🦵', color: '#96CEB4' },
  ];

  const equipmentExercises = [
    { name: 'Treadmill', image: '🏃‍♀️', bgColor: '#FFF3E0' },
    { name: 'Leg Press', image: '🏋️‍♀️', bgColor: '#E8F5E8' },
  ];

  const workouts = [
    { name: 'Fat Burner', image: '🔥', bgColor: '#E3F2FD' },
    { name: 'Resistance', image: '💪', bgColor: '#FFF3E0' },
  ];

  const BodyPartCard = ({ item }) => (
    <TouchableOpacity style={styles.bodyPartCard}>
      <View style={[styles.bodyPartImageContainer, { backgroundColor: item.color + '20' }]}>
        <Text style={styles.bodyPartEmoji}>{item.image}</Text>
      </View>
      <Text style={styles.bodyPartName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const EquipmentCard = ({ item }) => (
    <TouchableOpacity style={[styles.equipmentCard, { backgroundColor: item.bgColor }]}>
      <Text style={styles.equipmentEmoji}>{item.image}</Text>
      <Text style={styles.equipmentName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const WorkoutCard = ({ item }) => (
    <TouchableOpacity style={[styles.workoutCard, { backgroundColor: item.bgColor }]}>
      <View style={styles.workoutImagePlaceholder}>
        <Text style={styles.workoutEmoji}>{item.image}</Text>
      </View>
      <View style={styles.workoutInfo}>
        <Text style={styles.workoutName}>{item.name}</Text>
        <TouchableOpacity style={styles.favoriteButton}>
          <Ionicons name="heart-outline" size={20} color="#999" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            {user?.profilePicture ? (
              <Image
                source={{ uri: `http://192.168.0.40:4000/${user.profilePicture}` }}
                style={styles.profileImage}
              />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <Text style={styles.profileImageText}>
                  {user?.name?.charAt(0)?.toUpperCase() || 'H'}
                </Text>
              </View>
            )}
          </View>
          <View style={styles.greetingContainer}>
            <Text style={styles.greeting}>Hey, {user?.name?.split(' ')[0] || 'User'} 👋</Text>
            <Text style={styles.subGreeting}>Stay Healthy Always</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Body Parts Exercises */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Body Parts Exercises</Text>
            <TouchableOpacity>
              <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {bodyParts.map((item, index) => (
              <BodyPartCard key={index} item={item} />
            ))}
          </ScrollView>
        </View>

        {/* Equipment-Based Exercises */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Equipment-Based Exercises</Text>
            <TouchableOpacity>
              <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {equipmentExercises.map((item, index) => (
              <EquipmentCard key={index} item={item} />
            ))}
          </ScrollView>
        </View>

        {/* Workouts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Workouts</Text>
            <TouchableOpacity>
              <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
          <View style={styles.workoutsGrid}>
            {workouts.map((item, index) => (
              <WorkoutCard key={index} item={item} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  // Header Styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#fff',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImageContainer: {
    marginRight: 12,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  profileImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  subGreeting: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  notificationButton: {
    padding: 8,
  },
  // Content Styles
  content: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  // Body Parts Cards
  bodyPartCard: {
    alignItems: 'center',
    marginRight: 20,
    width: 80,
  },
  bodyPartImageContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  bodyPartEmoji: {
    fontSize: 30,
  },
  bodyPartName: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  // Equipment Cards
  equipmentCard: {
    width: 150,
    height: 120,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    padding: 15,
  },
  equipmentEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  equipmentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  // Workout Cards
  workoutsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  workoutCard: {
    width: (width - 55) / 2,
    height: 150,
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
  },
  workoutImagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  workoutEmoji: {
    fontSize: 40,
  },
  workoutInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  favoriteButton: {
    padding: 4,
  },
});

export default HomeScreen;
