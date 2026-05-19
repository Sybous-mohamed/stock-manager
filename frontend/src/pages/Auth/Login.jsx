import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios"; 

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.post("/api/login", {
                email,
                password,
            });

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));

                const user = response.data.user;

                if (user.email_verified_at === null) {
                    navigate("/verify-email", { state: { email: user.email } });
                    return;
                }
                switch (user.role) {
                    case "admin":
                        navigate("/admin/dashboard");
                        break;
                    case "magasinier":
                        navigate("/magasinier/dashboard");
                        break;
                    case "user":
                        navigate("/user/dashboard");
                        break;
                    default:
                        break;
                }
            }
        } catch (err) {
            console.error(err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Adresse électronique ou mot de passe incorrect.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#f4f6f9] min-h-screen flex flex-col items-center justify-between font-sans p-2.5 box-border" dir="ltr">
            {/* Header Administratif Officiel avec Logos */}
            <div className="w-full max-w-[1000px] flex justify-between items-center border-b-3 border-[#006233] py-4 px-4 bg-white shadow-sm rounded-[4px] mt-4">
                {/* Logo Ministère (Gauche) */}
                <div className="flex items-center justify-start w-1/3">
                    <img 
                        src="/image/LOGO.png" 
                        alt="Ministère du Tourisme" 
                        className="h-[75px] w-auto object-contain"
                    />
                </div>
                
                {/* Titre Central */}
                <div className="flex flex-col items-center w-1/3 text-center">
                    <div className="text-16px font-bold text-[#006233] uppercase tracking-[0.5px]">
                        Plateforme de Gestion de Magasin
                    </div>
                    <div className="text-13px text-[#555] font-semibold mt-1">
                        Contrôle des Stocks & Logistique
                    </div>
                    <div className="text-11px text-[#888] italic mt-0.5">
                        ISTAHT TANGER
                    </div>
                </div>

                {/* Logo ISTAHT (Droite) */}
                <div className="flex items-center justify-end w-1/3">
                    <img 
                        src="/image/ISTAHT.png" 
                        alt="ISTAHT de Tanger" 
                        className="h-[75px] w-auto object-contain"
                    />
                </div>
            </div>

            {/* Login Card */}
            <div className="bg-white rounded-[4px] shadow-md border-t-6 border-[#006233] border-b-3 border-[#c1272d] w-full max-w-[450px] p-7.5 my-7.5 box-border">
                <div className="text-center mb-6">
                    <h2 className="m-0 text-22px text-[#111] font-bold uppercase tracking-[0.5px]">Connexion</h2>
                    <h3 className="m-0 text-13px text-[#777] font-medium">Authentification à votre espace</h3>
                </div>

                {/* Affichage de l'Erreur */}
                {error && (
                    <div className="bg-[#f8d7da] text-[#721c24] border border-[#f5c6cb] p-3 rounded-[3px] mb-4 text-13px text-center font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    {/* Input Email */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-13px font-semibold text-[#444]">Adresse Électronique</label>
                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-2.5 border border-gray-300 rounded-[4px] outline-none focus:border-[#006233]"
                            required
                        />
                    </div>

                    {/* Input Password */}
                    <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center">
                            <label className="text-13px font-semibold text-[#444]">Mot de passe</label>
                            <span 
                                onClick={() => navigate("/forgot-password")} 
                                className="text-12px text-[#006233] hover:underline cursor-pointer font-medium"
                            >
                                Mot de passe oublié ?
                            </span>
                        </div>
                        
                        <div className="relative w-full flex items-center">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full p-2.5 pr-10 border border-gray-300 rounded-[4px] outline-none focus:border-[#006233]"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 text-gray-500 hover:text-[#006233] focus:outline-none bg-transparent border-none p-0 cursor-pointer flex items-center justify-center"
                                title={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Button Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#006233] text-white border border-[#004d26] p-3 text-15px font-bold rounded-[3px] cursor-pointer shadow-sm hover:bg-[#004d26] transition-colors mt-2 disabled:opacity-50 uppercase tracking-[0.5px]"
                    >
                        {loading ? "Connexion en cours..." : "Se connecter"}
                    </button>
                </form>
            </div>

            {/* Footer */}
            <div className="w-full text-center text-11px text-[#888] py-3.5 border-t border-[#e0e0e0] bg-[#f9f9f9]">
                Tous droits réservés &copy; {new Date().getFullYear()} - Application de Gestion de Stock & Magasin ISTAHT
            </div>
        </div>
    );
}



export default Login;


