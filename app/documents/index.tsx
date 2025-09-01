import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import DocumentsList from '../../components/DocumentsList';
import { Stack, useRouter } from 'expo-router';

const mockDocuments = [
  {
    id: '1',
    title: 'Анализ крови',
    date: '2025-08-15',
    category: 'Лабораторные анализы',
  },
  {
    id: '2',
    title: 'МРТ позвоночника',
    date: '2025-07-20',
    category: 'Диагностика',
  },
  {
    id: '3',
    title: 'Заключение терапевта',
    date: '2025-06-10',
    category: 'Консультации',
  },
];

export default function DocumentsScreen() {
  const router = useRouter();

  const openUploadModal = () => {
    router.push('/documents/upload');
  };

  return (
    <View style={styles.container}>
      <DocumentsList documents={mockDocuments} />
      <View style={styles.downloadButtonContainer}>
        <TouchableOpacity style={styles.downloadButton} onPress={openUploadModal}>
          <Text style={styles.downloadButtonText}>Upload</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  downloadButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    marginBottom: 12
  },
  downloadButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 100,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  downloadButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  menuModalContainer: {
     backgroundColor: '#3b82f6',
  },
  menuModalText: {

  }
});
