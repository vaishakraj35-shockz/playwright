export const rsaTestData = {
  validUser: {
    username: 'rahulshettyacademy',
    password: 'Learning@830$3mK2',
  },
  legacyPassword: 'learning',
  invalidPassword: 'WrongPass999!',
  shopUrlPattern: /angularpractice\/shop/,
  messages: {
    incorrectCredentials: 'Incorrect username/password',
    emptyCredentials: 'Empty username/password',
    legacyPasswordHint: 'Old password "learning" is no longer valid',
    userModalPrompt:
      'You will be limited to only fewer functionalities of the app. Proceed?',
  },
  occupations: {
    student: { value: 'stud', label: 'Student' },
    teacher: { value: 'teach', label: 'Teacher' },
    consultant: { value: 'consult', label: 'Consultant' },
  },
  promoLinks: {
    documentsRequest:
      'https://rahulshettyacademy.com/documents-request',
    techSmartHire: 'https://techsmarthire.com/',
  },
} as const;
