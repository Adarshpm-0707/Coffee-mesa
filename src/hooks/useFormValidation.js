import { useCallback, useState } from 'react';

export function useFormValidation(initialValues, validateFn) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = useCallback(
    (name, value) => {
      setValues((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => {
        if (!prev[name]) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      });
    },
    []
  );

  const handleInputEvent = useCallback(
    (event) => {
      const { name, value } = event.target;
      handleChange(name, value);
    },
    [handleChange]
  );

  const handleSubmit = useCallback(
    (onSuccess) => async (event) => {
      event.preventDefault();
      const validationErrors = validateFn(values);

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});
      setIsSubmitting(true);

      await new Promise((resolve) => setTimeout(resolve, 650));

      setIsSubmitting(false);
      setIsSubmitted(true);
      if (typeof onSuccess === 'function') {
        onSuccess(values);
      }
    },
    [validateFn, values]
  );

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setIsSubmitting(false);
    setIsSubmitted(false);
  }, [initialValues]);

  return {
    values,
    errors,
    isSubmitting,
    isSubmitted,
    handleChange,
    handleInputEvent,
    handleSubmit,
    resetForm,
    setErrors,
  };
}

