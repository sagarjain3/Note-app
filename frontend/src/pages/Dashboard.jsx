import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { createNote, getNotes, deleteNote, updateNote } from "../features/notes/noteService.js";
import { setNotes, addNote, removeNote, setLoading, setError, editNote } from "../features/notes/noteSlice.js";
import { clearUser } from "../features/auth/authSlice.js";
import { logoutUser } from "../features/auth/authService.js";

function Dashboard() {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { notes, loading, error } = useSelector((state) => state.notes);

    const [formData, setFormData] = useState({ title: "", content: "" });
    const [errors, setErrors] = useState({});
    const [showForm, setShowForm] = useState(false);
    const [popup, setPopup] = useState({ show: false, type: "success", message: "" });
    const [editingNote, setEditingNote] = useState(null);
    const [editFormData, setEditFormData] = useState({ title: "", content: "" });
    const [editErrors, setEditErrors] = useState({});

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            dispatch(setLoading(true));
            const data = await getNotes();
            dispatch(setNotes(data.notes));
        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Failed to fetch notes"));
            setPopup({
                show: true,
                type: "error",
                message: error.response?.data?.message || "Failed to fetch notes",
            });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = "Title is required";
        if (!formData.content.trim()) newErrors.content = "Content is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        try {
            dispatch(setLoading(true));
            const data = await createNote(formData);
            dispatch(addNote(data.note));
            setFormData({ title: "", content: "" });
            setShowForm(false);
            setPopup({ show: true, type: "success", message: "Note created successfully" });
        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Failed to create note"));
            setPopup({
                show: true,
                type: "error",
                message: error.response?.data?.message || "Failed to create note",
            });
        }
    };

    const handleDelete = async (id) => {
        try {
            dispatch(setLoading(true));
            await deleteNote(id);
            dispatch(removeNote(id));
            setPopup({ show: true, type: "success", message: "Note deleted successfully" });
        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Failed to delete note"));
            setPopup({
                show: true,
                type: "error",
                message: error.response?.data?.message || "Failed to delete note",
            });
        }
    };

    const handleLogout = async () => {
        try {
            await logoutUser();
            dispatch(clearUser());
        } catch (error) {
            setPopup({ show: true, type: "error", message: "Logout failed, try again" });
        }
    };
    const handleEditClick = (note) => {
        setEditingNote(note._id);
        setEditFormData({ title: note.title, content: note.content });
        setEditErrors({});
    };

    const handleEditChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
        if (editErrors[e.target.name]) {
            setEditErrors({ ...editErrors, [e.target.name]: "" });
        }
    };

    const validateEditForm = () => {
        const newErrors = {};
        if (!editFormData.title.trim()) newErrors.title = "Title is required";
        if (!editFormData.content.trim()) newErrors.content = "Content is required";
        setEditErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleUpdate = async (id) => {
        if (!validateEditForm()) return;

        try {
            dispatch(setLoading(true));
            const data = await updateNote(id, editFormData);
            dispatch(editNote(data.note));
            setEditingNote(null);
            setPopup({ show: true, type: "success", message: "Note updated successfully" });
        } catch (error) {
            dispatch(setError(error.response?.data?.message || "Failed to update note"));
            setPopup({
                show: true,
                type: "error",
                message: error.response?.data?.message || "Failed to update note",
            });
        }
    };

    // Color palette for note cards — cycles through these
    const noteColors = [
        { border: "rgba(124, 58, 237, 0.3)", glow: "rgba(124, 58, 237, 0.08)", accent: "#a78bfa" },
        { border: "rgba(6, 182, 212, 0.3)", glow: "rgba(6, 182, 212, 0.08)", accent: "#67e8f9" },
        { border: "rgba(236, 72, 153, 0.3)", glow: "rgba(236, 72, 153, 0.08)", accent: "#f9a8d4" },
        { border: "rgba(16, 185, 129, 0.3)", glow: "rgba(16, 185, 129, 0.08)", accent: "#6ee7b7" },
        { border: "rgba(251, 146, 60, 0.3)", glow: "rgba(251, 146, 60, 0.08)", accent: "#fdba74" },
        { border: "rgba(99, 102, 241, 0.3)", glow: "rgba(99, 102, 241, 0.08)", accent: "#a5b4fc" },
    ];

    return (
        <div className="min-h-screen relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)" }}>

            {/* Animated floating orbs */}
            <div className="fixed top-[-120px] right-[-80px] w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse pointer-events-none"
                style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />
            <div className="fixed bottom-[-150px] left-[-100px] w-[500px] h-[500px] rounded-full opacity-15 blur-3xl animate-pulse pointer-events-none"
                style={{ background: "radial-gradient(circle, #06b6d4, transparent)", animationDelay: "1.5s" }} />
            <div className="fixed top-1/2 right-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl animate-pulse pointer-events-none"
                style={{ background: "radial-gradient(circle, #ec4899, transparent)", animationDelay: "3s" }} />

            {/* Navbar */}
            <nav className="sticky top-0 z-40 animate-[slideDown_0.5s_ease-out]"
                style={{
                    background: "rgba(15, 12, 41, 0.8)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
                }}>
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{
                                background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                                boxShadow: "0 4px 15px rgba(124, 58, 237, 0.3)"
                            }}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold text-white tracking-tight">Notes App</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl"
                            style={{ background: "rgba(255, 255, 255, 0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                                style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}>
                                {user?.name?.charAt(0)?.toUpperCase() || "U"}
                            </div>
                            <span className="text-sm text-gray-300">
                                {user?.name}
                            </span>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer"
                            style={{
                                background: "rgba(239, 68, 68, 0.12)",
                                border: "1px solid rgba(239, 68, 68, 0.2)",
                                color: "#fca5a5"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "rgba(239, 68, 68, 0.25)";
                                e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.4)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "rgba(239, 68, 68, 0.12)";
                                e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.2)";
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 relative z-10">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-[fadeInUp_0.5s_ease-out]">
                    <div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">My Notes</h2>
                        <p className="text-gray-400 text-sm mt-1">
                            {notes.length === 0 ? "Start creating your notes" : `${notes.length} note${notes.length !== 1 ? "s" : ""} total`}
                        </p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm transition-all duration-300 cursor-pointer"
                        style={{
                            background: showForm
                                ? "rgba(255, 255, 255, 0.1)"
                                : "linear-gradient(135deg, #7c3aed, #06b6d4)",
                            boxShadow: showForm ? "none" : "0 8px 25px rgba(124, 58, 237, 0.3)",
                            border: showForm ? "1px solid rgba(255,255,255,0.15)" : "none"
                        }}
                        onMouseEnter={(e) => {
                            if (!showForm) {
                                e.currentTarget.style.transform = "translateY(-2px)";
                                e.currentTarget.style.boxShadow = "0 12px 35px rgba(124, 58, 237, 0.45)";
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            if (!showForm) {
                                e.currentTarget.style.boxShadow = "0 8px 25px rgba(124, 58, 237, 0.3)";
                            }
                        }}
                    >
                        {showForm ? (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Cancel
                            </>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                </svg>
                                New Note
                            </>
                        )}
                    </button>
                </div>

                {/* Create Note Form */}
                {showForm && (
                    <div className="mb-8 animate-[fadeInUp_0.4s_ease-out]"
                        style={{
                            background: "rgba(255, 255, 255, 0.06)",
                            backdropFilter: "blur(16px)",
                            WebkitBackdropFilter: "blur(16px)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            borderRadius: "20px",
                            padding: "28px",
                            boxShadow: "0 15px 40px rgba(0, 0, 0, 0.3)"
                        }}>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-white">
                                Create New Note
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Enter title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300"
                                    style={{
                                        background: "rgba(255, 255, 255, 0.06)",
                                        border: errors.title ? "1px solid #f87171" : "1px solid rgba(255, 255, 255, 0.1)",
                                        boxShadow: errors.title ? "0 0 0 3px rgba(248, 113, 113, 0.15)" : "none"
                                    }}
                                    onFocus={(e) => {
                                        if (!errors.title) {
                                            e.target.style.border = "1px solid rgba(124, 58, 237, 0.6)";
                                            e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)";
                                        }
                                    }}
                                    onBlur={(e) => {
                                        if (!errors.title) {
                                            e.target.style.border = "1px solid rgba(255, 255, 255, 0.1)";
                                            e.target.style.boxShadow = "none";
                                        }
                                    }}
                                />
                                {errors.title && (
                                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Content
                                </label>
                                <textarea
                                    name="content"
                                    placeholder="Write your note here..."
                                    value={formData.content}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all duration-300 resize-none"
                                    style={{
                                        background: "rgba(255, 255, 255, 0.06)",
                                        border: errors.content ? "1px solid #f87171" : "1px solid rgba(255, 255, 255, 0.1)",
                                        boxShadow: errors.content ? "0 0 0 3px rgba(248, 113, 113, 0.15)" : "none"
                                    }}
                                    onFocus={(e) => {
                                        if (!errors.content) {
                                            e.target.style.border = "1px solid rgba(124, 58, 237, 0.6)";
                                            e.target.style.boxShadow = "0 0 0 3px rgba(124, 58, 237, 0.15)";
                                        }
                                    }}
                                    onBlur={(e) => {
                                        if (!errors.content) {
                                            e.target.style.border = "1px solid rgba(255, 255, 255, 0.1)";
                                            e.target.style.boxShadow = "none";
                                        }
                                    }}
                                />
                                {errors.content && (
                                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {errors.content}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full text-white font-semibold py-3 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                style={{
                                    background: loading ? "rgba(124, 58, 237, 0.5)" : "linear-gradient(135deg, #7c3aed, #06b6d4)",
                                    boxShadow: loading ? "none" : "0 8px 25px rgba(124, 58, 237, 0.3)",
                                }}
                                onMouseEnter={(e) => {
                                    if (!loading) {
                                        e.target.style.transform = "translateY(-1px)";
                                        e.target.style.boxShadow = "0 12px 35px rgba(124, 58, 237, 0.45)";
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = "translateY(0)";
                                    e.target.style.boxShadow = loading ? "none" : "0 8px 25px rgba(124, 58, 237, 0.3)";
                                }}
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Saving...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                        Save Note
                                    </span>
                                )}
                            </button>
                        </form>
                    </div>
                )}

                {/* Notes List */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <svg className="animate-spin w-10 h-10 mb-4" style={{ color: "#7c3aed" }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <p className="text-gray-400 text-sm">Loading notes...</p>
                    </div>
                ) : notes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 animate-[fadeInUp_0.5s_ease-out]">
                        <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                            style={{
                                background: "rgba(255, 255, 255, 0.05)",
                                border: "1px solid rgba(255,255,255,0.08)"
                            }}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <p className="text-gray-400 text-lg font-medium">No notes yet</p>
                        <p className="text-gray-500 text-sm mt-1">
                            Click <span className="font-semibold" style={{ color: "#a78bfa" }}>"+ New Note"</span> to create your first note
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {notes.map((note, index) => {
                            const color = noteColors[index % noteColors.length];
                            return (
                                <div
                                    key={note._id}
                                    className="group transition-all duration-300 animate-[fadeInUp_0.4s_ease-out]"
                                    style={{
                                        background: "rgba(255, 255, 255, 0.05)",
                                        backdropFilter: "blur(12px)",
                                        WebkitBackdropFilter: "blur(12px)",
                                        border: `1px solid ${color.border}`,
                                        borderRadius: "18px",
                                        padding: "22px",
                                        boxShadow: `0 8px 30px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255,255,255,0.05)`,
                                        animationDelay: `${index * 0.05}s`,
                                        animationFillMode: "both"
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "translateY(-4px)";
                                        e.currentTarget.style.boxShadow = `0 15px 40px rgba(0, 0, 0, 0.3), 0 0 30px ${color.glow}`;
                                        e.currentTarget.style.borderColor = color.accent;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)";
                                        e.currentTarget.style.boxShadow = `0 8px 30px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255,255,255,0.05)`;
                                        e.currentTarget.style.borderColor = color.border;
                                    }}
                                >
                                    {editingNote === note._id ? (
                                        // Edit Mode
                                        <div className="space-y-3">
                                            <input
                                                type="text"
                                                name="title"
                                                value={editFormData.title}
                                                onChange={handleEditChange}
                                                className="w-full px-3 py-2.5 rounded-lg text-white text-sm focus:outline-none transition-all duration-300"
                                                style={{
                                                    background: "rgba(255, 255, 255, 0.08)",
                                                    border: editErrors.title ? "1px solid #f87171" : "1px solid rgba(255, 255, 255, 0.12)",
                                                }}
                                                onFocus={(e) => {
                                                    if (!editErrors.title) {
                                                        e.target.style.border = "1px solid rgba(124, 58, 237, 0.5)";
                                                        e.target.style.boxShadow = "0 0 0 2px rgba(124, 58, 237, 0.12)";
                                                    }
                                                }}
                                                onBlur={(e) => {
                                                    if (!editErrors.title) {
                                                        e.target.style.border = "1px solid rgba(255, 255, 255, 0.12)";
                                                        e.target.style.boxShadow = "none";
                                                    }
                                                }}
                                            />
                                            {editErrors.title && (
                                                <p className="text-red-400 text-xs flex items-center gap-1">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {editErrors.title}
                                                </p>
                                            )}

                                            <textarea
                                                name="content"
                                                value={editFormData.content}
                                                onChange={handleEditChange}
                                                rows={3}
                                                className="w-full px-3 py-2.5 rounded-lg text-white text-sm focus:outline-none transition-all duration-300 resize-none"
                                                style={{
                                                    background: "rgba(255, 255, 255, 0.08)",
                                                    border: editErrors.content ? "1px solid #f87171" : "1px solid rgba(255, 255, 255, 0.12)",
                                                }}
                                                onFocus={(e) => {
                                                    if (!editErrors.content) {
                                                        e.target.style.border = "1px solid rgba(124, 58, 237, 0.5)";
                                                        e.target.style.boxShadow = "0 0 0 2px rgba(124, 58, 237, 0.12)";
                                                    }
                                                }}
                                                onBlur={(e) => {
                                                    if (!editErrors.content) {
                                                        e.target.style.border = "1px solid rgba(255, 255, 255, 0.12)";
                                                        e.target.style.boxShadow = "none";
                                                    }
                                                }}
                                            />
                                            {editErrors.content && (
                                                <p className="text-red-400 text-xs flex items-center gap-1">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {editErrors.content}
                                                </p>
                                            )}

                                            <div className="flex gap-2 pt-1">
                                                <button
                                                    onClick={() => handleUpdate(note._id)}
                                                    disabled={loading}
                                                    className="flex-1 flex items-center justify-center gap-1.5 text-white text-xs font-medium py-2 rounded-lg transition-all duration-200 disabled:opacity-50 cursor-pointer"
                                                    style={{
                                                        background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                                                        boxShadow: "0 4px 12px rgba(124, 58, 237, 0.25)"
                                                    }}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {loading ? "Saving..." : "Save"}
                                                </button>
                                                <button
                                                    onClick={() => setEditingNote(null)}
                                                    className="flex-1 flex items-center justify-center gap-1.5 text-gray-300 text-xs font-medium py-2 rounded-lg transition-all duration-200 cursor-pointer"
                                                    style={{
                                                        background: "rgba(255, 255, 255, 0.08)",
                                                        border: "1px solid rgba(255,255,255,0.1)"
                                                    }}
                                                    onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.14)"}
                                                    onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)"}
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        // View Mode
                                        <>
                                            {/* Top color accent bar */}
                                            <div className="w-10 h-1 rounded-full mb-4" style={{ background: color.accent, opacity: 0.6 }} />

                                            <div className="flex justify-between items-start mb-3">
                                                <h3 className="text-base font-semibold text-white truncate pr-2"
                                                    style={{ maxWidth: "calc(100% - 70px)" }}>
                                                    {note.title}
                                                </h3>
                                                <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                    <button
                                                        onClick={() => handleEditClick(note)}
                                                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
                                                        style={{ background: "rgba(124, 58, 237, 0.15)" }}
                                                        onMouseEnter={(e) => e.currentTarget.style.background = "rgba(124, 58, 237, 0.3)"}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = "rgba(124, 58, 237, 0.15)"}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" style={{ color: "#a78bfa" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(note._id)}
                                                        className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 cursor-pointer"
                                                        style={{ background: "rgba(239, 68, 68, 0.12)" }}
                                                        onMouseEnter={(e) => e.currentTarget.style.background = "rgba(239, 68, 68, 0.3)"}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = "rgba(239, 68, 68, 0.12)"}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" style={{ color: "#fca5a5" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                            <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-4">
                                                {note.content}
                                            </p>
                                            <div className="flex items-center gap-2 pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                <p className="text-xs text-gray-500">
                                                    {new Date(note.createdAt).toLocaleDateString("en-IN", {
                                                        day: "numeric",
                                                        month: "short",
                                                        year: "numeric",
                                                    })}
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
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
                    from { opacity: 0; transform: translateY(20px); }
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
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}

export default Dashboard;