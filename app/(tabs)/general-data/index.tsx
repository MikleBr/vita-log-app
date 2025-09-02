import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
  ScrollView,
  Alert
} from "react-native";
import { Edit, User, Heart, AlertTriangle, Calendar } from 'lucide-react-native';
import { StorageService, GeneralDataType } from '../../../utils/storage';

export default function GeneralDataScreen() {
  const router = useRouter();
  const [data, setData] = useState<GeneralDataType>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    bloodGroup: '',
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: '',
      phone: '',
    },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const savedData = await StorageService.loadGeneralData();
      setData(savedData);
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Ошибка', 'Не удалось загрузить данные');
    } finally {
      setLoading(false);
    }
  };

  const InfoCard = ({ title, children, icon }: { title: string; children: React.ReactNode; icon: React.ReactNode }) => (
    <View style={styles.infoCard}>
      <View style={styles.cardHeader}>
        <View style={styles.cardIcon}>
          {icon}
        </View>
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <View style={styles.cardContent}>
        {children}
      </View>
    </View>
  );

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}:</Text>
      <Text style={styles.infoValue}>{value || 'Не указано'}</Text>
    </View>
  );

  const ListInfo = ({ items }: { items: string[] }) => (
    items.length > 0 ? (
      <View>
        {items.map((item, index) => (
          <Text key={index} style={styles.listItem}>• {item}</Text>
        ))}
      </View>
    ) : (
      <Text style={styles.emptyText}>Не указано</Text>
    )
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text>Загрузка...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.header}>
        <View style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
        }}>
          <Text style={styles.headerText}>Общие данные пациента</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push('/general-data/edit')}
        >
          <Edit size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      <InfoCard title="Личная информация" icon={<User size={20} color="#0f172a" />}>
        <InfoRow label="Имя" value={data.firstName} />
        <InfoRow label="Фамилия" value={data.lastName} />
        <InfoRow label="Дата рождения" value={data.dateOfBirth} />
      </InfoCard>

      <InfoCard title="Медицинская информация" icon={<Heart size={20} color="#dc2626" />}>
        <InfoRow label="Группа крови" value={data.bloodGroup} />
      </InfoCard>

      <InfoCard title="Аллергии" icon={<AlertTriangle size={20} color="#f59e0b" />}>
        <ListInfo items={data.allergies} />
      </InfoCard>

      <InfoCard title="Хронические заболевания" icon={<Calendar size={20} color="#7c3aed" />}>
        <ListInfo items={data.chronicConditions} />
      </InfoCard>

      <InfoCard title="Экстренный контакт" icon={<User size={20} color="#059669" />}>
        <InfoRow label="Имя" value={data.emergencyContact.name} />
        <InfoRow label="Телефон" value={data.emergencyContact.phone} />
      </InfoCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingBottom: 100, // Отступ снизу, чтобы контент не скрывался под табами
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0f172a',
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  cardContent: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: '#0f172a',
    flex: 2,
    textAlign: 'right',
  },
  listItem: {
    fontSize: 14,
    color: '#0f172a',
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 14,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
});
