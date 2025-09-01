import { useRouter } from "expo-router";
import React from "react";
import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { File, ListTodoIcon, Share } from 'lucide-react-native';


export default function HomeScreen() {
  const userName = "Иван"; // Заглушка, потом можно подтягивать из контекста/стейта
  const router = useRouter();

  return (
    <>
      <Text style={styles.headerText}>Welcome, {userName}</Text>
      <TouchableOpacity style={styles.card} onPress={() => router.push("/documents")}>
          <View style={styles.cardIcon}>
            <File />
          </View>
          <View style={{
            flex: 1,
          }}>
            <Text style={styles.cardTitle}>Conclusions</Text>
            <View style={{
              flexDirection: 'row',
              flex: 1,
            }}>
              <Text style={styles.cardSubtitle} numberOfLines={5}>Download and store all PDF documents</Text>
            </View>
          </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card}>
          <View style={styles.cardIcon}>
            <ListTodoIcon />
          </View>
          <View  style={{
            flex: 1
          }}>
            <Text style={styles.cardTitle}>General data</Text>
            <View style={{
              flex: 1,
            }}>
              <Text style={styles.cardSubtitle}>
                Blood group, allergies, chronic conditions
              </Text>
            </View>
          </View>
      </TouchableOpacity>
          <TouchableOpacity style={styles.card}>
            <View style={styles.cardIcon}>
              <Share />
            </View>
            <View style={{
              flex: 1,
            }}>
              <Text style={styles.cardTitle}>Share</Text>
              <View style={{
                flexDirection: 'row',
                flex: 1,
              }}>
                <Text style={styles.cardSubtitle}>
                  Send a link to your data to the doctor
                </Text>
              </View>
            </View>
          </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    marginBottom: 16,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  headerText: {
    paddingVertical: 16,
    fontSize: 20,
    fontWeight: "600",
    color: "#0f172a", // slate-900
  },
  card: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardIcon: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: "#f3f4f6", // slate-50
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#475569", // slate-600
    width: '100%',
    flex: 1,
    flexWrap: 'wrap',
    flexShrink: 1
  },
});
