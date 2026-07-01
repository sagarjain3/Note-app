import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { setUser } from "../features/auth/authSlice";
import { registerUser } from "../features/auth/authService";

function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [popup, setPopup] = useState({ show: false, type: "success", message: "" });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        // Clear the error for this field as soon as the user starts typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);

        // Form is valid only if newErrors has no keys
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);

            const data = await registerUser(formData);

            dispatch(setUser(data));

            setPopup({ show: true, type: "success", message: "Registration Successful" });

            setTimeout(() => {
                navigate("/");
            }, 1200);
        } catch (error) {
            setPopup({
                show: true,
                type: "error",
                message: error.response?.data?.message || "Something went wrong",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
            style={{ background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)" }}>

            {/* Animated floating orbs */}
            <div className="absolute top-[-80px] right-[-80px] w-72 h-72 rounded-full opacity-30 blur-3xl animate-pulse"
                style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }} />
            <div className="absolute bottom-[-100px] left-[-60px] w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
                style={{ background: "radial-gradient(circle, #7c3aed, transparent)", animationDelay: "1s" }} />
            <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full opacity-15 blur-2xl animate-pulse"
                style={{ background: "radial-gradient(circle, #f472b6, transparent)", animationDelay: "2s" }} />

            {/* Glassmorphism Card */}
            <div className="w-full max-w-md relative z-10 animate-[fadeInUp_0.6s_ease-out]"
                style={{
                    background: "rgba(255, 255, 255, 0.07)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "24px",
                    padding: "40px 36px",
                    boxShadow: "0 25px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.1)"
                }}>

                {/* Logo / Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{
                            background: "linear-gradient(135deg, #06b6d4, #7c3aed)",
                            boxShadow: "0 8px 30px rgba(6, 182, 212, 0.4)"
                        }}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                    </div>
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white tracking-tight">
                        Create an Account
                    </h2>
                    <p className="text-gray-400 text-sm mt-2">
                        Start organizing your notes today
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {/* Name */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                            Name
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Enter Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                                style={{
                                    background: "rgba(255, 255, 255, 0.06)",
                                    border: errors.name ? "1px solid #f87171" : "1px solid rgba(255, 255, 255, 0.1)",
                                    boxShadow: errors.name ? "0 0 0 3px rgba(248, 113, 113, 0.15)" : "none"
                                }}
                                onFocus={(e) => {
                                    if (!errors.name) {
                                        e.target.style.border = "1px solid rgba(6, 182, 212, 0.6)";
                                        e.target.style.boxShadow = "0 0 0 3px rgba(6, 182, 212, 0.15)";
                                    }
                                }}
                                onBlur={(e) => {
                                    if (!errors.name) {
                                        e.target.style.border = "1px solid rgba(255, 255, 255, 0.1)";
                                        e.target.style.boxShadow = "none";
                                    }
                                }}
                            />
                        </div>
                        {errors.name && (
                            <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                            Email
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter Email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                                style={{
                                    background: "rgba(255, 255, 255, 0.06)",
                                    border: errors.email ? "1px solid #f87171" : "1px solid rgba(255, 255, 255, 0.1)",
                                    boxShadow: errors.email ? "0 0 0 3px rgba(248, 113, 113, 0.15)" : "none"
                                }}
                                onFocus={(e) => {
                                    if (!errors.email) {
                                        e.target.style.border = "1px solid rgba(6, 182, 212, 0.6)";
                                        e.target.style.boxShadow = "0 0 0 3px rgba(6, 182, 212, 0.15)";
                                    }
                                }}
                                onBlur={(e) => {
                                    if (!errors.email) {
                                        e.target.style.border = "1px solid rgba(255, 255, 255, 0.1)";
                                        e.target.style.boxShadow = "none";
                                    }
                                }}
                            />
                        </div>
                        {errors.email && (
                            <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                placeholder="Enter Password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                                style={{
                                    background: "rgba(255, 255, 255, 0.06)",
                                    border: errors.password ? "1px solid #f87171" : "1px solid rgba(255, 255, 255, 0.1)",
                                    boxShadow: errors.password ? "0 0 0 3px rgba(248, 113, 113, 0.15)" : "none"
                                }}
                                onFocus={(e) => {
                                    if (!errors.password) {
                                        e.target.style.border = "1px solid rgba(6, 182, 212, 0.6)";
                                        e.target.style.boxShadow = "0 0 0 3px rgba(6, 182, 212, 0.15)";
                                    }
                                }}
                                onBlur={(e) => {
                                    if (!errors.password) {
                                        e.target.style.border = "1px solid rgba(255, 255, 255, 0.1)";
                                        e.target.style.boxShadow = "none";
                                    }
                                }}
                            />
                        </div>
                        {errors.password && (
                            <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {errors.password}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full text-white font-semibold py-3.5 rounded-xl transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        style={{
                            background: loading
                                ? "rgba(6, 182, 212, 0.5)"
                                : "linear-gradient(135deg, #06b6d4, #7c3aed)",
                            boxShadow: loading ? "none" : "0 8px 30px rgba(6, 182, 212, 0.35)",
                        }}
                        onMouseEnter={(e) => {
                            if (!loading) {
                                e.target.style.transform = "translateY(-2px)";
                                e.target.style.boxShadow = "0 12px 40px rgba(6, 182, 212, 0.5)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = "translateY(0)";
                            e.target.style.boxShadow = loading ? "none" : "0 8px 30px rgba(6, 182, 212, 0.35)";
                        }}
                    >
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Registering...
                            </span>
                        ) : "Register"}
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
                    <span className="text-gray-500 text-xs uppercase tracking-wider">or</span>
                    <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
                </div>

                <p className="text-center text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold transition-all duration-200 hover:underline"
                        style={{ color: "#67e8f9" }}
                        onMouseEnter={(e) => e.target.style.color = "#a5f3fc"}
                        onMouseLeave={(e) => e.target.style.color = "#67e8f9"}
                    >
                        Login
                    </Link>
                </p>
            </div>

            {/* Popup Modal */}
            {popup.show && (
                <div className="fixed inset-0 flex items-center justify-center z-50 px-4 animate-[fadeIn_0.2s_ease-out]"
                    style={{ background: "rgba(0, 0, 0, 0.6)", backdropFilter: "blur(8px)" }}>
                    <div className="w-full max-w-sm text-center animate-[scaleIn_0.3s_ease-out]"
                        style={{
                            background: "rgba(30, 27, 60, 0.95)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            borderRadius: "20px",
                            padding: "32px 28px",
                            boxShadow: "0 25px 60px rgba(0, 0, 0, 0.5)"
                        }}>

                        {/* Icon */}
                        <div className="flex justify-center mb-4">
                            <div className="w-14 h-14 rounded-full flex items-center justify-center"
                                style={{
                                    background: popup.type === "success"
                                        ? "linear-gradient(135deg, #10b981, #059669)"
                                        : "linear-gradient(135deg, #ef4444, #dc2626)",
                                    boxShadow: popup.type === "success"
                                        ? "0 8px 25px rgba(16, 185, 129, 0.4)"
                                        : "0 8px 25px rgba(239, 68, 68, 0.4)"
                                }}>
                                {popup.type === "success" ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </div>
                        </div>

                        <p className={`text-xl font-bold mb-2 ${popup.type === "success" ? "text-emerald-400" : "text-red-400"}`}>
                            {popup.type === "success" ? "Success!" : "Oops!"}
                        </p>
                        <p className="text-gray-400 text-sm mb-6">{popup.message}</p>
                        <button
                            onClick={() => setPopup({ ...popup, show: false })}
                            className="px-8 py-2.5 rounded-xl text-white font-medium transition-all duration-200 cursor-pointer"
                            style={{
                                background: popup.type === "success"
                                    ? "linear-gradient(135deg, #10b981, #059669)"
                                    : "linear-gradient(135deg, #ef4444, #dc2626)",
                                boxShadow: popup.type === "success"
                                    ? "0 4px 15px rgba(16, 185, 129, 0.3)"
                                    : "0 4px 15px rgba(239, 68, 68, 0.3)"
                            }}
                            onMouseEnter={(e) => e.target.style.transform = "translateY(-1px)"}
                            onMouseLeave={(e) => e.target.style.transform = "translateY(0)"}
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}

            {/* Keyframes */}
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scaleIn {
                    from { opacity: 0; transform: scale(0.9); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </div>
    );
}

export default Register;