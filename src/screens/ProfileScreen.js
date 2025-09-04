import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Modal,
  ActivityIndicator,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useAuth } from '../utils/AuthContext';
import Header from '../components/TabNavigation/Header';
import api from '../services/api';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  const { user, updateUser } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  
  // Animation values
  const editModeAnim = useRef(new Animated.Value(0)).current;
  const profileImageAnim = useRef(new Animated.Value(1)).current;
  const cardAnimations = useRef([
    new Animated.Value(0),
    new Animated.Value(0)
  ]).current;
  const modalAnim = useRef(new Animated.Value(0)).current;

  // Animate cards on mount
  React.useEffect(() => {
    Animated.stagger(150, [
      Animated.timing(cardAnimations[0], {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(cardAnimations[1], {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleUpdateProfile = async () => {
    if (!name || !email) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const response = await api.put('/profile', { name, email });
      updateUser(response.data.data);
      toggleEditMode();
      
      // Success animation
      Animated.sequence([
        Animated.timing(profileImageAnim, {
          toValue: 1.2,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(profileImageAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
      
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const toggleEditMode = () => {
    const newEditMode = !editMode;
    setEditMode(newEditMode);
    
    if (!newEditMode) {
      setName(user?.name || '');
      setEmail(user?.email || '');
    }
    
    Animated.timing(editModeAnim, {
      toValue: newEditMode ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const showImageModal = () => {
    setImageModalVisible(true);
    Animated.timing(modalAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const hideImageModal = () => {
    Animated.timing(modalAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setImageModalVisible(false);
    });
  };

  const pickImage = async (source) => {
    hideImageModal();
    
    try {
      let result;
      
      if (source === 'camera') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Camera permission is required to take photos');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      } else {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission needed', 'Gallery permission is required to select photos');
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets[0]) {
        await uploadProfilePicture(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Image picker error:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const uploadProfilePicture = async (uri) => {
    setLoading(true);
    
    // Start loading animation
    Animated.timing(profileImageAnim, {
      toValue: 0.8,
      duration: 200,
      useNativeDriver: true,
    }).start();
    
    try {
      const formData = new FormData();
      formData.append('profilePicture', {
        uri,
        type: 'image/jpeg',
        name: 'profile.jpg',
      });

      const response = await api.put('/profile/picture', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      updateUser(response.data.data);
      
      // Success animation
      Animated.sequence([
        Animated.timing(profileImageAnim, {
          toValue: 1.1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(profileImageAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
      
      Alert.alert('Success', 'Profile picture updated successfully');
    } catch (error) {
      Animated.timing(profileImageAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
      Alert.alert('Error', error.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const ProfileImage = () => {
    if (user?.profilePicture) {
      return (
        <Animated.View style={{ transform: [{ scale: profileImageAnim }] }}>
          <Image
            source={{ uri: `http://192.168.0.40:4000/${user.profilePicture}` }}
            style={styles.profileImage}
          />
          {loading && (
            <View style={styles.imageLoadingOverlay}>
              <ActivityIndicator color="#fff" size="small" />
            </View>
          )}
        </Animated.View>
      );
    }
    
    return (
      <Animated.View style={{ transform: [{ scale: profileImageAnim }] }}>
        <View style={styles.profileImagePlaceholder}>
          <Text style={styles.profileImageText}>
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </Text>
          {loading && (
            <View style={styles.imageLoadingOverlay}>
              <ActivityIndicator color="#fff" size="small" />
            </View>
          )}
        </View>
      </Animated.View>
    );
  };

  const InfoCard = ({ children, animationIndex, style }) => (
    <Animated.View
      style={[
        styles.infoCard,
        {
          opacity: cardAnimations[animationIndex],
          transform: [
            {
              translateY: cardAnimations[animationIndex].interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0],
              }),
            },
          ],
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );

  const metrics = user?.metrics;

  return (
    <View style={styles.container}>
      <Header title="Profile" />
      
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Profile Header with Beautiful Background */}
        <View style={styles.profileSection}>
          <View style={styles.imageContainer}>
            <ProfileImage />
            <TouchableOpacity
              style={styles.editImageButton}
              onPress={showImageModal}
              activeOpacity={0.8}
            >
              <View style={styles.editImageButtonCircle}>
                <Ionicons name="camera" size={18} color="#fff" />
              </View>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          
          {/* Decorative elements */}
          <View style={styles.decorativeCircle1} />
          <View style={styles.decorativeCircle2} />
          <View style={styles.decorativeCircle3} />
        </View>

        <View style={styles.infoSection}>
          {/* Personal Information Card */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <TouchableOpacity
              style={[
                styles.editButton,
                editMode && styles.editButtonActive
              ]}
              onPress={toggleEditMode}
              activeOpacity={0.7}
            >
              <Animated.View
                style={{
                  transform: [
                    {
                      rotate: editModeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '180deg'],
                      }),
                    },
                  ],
                }}
              >
                <Ionicons 
                  name={editMode ? "close-circle" : "create"} 
                  size={24} 
                  color={editMode ? "#ff6b6b" : "#667eea"} 
                />
              </Animated.View>
            </TouchableOpacity>
          </View>

          <InfoCard animationIndex={0}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>
                <Ionicons name="person" size={16} color="#667eea" /> Full Name
              </Text>
              {editMode ? (
                <Animated.View
                  style={{
                    opacity: editModeAnim,
                    transform: [
                      {
                        translateX: editModeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [20, 0],
                        }),
                      },
                    ],
                  }}
                >
                  <TextInput
                    style={[styles.infoInput, styles.animatedInput]}
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                    placeholderTextColor="#999"
                  />
                </Animated.View>
              ) : (
                <Text style={styles.infoValue}>{user?.name}</Text>
              )}
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>
                <Ionicons name="mail" size={16} color="#667eea" /> Email
              </Text>
              {editMode ? (
                <Animated.View
                  style={{
                    opacity: editModeAnim,
                    transform: [
                      {
                        translateX: editModeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [20, 0],
                        }),
                      },
                    ],
                  }}
                >
                  <TextInput
                    style={[styles.infoInput, styles.animatedInput]}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholderTextColor="#999"
                  />
                </Animated.View>
              ) : (
                <Text style={styles.infoValue}>{user?.email}</Text>
              )}
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>
                <Ionicons name="calendar" size={16} color="#667eea" /> Member Since
              </Text>
              <Text style={styles.infoValue}>
                {new Date(user?.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Text>
            </View>
          </InfoCard>

          {/* Health Metrics Card */}
          {metrics && (
            <InfoCard animationIndex={1} style={{ marginTop: 20 }}>
              <View style={styles.metricsHeader}>
                <View style={styles.metricsHeaderIcon}>
                  <Ionicons name="fitness" size={22} color="#fff" />
                </View>
                <Text style={styles.metricsTitle}>Health Metrics</Text>
              </View>
              
              <View style={styles.metricsGrid}>
                <View style={[styles.metricItem, styles.metricItemBMI]}>
                  <Text style={styles.metricValue}>{metrics?.bmi ?? '--'}</Text>
                  <Text style={styles.metricLabel}>BMI</Text>
                </View>
                <View style={[styles.metricItem, styles.metricItemAge]}>
                  <Text style={styles.metricValue}>{metrics?.age ?? '--'}</Text>
                  <Text style={styles.metricLabel}>Age</Text>
                </View>
                <View style={[styles.metricItem, styles.metricItemHeight]}>
                  <Text style={styles.metricValue}>
                    {metrics?.heightCm ? `${metrics.heightCm}` : '--'}
                  </Text>
                  <Text style={styles.metricLabel}>Height (cm)</Text>
                </View>
                <View style={[styles.metricItem, styles.metricItemWeight]}>
                  <Text style={styles.metricValue}>
                    {metrics?.weightKg ? `${metrics.weightKg}` : '--'}
                  </Text>
                  <Text style={styles.metricLabel}>Weight (kg)</Text>
                </View>
              </View>
              
              <View style={styles.infoDivider} />
              
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>
                  <Ionicons name="person-outline" size={16} color="#667eea" /> Gender
                </Text>
                <Text style={styles.infoValue}>{metrics?.gender ?? '--'}</Text>
              </View>
            </InfoCard>
          )}

          {/* Save Button */}
          {editMode && (
            <Animated.View
              style={{
                opacity: editModeAnim,
                transform: [
                  {
                    translateY: editModeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [50, 0],
                    }),
                  },
                ],
              }}
            >
              <TouchableOpacity
                style={[styles.saveButton, loading && styles.saveButtonDisabled]}
                onPress={handleUpdateProfile}
                disabled={loading}
                activeOpacity={0.8}
              >
                <View style={styles.saveButtonContent}>
                  {loading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <>
                      <Ionicons name="checkmark-circle" size={22} color="#fff" />
                      <Text style={styles.saveButtonText}>Save Changes</Text>
                    </>
                  )}
                </View>
              </TouchableOpacity>
            </Animated.View>
          )}
        </View>
      </ScrollView>

      {/* Enhanced Image Picker Modal */}
      <Modal
        visible={imageModalVisible}
        transparent={true}
        animationType="none"
        onRequestClose={hideImageModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.blurOverlay} />
          <Animated.View
            style={[
              styles.imageModal,
              {
                opacity: modalAnim,
                transform: [
                  {
                    translateY: modalAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [300, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Update Profile Picture</Text>
            
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => pickImage('camera')}
              activeOpacity={0.7}
            >
              <View style={[styles.modalOptionIcon, styles.cameraIcon]}>
                <Ionicons name="camera" size={24} color="#fff" />
              </View>
              <View style={styles.modalOptionContent}>
                <Text style={styles.modalOptionText}>Take Photo</Text>
                <Text style={styles.modalOptionSubtext}>Use your camera</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => pickImage('gallery')}
              activeOpacity={0.7}
            >
              <View style={[styles.modalOptionIcon, styles.galleryIcon]}>
                <Ionicons name="images" size={24} color="#fff" />
              </View>
              <View style={styles.modalOptionContent}>
                <Text style={styles.modalOptionText}>Choose from Gallery</Text>
                <Text style={styles.modalOptionSubtext}>Select from photos</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.modalCancel}
              onPress={hideImageModal}
              activeOpacity={0.7}
            >
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 20,
    marginBottom: 20,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#667eea',
  },
  decorativeCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -50,
    right: -50,
  },
  decorativeCircle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: -30,
    left: -30,
  },
  decorativeCircle3: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: 20,
    left: -20,
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 25,
  },
  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 5,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  profileImagePlaceholder: {
    width: 130,
    height: 130,
    borderRadius: 65,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: '#764ba2',
  },
  profileImageText: {
    color: '#fff',
    fontSize: 50,
    fontWeight: '800',
  },
  imageLoadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 65,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editImageButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
  },
  editImageButtonCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#fff',
    backgroundColor: '#ff6b6b',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userName: {
    fontSize: 30,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  userEmail: {
    fontSize: 17,
    color: 'rgba(255,255,255,0.9)',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    fontWeight: '500',
  },
  infoSection: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333',
  },
  editButton: {
    padding: 12,
    borderRadius: 30,
    backgroundColor: 'rgba(102, 126, 234, 0.15)',
  },
  editButtonActive: {
    backgroundColor: 'rgba(255, 107, 107, 0.15)',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },
  infoItem: {
    padding: 22,
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 18,
    color: '#333',
    fontWeight: '700',
  },
  infoInput: {
    fontSize: 18,
    color: '#333',
    borderBottomWidth: 2,
    borderBottomColor: '#667eea',
    paddingVertical: 10,
    fontWeight: '700',
  },
  animatedInput: {
    backgroundColor: 'rgba(102, 126, 234, 0.08)',
    paddingHorizontal: 15,
    borderRadius: 10,
    borderBottomWidth: 0,
  },
  infoDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },
  metricsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 22,
    paddingBottom: 18,
  },
  metricsHeaderIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  metricsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 22,
    paddingBottom: 15,
  },
  metricItem: {
    width: '50%',
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 8,
  },
  metricItemBMI: {
    backgroundColor: 'rgba(102, 126, 234, 0.08)',
  },
  metricItemAge: {
    backgroundColor: 'rgba(255, 107, 107, 0.08)',
  },
  metricItemHeight: {
    backgroundColor: 'rgba(52, 199, 89, 0.08)',
  },
  metricItemWeight: {
    backgroundColor: 'rgba(255, 149, 0, 0.08)',
  },
  metricValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#667eea',
    marginBottom: 6,
  },
  metricLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  saveButton: {
    marginTop: 30,
    marginBottom: 10,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#667eea',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  saveButtonDisabled: {
    opacity: 0.7,
  },
  saveButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#667eea',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '800',
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  blurOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  imageModal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 28,
    paddingTop: 15,
  },
  modalHandle: {
    width: 45,
    height: 5,
    backgroundColor: '#ddd',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 25,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 6,
    marginBottom: 10,
    backgroundColor: 'rgba(102, 126, 234, 0.03)',
    borderRadius: 15,
  },
  modalOptionIcon: {
    width: 55,
    height: 55,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },
  cameraIcon: {
    backgroundColor: '#667eea',
  },
  galleryIcon: {
    backgroundColor: '#ff6b6b',
  },
  modalOptionContent: {
    flex: 1,
  },
  modalOptionText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 3,
  },
  modalOptionSubtext: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  modalCancel: {
    marginTop: 20,
    paddingVertical: 20,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
  },
  modalCancelText: {
    fontSize: 18,
    color: '#ff6b6b',
    fontWeight: '700',
  },
});

export default ProfileScreen;