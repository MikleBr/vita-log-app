import React, { useState, useMemo } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import DocumentsList from '../../../components/DocumentsList';
import { Document } from '../../../types/document';
import { UploadDocumentsModal } from '@/components/UploadDocumentsModal';
import { PlusIcon } from 'lucide-react-native';
import { useRouter } from 'expo-router';

type GroupBy = 'all' | 'date' | 'doctor' | 'type';

type Chips<T> = {
  label: string;
  value: T;
};

const initialMockDocuments: Document[] = [
  {
    id: '1',
    title: 'Анализ крови',
    date: '2025-08-15',
    category: 'Лабораторные анализы',
    doctor: 'Терапевт',
  },
  {
    id: '2',
    title: 'МРТ позвоночника',
    date: '2025-07-20',
    category: 'Диагностика',
    doctor: 'Невролог',
  },
  {
    id: '3',
    title: 'Заключение терапевта',
    date: '2025-06-10',
    category: 'Консультации',
    doctor: 'Терапевт',
  },
];

const viewChips: Chips<GroupBy>[] = [
  { label: 'All', value: 'all' },
  { label: 'Date', value: 'date' },
  { label: 'Doctor', value: 'doctor' },
  { label: 'Type', value: 'type' },
]

export default function DocumentsScreen() {
  const router = useRouter();
  const [isUploadModalVisible, setIsUploadModalVisible] = useState(false);
  const [documents, setDocuments] = useState(initialMockDocuments);
  const [groupBy, setGroupBy] = useState<GroupBy>('all');

  const handleDocumentAdded = (document: Document) => {
    console.log('Новый документ добавлен:', document);
    setDocuments(prev => [document, ...prev]);
  };

  const groupedDocuments = useMemo(() => {
    if (groupBy === 'all') {
      return documents;
    }

    const sorted = [...documents].sort((a, b) => {
      if (groupBy === 'date') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (groupBy === 'doctor') {
        return (a.doctor || '').localeCompare(b.doctor || '');
      }
      return 0;
    });

    return sorted;
  }, [documents, groupBy]);

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.chipsContainer}>
          {viewChips.map(chip => <TouchableOpacity
            key={chip.label}
            style={[styles.chip, groupBy === chip.value && styles.chipActive]}
            onPress={() => setGroupBy(chip.value)}
          >
            <Text style={[styles.chipText, groupBy === chip.value && styles.chipTextActive]}>
              {chip.label}
            </Text>
          </TouchableOpacity>)}
        </View>
        <TouchableOpacity
          style={[styles.button, styles.uploadButton]}
          onPress={() => router.push('/upload')}
        >
          <PlusIcon color="#ffffff" />
        </TouchableOpacity>
      </View>

      <DocumentsList documents={groupedDocuments} groupBy={groupBy} />

      {/*<UploadDocumentsModal
        isVisible={isUploadModalVisible}
        onClose={() => setIsUploadModalVisible(false)}
        onDocumentAdded={handleDocumentAdded}
      />*/}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 100, // Отступ снизу, чтобы контент не скрывался под табами
  },
  heading: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8
  },
  chipsContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  chipActive: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  button: {
    borderRadius: 100,
    padding: 4,
    alignItems: 'center',
  },
  uploadButton: {
    backgroundColor: '#3b82f6',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },

});
