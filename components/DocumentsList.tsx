// components/DocumentsList.tsx
import React from "react";
import { Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

type Document = {
  id: string;
  title: string;
  date: string;
};

type DocumentListProps = {
  documents: Document[];
};

const DocumentsList: React.FC<DocumentListProps> = ({ documents }) => {
  const router = useRouter();

  const handlePress = (id: string) => {
    router.push({
      pathname: '/documents/[id]',
      params: { id }
    });
  };

  const renderItem = ({ item }: { item: Document }) => (
    <TouchableOpacity style={styles.item} onPress={() => handlePress(item.id)}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.date}>{item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={documents}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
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
});

export default DocumentsList;
