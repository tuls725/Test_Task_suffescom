import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';

type UserDetailRouteProp = RouteProp<RootStackParamList, 'UserDetail'>;

export const UserDetailScreen: React.FC = () => {
  const route = useRoute<UserDetailRouteProp>();
  const { user } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerContainer}>
          <View style={styles.avatarContainer}>
            <Icon name="person" size={60} color="#007AFF" />
          </View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="person" size={20} color="#007AFF" />
            <Text style={styles.label}>Name</Text>
          </View>
          <Text style={styles.value}>{user.name}</Text>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="email" size={20} color="#007AFF" />
            <Text style={styles.label}>Email</Text>
          </View>
          <Text style={styles.value}>{user.email}</Text>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="phone" size={20} color="#007AFF" />
            <Text style={styles.label}>Phone</Text>
          </View>
          <Text style={styles.value}>{user.phone}</Text>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="location-on" size={20} color="#007AFF" />
            <Text style={styles.label}>Address</Text>
          </View>
          <Text style={styles.value}>
            {user.address.street}, {user.address.suite}
          </Text>
          <Text style={styles.value}>
            {user.address.city}, {user.address.zipcode}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  headerContainer: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 24,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  username: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#333',
  },
});

