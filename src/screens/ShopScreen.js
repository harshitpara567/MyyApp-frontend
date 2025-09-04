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
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const ShopScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState(new Set());
  const [cart, setCart] = useState({});

  const fitnessAccessoryCategories = [
    {
      id: 1,
      title: 'Bags',
      icon: 'bag-outline',
      bgColor: '#EBF8FF',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&h=150&fit=crop'
    },
    {
      id: 2,
      title: 'Cardio Equipment',
      icon: 'watch-outline',
      bgColor: '#F0FDF4',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=150&fit=crop'
    },
    {
      id: 3,
      title: 'Clothing',
      icon: 'shirt-outline',
      bgColor: '#FAF5FF',
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=200&h=150&fit=crop'
    }
  ];

  const fitnessAccessories = [
    {
      id: 1,
      title: 'Balance Board',
      price: 49.99,
      rating: 4.5,
      reviews: 128,
      icon: 'fitness-outline',
      category: 'Equipment',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Barbell',
      price: 89.99,
      rating: 4.8,
      reviews: 256,
      icon: 'barbell-outline',
      category: 'Weights',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Dumbbells 3KG',
      price: 34.99,
      rating: 4.6,
      reviews: 189,
      icon: 'barbell-outline',
      category: 'Weights',
      isSpecial: true,
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=300&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Yoga Mat - Flowin',
      price: 24.99,
      rating: 4.4,
      reviews: 94,
      icon: 'leaf-outline',
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop'
    },
    {
      id: 5,
      title: 'Resistance Bands',
      price: 19.99,
      rating: 4.3,
      reviews: 167,
      icon: 'fitness-outline',
      category: 'Equipment',
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&h=200&fit=crop'
    },
    {
      id: 6,
      title: 'Kettlebell 8KG',
      price: 54.99,
      rating: 4.7,
      reviews: 203,
      icon: 'barbell-outline',
      category: 'Weights',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&h=200&fit=crop'
    }
  ];

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const addToCart = (item) => {
    setCart(prev => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1
    }));
  };

  const filteredAccessories = fitnessAccessories.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const cartItemsCount = Object.values(cart).reduce((sum, count) => sum + count, 0);

  const CategoryCard = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <View style={[styles.categoryImageContainer, { backgroundColor: item.bgColor }]}>
        <View style={styles.categoryIconCircle}>
          <Ionicons name={item.icon} size={32} color="#666" />
        </View>
      </View>
      <Text style={styles.categoryTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  const ProductCard = ({ item }) => (
    <TouchableOpacity style={styles.productCard}>
      <View style={styles.productImageContainer}>
        <View style={styles.productPlaceholder}>
          <Ionicons name={item.icon} size={40} color="#999" />
        </View>
        
        {item.isSpecial && (
          <View style={styles.specialTag}>
            <Text style={styles.specialText}>Popular</Text>
          </View>
        )}
        
        <TouchableOpacity 
          onPress={() => toggleFavorite(item.id)}
          style={styles.favoriteButton}
        >
          <Ionicons 
            name={favorites.has(item.id) ? "heart" : "heart-outline"} 
            size={16} 
            color={favorites.has(item.id) ? "#FF6B35" : "#666"} 
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.productInfo}>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.reviewsText}>({item.reviews})</Text>
        </View>
        
        <Text style={styles.productTitle}>{item.title}</Text>
        
        <View style={styles.priceContainer}>
          <Text style={styles.priceText}>${item.price}</Text>
          <TouchableOpacity 
            onPress={() => addToCart(item)}
            style={styles.addToCartButton}
          >
            <Ionicons name="bag-add" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const StatCard = ({ title, value }) => (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.mainTitle}>Shop</Text>
        <TouchableOpacity style={styles.cartButton}>
          <Ionicons name="bag-outline" size={24} color="#333" />
          {cartItemsCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartItemsCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search fitness equipment..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
        </View>

        {/* Fitness Accessory Category */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Fitness Accessory Category</Text>
            <Ionicons name="chevron-forward" size={20} color="#FF6B35" />
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {fitnessAccessoryCategories.map((category) => (
              <CategoryCard key={category.id} item={category} />
            ))}
          </ScrollView>
        </View>

        {/* Fitness Accessories Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Fitness Accessories</Text>
            <Ionicons name="chevron-forward" size={20} color="#FF6B35" />
          </View>
          
          <View style={styles.productsGrid}>
            {filteredAccessories.map((accessory) => (
              <ProductCard key={accessory.id} item={accessory} />
            ))}
          </View>
        </View>

        {/* Featured Section */}
        <View style={styles.featuredSection}>
          <Text style={styles.featuredTitle}>Featured Products</Text>
          <Text style={styles.featuredSubtitle}>Get the best deals on premium fitness equipment</Text>
          <TouchableOpacity style={styles.shopNowButton}>
            <Text style={styles.shopNowText}>Shop Now</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <StatCard title="Products" value="500+" />
          <StatCard title="Happy Users" value="50k+" />
          <StatCard title="Rating" value="4.8★" />
          <StatCard title="Support" value="24/7" />
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  cartButton: {
    position: 'relative',
    padding: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#FF6B35',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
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
  categoryImageContainer: {
    width: 140,
    height: 100,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryIconCircle: {
    width: 60,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 30,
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
    maxWidth: 140,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    width: (width - 60) / 2,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  productImageContainer: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  productPlaceholder: {
    flex: 1,
    backgroundColor: '#F1F3F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  specialTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  specialText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#fff',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 6,
    borderRadius: 15,
  },
  productInfo: {
    padding: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
    marginLeft: 4,
  },
  reviewsText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B35',
  },
  addToCartButton: {
    backgroundColor: '#FF6B35',
    padding: 8,
    borderRadius: 20,
  },
  featuredSection: {
    backgroundColor: '#FF6B35',
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  featuredSubtitle: {
    fontSize: 14,
    color: '#FFE4D6',
    marginBottom: 16,
  },
  shopNowButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  shopNowText: {
    color: '#FF6B35',
    fontWeight: '600',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 20,
  },
});

export default ShopScreen;