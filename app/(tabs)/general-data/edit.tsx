import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Text,
  StyleSheet,
  View,
  ScrollView,
  Alert,
} from "react-native";
import { useForm, SubmitHandler } from "react-hook-form";
import { StorageService } from '../../../utils/storage';
import { InputField, BloodGroupSelector, ListManager, Header } from '../../../components/general-data';
import { FormData, defaultFormValues, validationRules } from './types';

export default function EditGeneralDataScreen() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const {
    control,
    handleSubmit,
  } = useForm<FormData>({
    defaultValues: defaultFormValues,
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setSaving(true);
    try {
      await StorageService.saveGeneralData(data);
      Alert.alert(
        'Успешно',
        'Данные сохранены',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error) {
      console.error('Error saving data:', error);
      Alert.alert('Ошибка', 'Не удалось сохранить данные');
    } finally {
      setSaving(false);
    }
  };

  const handleSave = () => {
    handleSubmit(onSubmit)();
  };

  return (
    <View style={styles.container}>
      <Header
        onBack={() => router.back()}
        onSave={handleSave}
        saving={saving}
      />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
        keyboardDismissMode="interactive"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Личная информация</Text>
          <InputField
            name="firstName"
            control={control}
            label="Имя"
            placeholder="Введите имя"
            rules={validationRules.firstName}
          />
          <InputField
            name="lastName"
            control={control}
            label="Фамилия"
            placeholder="Введите фамилию"
            rules={validationRules.lastName}
          />
          <InputField
            name="dateOfBirth"
            control={control}
            label="Дата рождения"
            placeholder="ДД.ММ.ГГГГ"
            rules={validationRules.dateOfBirth}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Медицинская информация</Text>
          <BloodGroupSelector
            name="bloodGroup"
            control={control}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Аллергии и заболевания</Text>
          <ListManager
            name="allergies"
            control={control}
            title="Аллергии"
          />
          <ListManager
            name="chronicConditions"
            control={control}
            title="Хронические заболевания"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Экстренный контакт</Text>
          <InputField
            name="emergencyContact.name"
            control={control}
            label="Имя контакта"
            placeholder="Имя экстренного контакта"
            rules={validationRules['emergencyContact.name']}
          />
          <InputField
            name="emergencyContact.phone"
            control={control}
            label="Номер телефона"
            placeholder="+7 (999) 123-45-67"
            rules={validationRules['emergencyContact.phone']}
          />
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 16,
  },
  bottomSpacing: {
    height: 40,
  },
});
