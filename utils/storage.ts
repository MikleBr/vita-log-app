import AsyncStorage from '@react-native-async-storage/async-storage';

export interface GeneralDataType {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
  emergencyContact: {
    name: string;
    phone: string;
  };
}

const STORAGE_KEYS = {
  GENERAL_DATA: 'generalData',
} as const;

const defaultGeneralData: GeneralDataType = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  bloodGroup: '',
  allergies: [],
  chronicConditions: [],
  emergencyContact: {
    name: '',
    phone: '',
  },
};

export class StorageService {
  /**
   * Сохраняет общие данные пациента в локальное хранилище
   */
  static async saveGeneralData(data: GeneralDataType): Promise<void> {
    try {
      const jsonData = JSON.stringify(data);
      await AsyncStorage.setItem(STORAGE_KEYS.GENERAL_DATA, jsonData);
    } catch (error) {
      console.error('Error saving general data:', error);
      throw new Error('Не удалось сохранить данные');
    }
  }

  /**
   * Загружает общие данные пациента из локального хранилища
   */
  static async loadGeneralData(): Promise<GeneralDataType> {
    try {
      const jsonData = await AsyncStorage.getItem(STORAGE_KEYS.GENERAL_DATA);
      if (jsonData) {
        return JSON.parse(jsonData);
      }
      return defaultGeneralData;
    } catch (error) {
      console.error('Error loading general data:', error);
      return defaultGeneralData;
    }
  }

  /**
   * Очищает все данные из локального хранилища
   */
  static async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing data:', error);
      throw new Error('Не удалось очистить данные');
    }
  }

  /**
   * Удаляет только общие данные пациента
   */
  static async clearGeneralData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.GENERAL_DATA);
    } catch (error) {
      console.error('Error clearing general data:', error);
      throw new Error('Не удалось удалить данные');
    }
  }

  /**
   * Проверяет, существуют ли сохраненные общие данные
   */
  static async hasGeneralData(): Promise<boolean> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.GENERAL_DATA);
      return data !== null;
    } catch (error) {
      console.error('Error checking general data:', error);
      return false;
    }
  }

  /**
   * Экспортирует все данные в виде JSON строки для резервного копирования
   */
  static async exportData(): Promise<string> {
    try {
      const generalData = await this.loadGeneralData();
      const exportObject = {
        generalData,
        exportDate: new Date().toISOString(),
        version: '1.0',
      };
      return JSON.stringify(exportObject, null, 2);
    } catch (error) {
      console.error('Error exporting data:', error);
      throw new Error('Не удалось экспортировать данные');
    }
  }

  /**
   * Импортирует данные из JSON строки
   */
  static async importData(jsonString: string): Promise<void> {
    try {
      const importObject = JSON.parse(jsonString);

      if (importObject.generalData) {
        await this.saveGeneralData(importObject.generalData);
      }
    } catch (error) {
      console.error('Error importing data:', error);
      throw new Error('Не удалось импортировать данные. Проверьте формат файла.');
    }
  }

  /**
   * Загружает демонстрационные данные
   */
  static async loadDemoData(): Promise<void> {
    const demoData: GeneralDataType = {
      firstName: 'Иван',
      lastName: 'Иванов',
      dateOfBirth: '15.03.1985',
      bloodGroup: 'A+',
      allergies: ['Пенициллин', 'Орехи', 'Пыльца березы'],
      chronicConditions: ['Гипертония', 'Диабет 2 типа'],
      emergencyContact: {
        name: 'Мария Иванова',
        phone: '+7 (999) 123-45-67',
      },
    };

    try {
      await this.saveGeneralData(demoData);
    } catch (error) {
      console.error('Error loading demo data:', error);
      throw new Error('Не удалось загрузить демонстрационные данные');
    }
  }
}
