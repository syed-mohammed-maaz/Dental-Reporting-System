// Custom hook for form validation
import { useState, useCallback } from 'react';

// Custom hook for form validation
export const useFormValidation = (validationRules) => {
  // State to store validation errors
  const [errors, setErrors] = useState({});

  // Validate form data based on provided rules
  const validate = useCallback((data) => {
    const newErrors = {};

    // Iterate through each field and apply validation rules
    Object.keys(validationRules).forEach((field) => {
      const value = data[field];
      const rules = validationRules[field];

      // Check for required fields
      if (rules.required && (value === '' || value === false)) {
        newErrors[field] = rules.required === true ? `${field} is required` : rules.required;
      } 
      // Check for minimum length
      else if (rules.minLength && value.length < rules.minLength.value) {
        newErrors[field] = rules.minLength.message;
      } 
      // Check for pattern match
      else if (rules.pattern && !rules.pattern.value.test(value)) {
        newErrors[field] = rules.pattern.message;
      } 
      // Apply custom validation rules
      else if (rules.custom) {
        const customValidation = rules.custom(value, data);
        if (customValidation !== true) {
          newErrors[field] = customValidation;
        }
      }
    });

    // Update errors state and return validation result
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [validationRules]);

  // Handle input change and clear corresponding error
  const handleChange = (name, value) => {
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return { errors, validate, handleChange, setErrors };
};

