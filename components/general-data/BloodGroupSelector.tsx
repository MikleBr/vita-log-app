import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

interface BloodGroupSelectorProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  rules?: any;
}

export function BloodGroupSelector<T extends FieldValues>({
  name,
  control,
  rules
}: BloodGroupSelectorProps<T>) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>Группа крови</Text>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bloodGroupContainer}>
              {bloodGroups.map((group) => (
                <TouchableOpacity
                  key={group}
                  style={[
                    styles.bloodGroupButton,
                    value === group && styles.bloodGroupButtonActive
                  ]}
                  onPress={() => onChange(group)}
                >
                  <Text style={[
                    styles.bloodGroupText,
                    value === group && styles.bloodGroupTextActive
                  ]}>
                    {group}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {error && (
              <Text style={styles.errorText}>{error.message}</Text>
            )}
          </>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  bloodGroupContainer: {
    flexDirection: 'row',
  },
  bloodGroupButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    marginRight: 8,
  },
  bloodGroupButtonActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  bloodGroupText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  bloodGroupTextActive: {
    color: '#ffffff',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 12,
    marginTop: 4,
  },
});
