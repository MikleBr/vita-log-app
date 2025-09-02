import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Save, X } from 'lucide-react-native';

interface HeaderProps {
  onBack: () => void;
  onSave: () => void;
  saving: boolean;
}

export const Header = React.memo(({
  onBack,
  onSave,
  saving
}: HeaderProps) => {
  const handleBack = useCallback(() => {
    onBack();
  }, [onBack]);

  const handleSave = useCallback(() => {
    onSave();
  }, [onSave]);

  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.headerButton}
        onPress={handleBack}
      >
        <X size={24} color="#0f172a" />
      </TouchableOpacity>
      <Text style={styles.headerText}>Редактирование</Text>
      <View style={styles.headerButtons}>
        <TouchableOpacity
          style={[styles.headerButton, styles.saveButton]}
          onPress={handleSave}
          disabled={saving}
        >
          <Save size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </View>
  );
});

Header.displayName = 'Header';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#059669',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  demoButton: {
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#7c3aed',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },
});
