const validateForm = (formData) => {
  const newErrors = {};

  // Username validation
  if (!formData.username.trim()) {
    newErrors.username = "Username is required";
  } else if (formData.username.trim().length < 3) {
    newErrors.username = "Username must contain at least 3 characters";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!emailRegex.test(formData.email.trim())) {
    newErrors.email = "Enter a valid email address";
  }

  // Password validation
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

  if (!formData.password) {
    newErrors.password = "Password is required";
  } else if (!passwordRegex.test(formData.password)) {
    newErrors.password =
      "Password must contain at least 8 characters, uppercase, lowercase, number and special character";
  }

  return newErrors;
};

export default validateForm;