import React, { useState } from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../utils/AuthContext';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const { user } = useAuth();
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  const bodyParts = [
    { 
      name: 'Uda', 
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&h=200&fit=crop&crop=center',
      color: '#FF6B6B',
      exercises: ['Push-ups', 'Pull-ups', 'Chest Press']
    },
    { 
      name: 'plecy', 
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center',
      color: '#4ECDC4',
      exercises: ['Lat Pulldown', 'Rows', 'Deadlifts']
    },
    { 
      name: 'Obliques', 
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&h=200&fit=crop&crop=center',
      color: '#45B7D1',
      exercises: ['Russian Twists', 'Side Planks', 'Bicycle Crunches']
    },
    { 
      name: 'Lower B', 
      image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=200&h=200&fit=crop&crop=center',
      color: '#96CEB4',
      exercises: ['Squats', 'Lunges', 'Calf Raises']
    },
  ];

  const equipmentExercises = [
    { 
      name: 'Treadmill', 
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=300&h=200&fit=crop&crop=center',
      bgColor: '#FFF3E0',
      duration: '30 min',
      calories: '250 cal'
    },
    { 
      name: 'Leg Press', 
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=200&fit=crop&crop=center',
      bgColor: '#E8F5E8',
      duration: '45 min',
      calories: '180 cal'
    },
    { 
      name: 'Cable Machine', 
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop&crop=center',
      bgColor: '#E3F2FD',
      duration: '40 min',
      calories: '200 cal'
    },
  ];

  const workouts = [
    { 
      name: 'Fat Burner', 
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop&crop=center',
      bgColor: '#E3F2FD',
      duration: '45 min',
      level: 'Intermediate',
      isFavorite: false
    },
    { 
      name: 'Resistance', 
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop&crop=center',
      bgColor: '#FFF3E0',
      duration: '60 min',
      level: 'Advanced',
      isFavorite: true
    },
  ];

  const [favoriteWorkouts, setFavoriteWorkouts] = useState(
    workouts.map(workout => workout.isFavorite)
  );

  const toggleFavorite = (index) => {
    const newFavorites = [...favoriteWorkouts];
    newFavorites[index] = !newFavorites[index];
    setFavoriteWorkouts(newFavorites);
  };

  // Search filtering functions
  const filterBodyParts = () => {
    if (!searchQuery.trim()) return bodyParts;
    return bodyParts.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.exercises.some(exercise => 
        exercise.toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  };

  const filterEquipment = () => {
    if (!searchQuery.trim()) return equipmentExercises;
    return equipmentExercises.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filterWorkouts = () => {
    if (!searchQuery.trim()) return workouts;
    return workouts.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.level.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  // Get filtered data
  const filteredBodyParts = filterBodyParts();
  const filteredEquipment = filterEquipment();
  const filteredWorkouts = filterWorkouts();

  // Check if search has results
  const hasSearchResults = filteredBodyParts.length > 0 || filteredEquipment.length > 0 || filteredWorkouts.length > 0;
  const isSearching = searchQuery.trim().length > 0;

  const BodyPartCard = ({ item, index }) => (
    <TouchableOpacity 
      style={styles.bodyPartCard}
      activeOpacity={0.7}
      onPress={() => console.log(`Selected ${item.name} exercises`)}
    >
      <View style={styles.bodyPartImageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.bodyPartImage}
          resizeMode="cover"
        />
        <View style={[styles.bodyPartOverlay, { backgroundColor: item.color + '80' }]} />
      </View>
      <Text style={styles.bodyPartName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const EquipmentCard = ({ item, index }) => (
    <TouchableOpacity 
      style={[styles.equipmentCard, { backgroundColor: item.bgColor }]}
      activeOpacity={0.8}
      onPress={() => console.log(`Selected ${item.name}`)}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.equipmentImage}
        resizeMode="cover"
      />
      <View style={styles.equipmentOverlay}>
        <Text style={styles.equipmentName}>{item.name}</Text>
        <Text style={styles.equipmentInfo}>{item.duration} • {item.calories}</Text>
      </View>
    </TouchableOpacity>
  );

  const WorkoutCard = ({ item, index }) => (
    <TouchableOpacity 
      style={styles.workoutCard}
      activeOpacity={0.8}
      onPress={() => console.log(`Selected ${item.name} workout`)}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.workoutImage}
        resizeMode="cover"
      />
      <View style={styles.workoutOverlay}>
        <View style={styles.workoutInfo}>
          <Text style={styles.workoutName}>{item.name}</Text>
          <Text style={styles.workoutDetails}>{item.duration} • {item.level}</Text>
        </View>
        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={() => toggleFavorite(index)}
          activeOpacity={0.7}
        >
          <Ionicons 
            name={favoriteWorkouts[index] ? "heart" : "heart-outline"} 
            size={20} 
            color={favoriteWorkouts[index] ? "#FF6B6B" : "#999"} 
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.profileSection}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Profile')}
        >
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
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.notificationButton}
          activeOpacity={0.7}
          onPress={() => console.log('Notifications pressed')}
        >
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
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="#999" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Search Results or No Results Message */}
        {isSearching && !hasSearchResults && (
          <View style={styles.noResultsContainer}>
            <Ionicons name="search" size={48} color="#ccc" />
            <Text style={styles.noResultsText}>No results found</Text>
            <Text style={styles.noResultsSubtext}>Try searching for exercises, body parts, or workouts</Text>
          </View>
        )}

        {/* Body Parts Exercises */}
        {(!isSearching || filteredBodyParts.length > 0) && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Body Parts Exercises
                {isSearching && filteredBodyParts.length > 0 && (
                  <Text style={styles.resultCount}> ({filteredBodyParts.length})</Text>
                )}
              </Text>
              {!isSearching && (
                <TouchableOpacity 
                  activeOpacity={0.7}
                  onPress={() => console.log('View all body parts')}
                >
                  <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
                </TouchableOpacity>
              )}
            </View>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.horizontalScroll}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              {filteredBodyParts.map((item, index) => (
                <BodyPartCard key={index} item={item} index={index} />
              ))}
            </ScrollView>
          </View>
        )}

        {/* Equipment-Based Exercises */}
        {(!isSearching || filteredEquipment.length > 0) && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Equipment-Based Exercises
                {isSearching && filteredEquipment.length > 0 && (
                  <Text style={styles.resultCount}> ({filteredEquipment.length})</Text>
                )}
              </Text>
              {!isSearching && (
                <TouchableOpacity 
                  activeOpacity={0.7}
                  onPress={() => console.log('View all equipment')}
                >
                  <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
                </TouchableOpacity>
              )}
            </View>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.horizontalScroll}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              {filteredEquipment.map((item, index) => (
                <EquipmentCard key={index} item={item} index={index} />
              ))}
            </ScrollView>
          </View>
        )}

        {/* Workouts */}
        {(!isSearching || filteredWorkouts.length > 0) && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Workouts
                {isSearching && filteredWorkouts.length > 0 && (
                  <Text style={styles.resultCount}> ({filteredWorkouts.length})</Text>
                )}
              </Text>
              {!isSearching && (
                <TouchableOpacity 
                  activeOpacity={0.7}
                  onPress={() => console.log('View all workouts')}
                >
                  <Ionicons name="chevron-forward" size={20} color="#FF6B6B" />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.workoutsGrid}>
              {filteredWorkouts.map((item, index) => (
                <WorkoutCard key={index} item={item} index={index} />
              ))}
            </View>
          </View>
        )}

        {/* Add some bottom padding for better scrolling */}
        <View style={styles.bottomPadding} />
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
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileImageContainer: {
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 2,
  },
  subGreeting: {
    fontSize: 14,
    color: '#666',
  },
  notificationButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
  },
  
  // Content Styles
  content: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    fontWeight: '400',
  },
  
  section: {
    marginBottom: 30,
    backgroundColor: '#fff',
    paddingVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  horizontalScrollContent: {
    paddingRight: 20,
  },
  
  // Body Parts Cards
  bodyPartCard: {
    alignItems: 'center',
    marginRight: 20,
    width: 85,
  },
  bodyPartImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  bodyPartImage: {
    width: '100%',
    height: '100%',
  },
  bodyPartOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  bodyPartName: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    fontWeight: '600',
    maxWidth: 80,
  },
  
  // Equipment Cards
  equipmentCard: {
    width: 160,
    height: 140,
    borderRadius: 20,
    marginRight: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    position: 'relative',
  },
  equipmentImage: {
    width: '100%',
    height: '70%',
  },
  equipmentOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 12,
    paddingTop: 8,
  },
  equipmentName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 2,
  },
  equipmentInfo: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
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
    height: 180,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    position: 'relative',
  },
  workoutImage: {
    width: '100%',
    height: '100%',
  },
  workoutOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  workoutDetails: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  favoriteButton: {
    padding: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 10,
  },
  
  bottomPadding: {
    height: 20,
    backgroundColor: 'transparent',
  },
  
  // Search Styles
  noResultsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20,
  },
  resultCount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FF6B6B',
  },
});

export default HomeScreen;