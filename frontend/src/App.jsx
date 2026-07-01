import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import useGetCurrnetUser from "./hooks/useGetCurrentUser.jsx";
import { useSelector } from "react-redux";


function App() {
    const { user } = useSelector(state => state.auth)
    useGetCurrnetUser()
    return (

        <Routes>
            <Route path="/" element={user ? <Dashboard /> : <Navigate to={"/login"} />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to={"/"} />} />
            <Route path="/login" element={!user ? <Login /> : <Navigate to={"/"} />} />
        </Routes>

    );
}

export default App;
