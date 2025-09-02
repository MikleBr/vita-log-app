// components/DocumentsList.tsx
import React from "react";
import { Text, TouchableOpacity, FlatList, StyleSheet, View, SectionList } from "react-native";
import { useRouter } from "expo-router";
import { Document } from '../types/document';

type GroupBy = 'all' | 'date' | 'doctor' | 'type';

type DocumentListProps = {
  documents: Document[];
  groupBy?: GroupBy;
};

type GroupedData = {
  title: string;
  data: Document[];
};

const DocumentsList: React.FC<DocumentListProps> = ({ documents, groupBy = 'all' }) => {
  const router = useRouter();

  const handlePress = (id: string) => {
    router.push({
      pathname: '/(tabs)/(documents)/[id]',
      params: { id }
    });
  };

  const renderItem = ({ item }: { item: Document }) => (
    <TouchableOpacity style={styles.item} onPress={() => handlePress(item.id)}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.date}>{item.date}</Text>
      {item.doctor && <Text style={styles.doctor}>{item.doctor}</Text>}
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section }: { section: GroupedData }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
    </View>
  );

  // Группировка документов
  const getGroupedData = (): GroupedData[] => {
    if (groupBy === 'date') {
      const grouped: { [key: string]: Document[] } = {};

      documents.forEach(doc => {
        const date = new Date(doc.date);
        const monthYear = date.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });

        if (!grouped[monthYear]) {
          grouped[monthYear] = [];
        }
        grouped[monthYear].push(doc);
      });

      return Object.entries(grouped)
        .sort((a, b) => {
          const dateA = new Date(a[1][0].date);
          const dateB = new Date(b[1][0].date);
          return dateB.getTime() - dateA.getTime();
        })
        .map(([title, data]) => ({
          title,
          data: data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        }));
    }

    if (groupBy === 'doctor') {
      const grouped: { [key: string]: Document[] } = {};

      documents.forEach(doc => {
        const doctor = doc.doctor || 'Без врача';
        if (!grouped[doctor]) {
          grouped[doctor] = [];
        }
        grouped[doctor].push(doc);
      });

      return Object.entries(grouped)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([title, data]) => ({
          title,
          data: data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        }));
    }

    // Для 'all' возвращаем плоский список
    return [];
  };

  // Если группировка 'all', используем FlatList
  if (groupBy === 'all') {
    return (
      <FlatList
        data={documents}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={{
          marginTop: 41
        }}
      />
    );
  }

  const sections = getGroupedData();

  return (
    <SectionList
      sections={sections}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      keyExtractor={(item) => item.id}
      stickySectionHeadersEnabled={false}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: "#666",
  },
  doctor: {
    fontSize: 12,
    color: "#3b82f6",
    marginTop: 4,
  },
  sectionHeader: {
    backgroundColor: "#f9fafb",
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 8,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    textTransform: "capitalize",
  },
});

export default DocumentsList;
