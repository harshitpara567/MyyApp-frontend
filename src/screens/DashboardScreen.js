import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  TextInput,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const dietCategories = [
    {
      id: 1,
      title: 'Dairy Diet',
      icon: 'nutrition-outline',
      bgColor: '#EBF8FF'
    },
    {
      id: 2,
      title: 'Dairy-Free Diet',
      icon: 'leaf-outline',
      bgColor: '#F0FDF4'
    },
    {
      id: 3,
      title: 'Keto Diet',
      icon: 'flame-outline',
      bgColor: '#FAF5FF'
    }
  ];

  const bestDiscoveries = [
    {
      id: 1,
      title: 'Havermout Ontbijt',
      icon: 'restaurant-outline',
      isPro: false
    },
    {
      id: 2,
      title: 'New diet',
      icon: 'fitness-outline',
      isPro: true
    }
  ];

  const CategoryCard = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <View style={[styles.categoryIconContainer, { backgroundColor: item.bgColor }]}>
        <View style={styles.categoryIconCircle}>
          <Ionicons name={item.icon} size={32} color="#666" />
        </View>
      </View>
      <Text style={styles.categoryTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  const DiscoveryCard = ({ item }) => (
    <TouchableOpacity style={styles.discoveryCard}>
      <View style={styles.discoveryImageContainer}>
        <View style={styles.discoveryPlaceholder}>
          <Ionicons name={item.icon} size={40} color="#999" />
        </View>
        {item.isPro && (
          <View style={styles.proTag}>
            <Text style={styles.proText}>Pro</Text>
          </View>
        )}
      </View>
      <Text style={styles.discoveryTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title and Heart */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>Diet</Text>
          <TouchableOpacity style={styles.heartButton}>
            <Ionicons name="heart" size={24} color="#FF6B35" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
        </View>

        {/* Diet Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Diet Categories</Text>
            <Ionicons name="chevron-forward" size={20} color="#FF6B35" />
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {dietCategories.map((category) => (
              <CategoryCard key={category.id} item={category} />
            ))}
          </ScrollView>
        </View>

        {/* Best Diet Discoveries */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Best Diet Discoveries</Text>
            <Ionicons name="chevron-forward" size={20} color="#FF6B35" />
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.discoveriesScroll}>
            {bestDiscoveries.map((discovery) => (
              <DiscoveryCard key={discovery.id} item={discovery} />
            ))}
          </ScrollView>
        </View>

        {/* Dietary Options */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Dietary Options</Text>
            <Ionicons name="chevron-forward" size={20} color="#FF6B35" />
          </View>
          
          <TouchableOpacity style={styles.dietaryOptionCard}>
            <View style={styles.dietaryImageContainer}>
              <View style={styles.dietaryPlaceholder}>
                <Ionicons name="restaurant" size={50} color="#999" />
              </View>
              <TouchableOpacity style={styles.heartButtonOverlay}>
                <Ionicons name="heart-outline" size={20} color="#666" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  heartButton: {
    padding: 8,
    borderRadius: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F3F4',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 32,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  categoriesScroll: {
    paddingLeft: 0,
  },
  categoryCard: {
    marginRight: 16,
    alignItems: 'center',
  },
  categoryIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryIconCircle: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
    maxWidth: 120,
  },
  discoveriesScroll: {
    paddingLeft: 0,
  },
  discoveryCard: {
    marginRight: 16,
  },
  discoveryImageContainer: {
    width: 180,
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 12,
  },
  discoveryPlaceholder: {
    flex: 1,
    backgroundColor: '#F1F3F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  proTag: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  proText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#fff',
  },
  discoveryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    maxWidth: 180,
  },
  dietaryOptionCard: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  dietaryImageContainer: {
    flex: 1,
    position: 'relative',
  },
  dietaryPlaceholder: {
    flex: 1,
    backgroundColor: '#F1F3F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartButtonOverlay: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 8,
    borderRadius: 20,
  },
});

export default DashboardScreen;