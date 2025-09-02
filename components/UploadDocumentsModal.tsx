import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Camera, Image as ImageIcon, FileText, ChevronDown, ArrowLeft, Check } from 'lucide-react-native';
import { UploadedDocument, DocumentType, DoctorSpecialization, Document } from '../types/document';
import BaseModal from './BaseModal';
import { colors } from '@/constants/theme';

type UploadDocumentsModalProps = {
  isVisible: boolean;
  onClose: () => void;
  onDocumentAdded?: (document: Document) => void;
};

type Step = 'upload' | 'preview' | 'details';

type DropdownOption<T> = {
  label: string;
  value: T;
};

const documentTypes: DropdownOption<DocumentType>[] = [
  { label: 'Заключение', value: 'Заключение' },
  { label: 'Анализ', value: 'Анализ' },
  { label: 'Результат обследования', value: 'Результат обследования' },
];

const doctorSpecializations: DropdownOption<DoctorSpecialization>[] = [
  { label: 'Терапевт', value: 'Терапевт' },
  { label: 'Кардиолог', value: 'Кардиолог' },
  { label: 'Невролог', value: 'Невролог' },
  { label: 'Гастроэнтеролог', value: 'Гастроэнтеролог' },
  { label: 'Эндокринолог', value: 'Эндокринолог' },
  { label: 'Уролог', value: 'Уролог' },
  { label: 'Гинеколог', value: 'Гинеколог' },
  { label: 'Офтальмолог', value: 'Офтальмолог' },
  { label: 'Отоларинголог', value: 'Отоларинголог' },
  { label: 'Дерматолог', value: 'Дерматолог' },
  { label: 'Хирург', value: 'Хирург' },
  { label: 'Онколог', value: 'Онколог' },
  { label: 'Психиатр', value: 'Психиатр' },
  { label: 'Педиатр', value: 'Педиатр' },
  { label: 'Другое', value: 'Другое' },
];

