import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';

type PostDetailRouteProp = RouteProp<RootStackParamList, 'PostDetail'>;

export const PostDetailScreen: React.FC = () => {
  const route = useRoute<PostDetailRouteProp>();
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerContainer}>
          <View style={styles.iconContainer}>
            <Icon name="article" size={60} color="#007AFF" />
          </View>
          <Text style={styles.postId}>Post #{post.id}</Text>
          <Text style={styles.userId}>User ID: {post.userId}</Text>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="title" size={20} color="#007AFF" />
            <Text style={styles.label}>Title</Text>
          </View>
          <Text style={styles.value}>{post.title}</Text>
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="description" size={20} color="#007AFF" />
            <Text style={styles.label}>Body</Text>
          </View>
          <Text style={styles.value}>{post.body}</Text>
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
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  postId: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  userId: {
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
    lineHeight: 24,
  },
});

