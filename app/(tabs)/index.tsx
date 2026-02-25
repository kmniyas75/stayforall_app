import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../src/store';
import { logoutUser } from '../../src/store/userSlice';
import { useRouter } from 'expo-router';

// Premium UI implementation for StayForAll
const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    await dispatch(logoutUser() as any);
    router.replace('/(auth)/login');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name || 'Guest'}!</Text>
          <Text style={styles.subGreeting}>Welcome back to StayForAll</Text>
        </View>
        <Image
          source={{ uri: user?.profilePic || 'https://i.pravatar.cc/150?img=11' }}
          style={styles.profilePic}
        />
      </View>

      {/* Hero Section */}
      <View style={styles.heroCard}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2670&auto=format&fit=crop' }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Discover Your Next Home</Text>
          <Text style={styles.heroSubtitle}>Explore verified properties around you with full support from our community to ensure a great stay.</Text>
          <TouchableOpacity style={styles.heroBtn}>
            <Text style={styles.heroBtnText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsContainer}>
        {['🔍 Search', '📅 Bookings', '💬 Messages', '⭐ Favorites'].map((action, index) => (
          <TouchableOpacity key={index} style={styles.actionBox}>
            <Text style={styles.actionText}>{action}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Trending Section */}
      <Text style={styles.sectionTitle}>Trending Properties</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        {[1, 2, 3].map((item) => (
          <View key={item} style={styles.propertyCard}>
            <Image
              source={{ uri: `https://images.unsplash.com/photo-156044820${item}-r57o7r25m6n?auto=format&fit=crop&q=80&w=600` }}
              style={styles.propertyImg}
            />
            <View style={styles.propertyInfo}>
              <Text style={styles.propertyTitle}>Modern Apartment {item}</Text>
              <Text style={styles.propertyLocation}>Berlin, Germany</Text>
              <Text style={styles.propertyPrice}>€{600 + item * 100} / month</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 60, // Adjust for safe area
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A202C',
  },
  subGreeting: {
    fontSize: 14,
    color: '#718096',
    marginTop: 4,
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#4299E1',
  },
  heroCard: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
    height: 220,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 20,
    justifyContent: 'flex-end',
  },
  heroTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroSubtitle: {
    color: '#E2E8F0',
    fontSize: 13,
    marginBottom: 15,
    lineHeight: 18,
  },
  heroBtn: {
    backgroundColor: '#3182CE',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  heroBtnText: {
    color: '#FFF',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3748',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
  },
  actionBox: {
    width: '45%',
    backgroundColor: '#FFF',
    margin: '2.5%',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  actionText: {
    color: '#4A5568',
    fontWeight: '600',
    fontSize: 15,
  },
  horizontalScroll: {
    paddingLeft: 20,
    marginBottom: 30,
  },
  propertyCard: {
    width: width * 0.6,
    marginRight: 15,
    backgroundColor: '#FFF',
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  propertyImg: {
    width: '100%',
    height: 140,
  },
  propertyInfo: {
    padding: 15,
  },
  propertyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A202C',
  },
  propertyLocation: {
    fontSize: 13,
    color: '#718096',
    marginTop: 4,
  },
  propertyPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3182CE',
    marginTop: 8,
  },
  logoutBtn: {
    margin: 20,
    marginBottom: 40,
    backgroundColor: '#FC8181',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
