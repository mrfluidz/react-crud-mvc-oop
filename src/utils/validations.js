export const isRequired = (value) => value && value.trim() !== "";

export const isEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isUniqueEmail = (email, users) =>
  !users.some(user => user.email === email);