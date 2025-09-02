import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

type DocumentDetail = {
  id: string;
  title: string;
  doctorSpecialty: string;
  date: string;
  diagnoses: string[];
  examinationPlan: string[];
  treatmentPlan: string[];
  additionalTreatmentPlan: string[];
  recommendations: string[];
};

// Мок данные
const mockDocumentData: Record<string, DocumentDetail> = {
  '1': {
    id: '1',
    title: 'Анализ крови',
    doctorSpecialty: 'Терапевт',
    date: '2025-08-15',
    diagnoses: [
      'Железодефицитная анемия легкой степени',
      'Дефицит витамина D'
    ],
    examinationPlan: [
      'Повторный анализ крови через 3 месяца',
      'Биохимический анализ крови',
      'Анализ на ферритин'
    ],
    treatmentPlan: [
      'Препараты железа (Феррум Лек) 100мг 2 раза в день',
      'Витамин D3 2000 МЕ ежедневно'
    ],
    additionalTreatmentPlan: [
      'Витамин C 500мг для улучшения всасывания железа',
      'Фолиевая кислота 400мкг ежедневно'
    ],
    recommendations: [
      'Увеличить потребление продуктов богатых железом',
      'Избегать употребления чая и кофе во время приема препаратов железа',
      'Регулярные прогулки на свежем воздухе',
      'Контроль показателей крови каждые 3 месяца'
    ]
  },
  '2': {
    id: '2',
    title: 'МРТ позвоночника',
    doctorSpecialty: 'Невролог',
    date: '2025-07-20',
    diagnoses: [
      'Остеохондроз поясничного отдела позвоночника',
      'Протрузия диска L4-L5'
    ],
    examinationPlan: [
      'Повторное МРТ через 6 месяцев',
      'Консультация нейрохирурга',
      'Рентген позвоночника в динамике'
    ],
    treatmentPlan: [
      'Нестероидные противовоспалительные препараты',
      'Миорелаксанты (Мидокалм)',
      'Физиотерапия'
    ],
    additionalTreatmentPlan: [
      'Массаж спины курсом 10 процедур',
      'Иглорефлексотерапия',
      'Мануальная терапия'
    ],
    recommendations: [
      'Избегать подъема тяжестей более 5 кг',
      'Выполнять комплекс ЛФК ежедневно',
      'Спать на ортопедическом матрасе',
      'Контролировать вес',
      'Избегать длительного сидения'
    ]
  },
  '3': {
    id: '3',
    title: 'Заключение терапевта',
    doctorSpecialty: 'Терапевт',
    date: '2025-06-10',
    diagnoses: [
      'Артериальная гипертензия 1 степени',
      'Дислипидемия'
    ],
    examinationPlan: [
      'ЭКГ в динамике',
      'Эхокардиография',
      'Липидограмма через 3 месяца',
      'Суточное мониторирование АД'
    ],
    treatmentPlan: [
      'Ингибиторы АПФ (Лизиноприл 10мг)',
      'Статины (Аторвастатин 20мг)'
    ],
    additionalTreatmentPlan: [
      'Препараты магния',
      'Омега-3 жирные кислоты'
    ],
    recommendations: [
      'Диета с ограничением соли до 5г/сутки',
      'Регулярные физические нагрузки 150мин/неделю',
      'Контроль веса',
      'Отказ от курения',
      'Контроль артериального давления дома',
      'Ведение дневника АД'
    ]
  }
};

export default function DocumentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const document = mockDocumentData[id as string];

  const router = useRouter();

  const handleDownload = () => {
     Alert.alert(
       'Скачать документ',
       'Документ будет сохранен в галерею устройства',
       [
         {
           text: 'Отмена',
           style: 'cancel',
         },
         {
           text: 'Скачать',
           onPress: () => {
             // Здесь будет логика скачивания документа
             Alert.alert('Успешно', 'Документ сохранен в галерею');
           },
         },
       ]
     );
   };

  if (!document) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Документ не найден</Text>
      </View>
    );
  }

  const Section = ({ title, items }: { title: string; items: string[] }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item, index) => (
        <View key={index} style={styles.listItem}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.listText}>{item}</Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Заголовок документа */}
        <View style={styles.header}>
          <View style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
          }}>
            <TouchableOpacity
              onPress={() => router.back()}
            >
              <ChevronLeft size={32} color="#0f172a" />
            </TouchableOpacity>
            <Text style={styles.headerText}>{document.title}</Text>
          </View>
        </View>
        <View style={styles.documentHeader}>
          <View style={styles.headerInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.doctorSpecialty}>{document.doctorSpecialty}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoValue}>{document.date}</Text>
            </View>
          </View>
        </View>

        {/* Секции документа */}
        <Section title="Диагнозы" items={document.diagnoses} />
        <Section title="План обследования" items={document.examinationPlan} />
        <Section title="План лечения" items={document.treatmentPlan} />
        <Section title="Дополнительный план лечения" items={document.additionalTreatmentPlan} />
        <Section title="Рекомендации" items={document.recommendations} />

        <View style={styles.downloadButtonContainer}>
          <TouchableOpacity style={styles.downloadButton} onPress={handleDownload}>
            <Text style={styles.downloadButtonText}>Скачать</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  errorText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#ef4444',
    marginTop: 50,
  },
  documentHeader: {
    backgroundColor: '#ffffff',
    margin: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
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
  documentTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  headerInfo: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#0f172a',
  },
  doctorSpecialty: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    paddingTop: 16,
    paddingBottom: 12
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  bullet: {
    fontSize: 16,
    color: '#3b82f6',
    marginRight: 8,
    marginTop: 2,
    fontWeight: '600',
  },
  listText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    flex: 1,
  },
  downloadButtonContainer: {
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
});
