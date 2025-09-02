export interface Document {
  id: string;
  title: string;
  date: string;
  category: string;
  doctor?: string;
  uri?: string;
  type?: string;
  size?: number;
}

export interface UploadedDocument {
  uri: string;
  name: string;
  type: string;
  size?: number;
}

export type DocumentCategory =
  | 'Лабораторные анализы'
  | 'Диагностика'
  | 'Консультации'
  | 'Рецепты'
  | 'Справки'
  | 'Другое';

export type DocumentType =
  | 'Заключение'
  | 'Анализ'
  | 'Результат обследования';

export type DoctorSpecialization =
  | 'Терапевт'
  | 'Кардиолог'
  | 'Невролог'
  | 'Гастроэнтеролог'
  | 'Эндокринолог'
  | 'Уролог'
  | 'Гинеколог'
  | 'Офтальмолог'
  | 'Отоларинголог'
  | 'Дерматолог'
  | 'Хирург'
  | 'Онколог'
  | 'Психиатр'
  | 'Педиатр'
  | 'Другое';

export interface DocumentUploadResult {
  success: boolean;
  document?: Document;
  error?: string;
}

export interface DocumentFormData {
  uploadedDocument: UploadedDocument;
  documentType: DocumentType | null;
  doctorSpecialization: DoctorSpecialization | null;
}
