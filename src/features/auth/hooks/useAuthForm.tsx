
import { useState } from "react";

interface AuthFormState {
email: string;
password: string;
confirmPassword?: string;
}

export const useAuthForm = () => {
const [form, setForm] = useState<AuthFormState>({
email: "",
password: "",
confirmPassword: "",
});

const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

const handleChange = (field: keyof AuthFormState, value: string) => {
setForm(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      email: "",
      password: "",
      confirmPassword: "",
    });
    setError(null);
  };

  return {
    form,
    loading,
    error,
    setLoading,
    setError,
    handleChange,
    resetForm,
  };
};

