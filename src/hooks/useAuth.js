import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";

export const useAuth = (type) => {
    const { login, signup, loading } = useAuthContext();
    const [form, setForm] = useState({});
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        setError("");

        if (!form.email || !form.password) {
            setError("All fields are required");
            return;
        }

        if (type === "signup" && form.password !== form.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            type === "login"
                ? await login(form.email, form.password)
                : await signup(form.email, form.password);
        } catch (err) {
            setError(err);
        }
    };

    return {
        form,
        loading,
        error,
        handleChange,
        handleSubmit,
    };
};
