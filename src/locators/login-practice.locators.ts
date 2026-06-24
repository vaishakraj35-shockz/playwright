/**
 * Selectors for Rahul Shetty Academy — Login Page Practise.
 * https://rahulshettyacademy.com/loginpagePractise/
 */
export const loginPracticeLocators = {
  path: '/loginpagePractise/',
  shopSuccessPath: /angularpractice\/shop/,

  username: '#username',
  password: '#password',
  signInButton: '#signInBtn',

  userTypeAdmin: 'input[value="admin"][name="radio"]',
  userTypeUser: 'input[value="user"][name="radio"]',

  occupationDropdown: 'select.form-control',
  termsCheckbox: '#terms',

  alertDanger: '.alert-danger',
  modal: '#myModal',
  modalBody: '#myModal .modal-body p',
  modalOkayButton: '#okayBtn',
  modalCancelButton: '#cancelBtn',

  blinkingPromoLinks: 'a.blinkingText',
  documentsRequestLink: 'a.blinkingText[href*="documents-request"]',
} as const;
