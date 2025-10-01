import { useState } from "react";

const useUserValidation = () => {
  const [errors, setErrors] = useState({});

  const validateUser = (userData, isCreating = false) => {
    const { firstName, lastName, username, password, phone, email} = userData;
    const newErrors = {};
    // Requires @ symbol and domain with extension
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!firstName || !firstName.trim()) newErrors.firstName = "First name is required";
    else if (firstName.trim().length < 3) newErrors.firstName = "First name must be at least 3 characters";
    else if (firstName !== firstName.trim()) newErrors.firstName = "First name cannot start or end with spaces";

    if (!lastName || !lastName.trim()) newErrors.lastName = "Last name is required";
    else if (lastName.trim().length < 3) newErrors.lastName = "Last name must be at least 3 characters";
    else if (lastName !== lastName.trim()) newErrors.lastName = "Last name cannot start or end with spaces";

    if (!username || !username.trim()) newErrors.username = "Username is required";
    else if (username.includes(' ')) newErrors.username = "Username cannot contain spaces";
    else if (username.length < 4) newErrors.username = "Username must be at least 4 characters";

    if (email && email.includes(' ')) newErrors.email = "Email cannot contain spaces";
    else if (email && !emailRegex.test(email)) newErrors.email = "Email is optional, but must be valid if provided";

    if (isCreating) {
      if (!password || !password.trim()) newErrors.password = "Password is required";
      else if (password.includes(' ')) newErrors.password = "Password cannot contain spaces";
      else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    }

    if (!phone || !phone.trim()) newErrors.phone = "Phone number is required";
    else if (phone.includes(' ')) newErrors.phone = "Phone number cannot contain spaces";
    else if (phone.length < 8) newErrors.phone = "Phone number must be at least 8 digits";
    else if (phone.length > 15) newErrors.phone = "Phone number cannot exceed 15 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const clearAllErrors = () => {
    setErrors({});
  };

  return {
    errors,
    validateUser,
    clearError,
    clearAllErrors,
  };
};

export default useUserValidation;
