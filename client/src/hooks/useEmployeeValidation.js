import { useState } from "react";

const useEmployeeValidation = () => {
  const [errors, setErrors] = useState({});

  const validateEmployee = (employeeData, isCreating = false) => {
    const { firstName, lastName, username, password, phone, email} = employeeData;
    const newErrors = {};
    // Requires @ symbol and domain with extension
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!firstName) newErrors.firstName = "First name is required";
    else if (firstName.length < 3) newErrors.firstName = "First name must be at least 3 characters";

    if (!lastName) newErrors.lastName = "Last name is required";
    else if (lastName.length < 3) newErrors.lastName = "Last name must be at least 3 characters";

    if (!username) newErrors.username = "Username is required";
    else if (username.length < 4) newErrors.username = "Username must be at least 4 characters";

    if (email && !emailRegex.test(email)) newErrors.email = "Email is optional, but must be valid if provided";

    if (isCreating) {
      if (!password) newErrors.password = "Password is required";
      else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    }

    if (!phone) newErrors.phone = "Phone number is required";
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
    validateEmployee,
    clearError,
    clearAllErrors,
  };
};

export default useEmployeeValidation;
