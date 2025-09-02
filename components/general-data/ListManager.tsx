import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Plus, Trash2 } from 'lucide-react-native';
import { Controller, Control, FieldPath, FieldValues } from 'react-hook-form';

interface ListManagerProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  title: string;
  rules?: any;
}

export function ListManager<T extends FieldValues>({
  name,
  control,
  title,
  rules
}: ListManagerProps<T>) {
  const [newItem, setNewItem] = React.useState('');

  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{title}</Text>

      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          const currentItems: string[] = value || [];

          const handleAdd = () => {
            if (newItem.trim()) {
              onChange([...currentItems, newItem.trim()]);
              setNewItem('');
            }
          };

          const handleRemove = (index: number) => {
            const updatedItems = currentItems.filter((_, i) => i !== index);
            onChange(updatedItems);
          };

          const handleSubmitEditing = () => {
            handleAdd();
          };

          return (
            <>
              {currentItems.map((item, index) => (
                <View key={`${item}-${index}`} style={styles.listItem}>
                  <Text style={styles.listItemText}>{item}</Text>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemove(index)}
                  >
                    <Trash2 size={16} color="#dc2626" />
                  </TouchableOpacity>
                </View>
              ))}

              <View style={styles.addItemContainer}>
                <TextInput
                  style={styles.addItemInput}
                  value={newItem}
                  onChangeText={setNewItem}
                  placeholder={`Добавить ${title.toLowerCase()}`}
                  autoCorrect={false}
                  returnKeyType="done"
                  onSubmitEditing={handleSubmitEditing}
                  blurOnSubmit={false}
                />
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={handleAdd}
                >
                  <Plus size={20} color="#ffffff" />
                </TouchableOpacity>
              </View>

              {error && (
                <Text style={styles.errorText}>{error.message}</Text>
              )}
            </>
          );
        }}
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
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  listItemText: {
    flex: 1,
    fontSize: 14,
    color: '#0f172a',
  },
  removeButton: {
    padding: 4,
  },
  addItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addItemInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#0f172a',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 12,
    marginTop: 4,
  },
});