export function UploadDocumentsModal({
  isVisible,
  onClose,
  onDocumentAdded,
}: UploadDocumentsModalProps) {
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [uploadedDocument, setUploadedDocument] = useState<UploadedDocument | null>(null);
  const [documentType, setDocumentType] = useState<DocumentType | null>(null);
  const [doctorSpecialization, setDoctorSpecialization] = useState<DoctorSpecialization | null>(null);
  const [showDocumentTypeDropdown, setShowDocumentTypeDropdown] = useState(false);
  const [showSpecializationDropdown, setShowSpecializationDropdown] = useState(false);

  const resetState = () => {
    setCurrentStep('upload');
    setUploadedDocument(null);
    setDocumentType(null);
    setDoctorSpecialization(null);
    setShowDocumentTypeDropdown(false);
    setShowSpecializationDropdown(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const requestPermissions = async () => {
    const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
    const { status: mediaLibraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (cameraStatus !== 'granted' || mediaLibraryStatus !== 'granted') {
      Alert.alert(
        'Разрешения требуются',
        'Для загрузки документов необходимо разрешение на доступ к камере и галерее.',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const handleDocumentSelected = (document: UploadedDocument) => {
    setUploadedDocument(document);
    setCurrentStep('preview');
  };

  const handleTakePhoto = async () => {
    try {
      setLoading(true);

      const hasPermission = await requestPermissions();
      if (!hasPermission) return;

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const document: UploadedDocument = {
          uri: asset.uri,
          name: `photo_${Date.now()}.jpg`,
          type: 'image/jpeg',
          size: asset.fileSize,
        };
        handleDocumentSelected(document);
      }
    } catch {
      Alert.alert('Ошибка', 'Не удалось сделать фото');
    } finally {
      setLoading(false);
    }
  };

  const handlePickFromGallery = async () => {
    try {
      setLoading(true);

      const hasPermission = await requestPermissions();
      if (!hasPermission) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const document: UploadedDocument = {
          uri: asset.uri,
          name: asset.fileName || `gallery_${Date.now()}.jpg`,
          type: asset.type || 'image/jpeg',
          size: asset.fileSize,
        };
        handleDocumentSelected(document);
      }
    } catch {
      Alert.alert('Ошибка', 'Не удалось выбрать изображение');
    } finally {
      setLoading(false);
    }
  };

  const handlePickDocument = async () => {
    try {
      setLoading(true);

      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        const document: UploadedDocument = {
          uri: asset.uri,
          name: asset.name,
          type: asset.mimeType || 'application/octet-stream',
          size: asset.size,
        };
        handleDocumentSelected(document);
      }
    } catch {
      Alert.alert('Ошибка', 'Не удалось выбрать файл');
    } finally {
      setLoading(false);
    }
  };

  const handleContinueToDetails = () => {
    setCurrentStep('details');
  };

  const handleBack = () => {
    if (currentStep === 'preview') {
      setCurrentStep('upload');
      setUploadedDocument(null);
    } else if (currentStep === 'details') {
      setCurrentStep('preview');
    }
  };

  const handleFinish = () => {
    if (!uploadedDocument || !documentType || !doctorSpecialization) {
      Alert.alert('Ошибка', 'Пожалуйста, заполните все поля');
      return;
    }

    const newDocument: Document = {
      id: Date.now().toString(),
      title: `${documentType} - ${doctorSpecialization}`,
      date: new Date().toLocaleDateString('ru-RU'),
      category: documentType,
      uri: uploadedDocument.uri,
      type: uploadedDocument.type,
      size: uploadedDocument.size,
    };

    onDocumentAdded?.(newDocument);
    handleClose();
  };

  const isImage = uploadedDocument?.type.startsWith('image/');

  const renderDropdown = <T,>(
    options: DropdownOption<T>[],
    selectedValue: T | null,
    onSelect: (value: T) => void,
    isOpen: boolean,
    onToggle: () => void,
    placeholder: string
  ) => (
    <View style={styles.dropdownContainer}>
      <Pressable style={styles.dropdown} onPress={onToggle}>
        <Text style={[styles.dropdownText, !selectedValue && styles.placeholderText]}>
          {selectedValue ? options.find(opt => opt.value === selectedValue)?.label : placeholder}
        </Text>
        <ChevronDown color="#8E8E93" size={20} />
      </Pressable>
      {isOpen && (
        <View style={styles.dropdownList}>
          <ScrollView style={styles.dropdownScroll} showsVerticalScrollIndicator={false}>
            {options.map((option) => (
              <Pressable
                key={String(option.value)}
                style={styles.dropdownItem}
                onPress={() => {
                  onSelect(option.value);
                  onToggle();
                }}
              >
                <Text style={styles.dropdownItemText}>{option.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );

  const renderUploadStep = () => (
    <View style={styles.content}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Загрузка...</Text>
        </View>
      ) : (
        <>
          <Pressable style={styles.option} onPress={handleTakePhoto}>
            <View style={styles.optionIcon}>
              <Camera color="#007AFF" size={28} />
            </View>
            <View style={styles.optionText}>
              <Text style={styles.optionTitle}>Сделать фото</Text>
              <Text style={styles.optionDescription}>
                Сфотографировать документ
              </Text>
            </View>
          </Pressable>

          <Pressable style={styles.option} onPress={handlePickFromGallery}>
            <View style={styles.optionIcon}>
              <ImageIcon color="#34C759" size={28} />
            </View>
            <View style={styles.optionText}>
              <Text style={styles.optionTitle}>Из галереи</Text>
              <Text style={styles.optionDescription}>
                Выбрать изображение из галереи
              </Text>
            </View>
          </Pressable>

          <Pressable style={styles.option} onPress={handlePickDocument}>
            <View style={styles.optionIcon}>
              <FileText color="#FF9500" size={28} />
            </View>
            <View style={styles.optionText}>
              <Text style={styles.optionTitle}>Выбрать файл</Text>
              <Text style={styles.optionDescription}>
                PDF, DOC, или другой файл
              </Text>
            </View>
          </Pressable>
        </>
      )}
    </View>
  );

  const renderPreviewStep = () => (
    <View style={styles.content}>
      <View style={styles.stepHeader}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <ArrowLeft color="#007AFF" size={24} />
        </Pressable>
        <Text style={styles.stepTitle}>Предпросмотр</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <View style={styles.previewContainer}>
        {isImage ? (
          <Image source={{ uri: uploadedDocument?.uri }} style={styles.previewImage} />
        ) : (
          <View style={styles.filePreview}>
            <FileText color="#8E8E93" size={48} />
            <Text style={styles.fileName}>{uploadedDocument?.name}</Text>
            <Text style={styles.fileSize}>
              {uploadedDocument?.size ? `${(uploadedDocument.size / 1024).toFixed(1)} KB` : 'Размер неизвестен'}
            </Text>
          </View>
        )}
      </View>

      <Pressable style={styles.continueButton} onPress={handleContinueToDetails}>
        <Text style={styles.continueButtonText}>Продолжить</Text>
      </Pressable>
    </View>
  );

  const renderDetailsStep = () => (
    <View style={styles.content}>
      <View style={styles.stepHeader}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <ArrowLeft color="#007AFF" size={24} />
        </Pressable>
        <Text style={styles.stepTitle}>Детали документа</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.fieldLabel}>Тип документа</Text>
        {renderDropdown(
          documentTypes,
          documentType,
          setDocumentType,
          showDocumentTypeDropdown,
          () => {
            setShowDocumentTypeDropdown(!showDocumentTypeDropdown);
            setShowSpecializationDropdown(false);
          },
          'Выберите тип документа'
        )}

        <Text style={styles.fieldLabel}>Специализация врача</Text>
        {renderDropdown(
          doctorSpecializations,
          doctorSpecialization,
          setDoctorSpecialization,
          showSpecializationDropdown,
          () => {
            setShowSpecializationDropdown(!showSpecializationDropdown);
            setShowDocumentTypeDropdown(false);
          },
          'Выберите специализацию'
        )}
      </View>

      <Pressable
        style={[
          styles.finishButton,
          (!documentType || !doctorSpecialization) && styles.finishButtonDisabled
        ]}
        onPress={handleFinish}
        disabled={!documentType || !doctorSpecialization}
      >
        <Check color={(!documentType || !doctorSpecialization) ? "#8E8E93" : "#FFFFFF"} size={20} />
        <Text style={[
          styles.finishButtonText,
          (!documentType || !doctorSpecialization) && styles.finishButtonTextDisabled
        ]}>
          Сохранить документ
        </Text>
      </Pressable>
    </View>
  );

  const getModalHeight = () => {
    switch (currentStep) {
      case 'upload':
        return 450;
      case 'preview':
        return 500;
      case 'details':
        return 600;
      default:
        return 450;
    }
  };

  return (
    <BaseModal
      isVisible={isVisible}
      onClose={handleClose}
      modalHeight={getModalHeight()}
      backgroundColor="#f3f4f6"
    >
      {currentStep === 'upload' && renderUploadStep()}
      {currentStep === 'preview' && renderPreviewStep()}
      {currentStep === 'details' && renderDetailsStep()}
    </BaseModal>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 40,
    flex: 1,
  },
  subtitle: {
    color: '#8E8E93',
    fontSize: 16,
    marginBottom: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 12,
  },
  optionIcon: {
    marginRight: 16,
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  optionDescription: {
    color: '#8E8E93',
    fontSize: 14,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    color: '#8E8E93',
    fontSize: 16,
    marginTop: 12,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  headerPlaceholder: {
    width: 32,
  },
  previewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  previewImage: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    backgroundColor: '#E5E5EA',
  },
  filePreview: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: '#E5E5EA',
    borderRadius: 12,
    width: '100%',
  },
  fileName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginTop: 12,
    textAlign: 'center',
  },
  fileSize: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  continueButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  formContainer: {
    flex: 1,
    marginBottom: 24,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 8,
    marginTop: 16,
  },
  dropdownContainer: {
    position: 'relative',
    zIndex: 1000,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  dropdownText: {
    fontSize: 16,
    color: '#000000',
  },
  placeholderText: {
    color: '#8E8E93',
  },
  dropdownList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginTop: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    maxHeight: 200,
    zIndex: 1001,
  },
  dropdownScroll: {
    flex: 1,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#000000',
  },
  finishButton: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishButtonDisabled: {
    backgroundColor: '#E5E5EA',
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  finishButtonTextDisabled: {
    color: '#8E8E93',
  },
});
