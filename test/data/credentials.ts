export const validUser = { email: 'qa.engineer@example.com', password: 'Str0ngPass!' };

export const invalidLogins = [
  { case: 'malformed email', email: 'not-an-email', password: 'Str0ngPass!', error: 'Please enter a valid email address' },
  { case: 'password shorter than 8 characters', email: 'qa.engineer@example.com', password: 'short', error: 'Please enter at least 8 characters' },
];
