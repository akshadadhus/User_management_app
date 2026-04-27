export const validateUser = (userData) => {
  const errors = {};

  if (!userData.firstName || userData.firstName.length < 3) {
    errors.firstName = 'First name is required and must be at least 3 characters';
  }

  if (!userData.lastName) {
    errors.lastName = 'Last name is required';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!userData.email || !emailRegex.test(userData.email)) {
    errors.email = 'Valid email is required';
  }

  const phoneRegex = /^\d{10}$/;
  if (!userData.phone || !phoneRegex.test(userData.phone)) {
    errors.phone = 'Valid 10-digit phone number is required';
  }

  if (!userData.role) {
    errors.role = 'Role is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};