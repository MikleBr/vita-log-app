export interface FormData {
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

export const defaultFormValues: FormData = {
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

export const validationRules = {
  firstName: {
    required: 'Имя обязательно для заполнения',
    minLength: {
      value: 2,
      message: 'Имя должно содержать минимум 2 символа',
    },
  },
  lastName: {
    required: 'Фамилия обязательна для заполнения',
    minLength: {
      value: 2,
      message: 'Фамилия должна содержать минимум 2 символа',
    },
  },
  dateOfBirth: {
    required: 'Дата рождения обязательна для заполнения',
    pattern: {
      value: /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[012])\.(19|20)\d\d$/,
      message: 'Дата должна быть в формате ДД.ММ.ГГГГ',
    },
  },
  'emergencyContact.name': {
    required: 'Имя контакта обязательно для заполнения',
    minLength: {
      value: 2,
      message: 'Имя контакта должно содержать минимум 2 символа',
    },
  },
  'emergencyContact.phone': {
    required: 'Номер телефона обязателен для заполнения',
    pattern: {
      value: /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/,
      message: 'Введите корректный номер телефона',
    },
  },
};
