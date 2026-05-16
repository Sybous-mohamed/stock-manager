import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setSuccessMessage("");
        try {
            await api.get("/sanctum/csrf-cookie").catch(() => {
                console.log("CSRF cookie initialized");
            });
            const response = await api.post("/api/register", formData);
            setSuccessMessage("Compte créé avec succès ! Redirection en cours...");
            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));
            }
            setTimeout(() => {
                navigate("/verify-email", { replace: true, state: { email: formData.email } }); 
            }, 1500);

        } catch (error) {
            if (error.response && error.response.data.errors) {
                setErrors(error.response.data.errors);
            } else {
                setErrors({ global: "Une erreur est survenue lors de la connexion au serveur. Veuillez réessayer." });
            }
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

            {/* Formulaire d'inscription */}
            <div className="bg-white rounded-[4px] shadow-md border-t-6 border-[#006233] border-b-3 border-[#c1272d] w-full max-w-[500px] p-7.5 my-7.5 box-border">
                <div className="text-center mb-[25px] border-b border-[#eee] pb-3.5">
                    <h2 className="m-0 text-22px text-[#111] font-bold uppercase tracking-[0.5px]">Création de Compte</h2>
                    <h3 className="m-0 mt-1.5 text-13px text-[#777] font-medium">Initialisation du premier administrateur</h3>
                </div>

                {/* Messages d'état */}
                {successMessage && <div className="bg-[#d4edda] text-[#155724] p-2.5 rounded-[3px] mb-3.5 text-13px text-center font-medium">{successMessage}</div>}
                {errors.global && <div className="bg-[#f8d7da] text-[#721c24] p-2.5 rounded-[3px] mb-3.5 text-13px text-center font-medium">{errors.global}</div>}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
                    
                    {/* Nom Complet */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-13px font-semibold text-[#444]">
                            Nom Complet <span className="text-[#c1272d]">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`p-2.5 text-14px border rounded-[3px] bg-[#fcfcfc] outline-none transition-colors duration-200 ${
                                errors.name ? 'border-[#c1272d] bg-[#fff8f8]' : 'border-[#ccc] focus:border-[#006233]'
                            }`}
                            placeholder="Ton Nom Complet"
                            required
                        />
                        {errors.name && <span className="text-[#c1272d] text-11px mt-0.5">{errors.name[0]}</span>}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-13px font-semibold text-[#444]">
                            Adresse Électronique <span className="text-[#c1272d]">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`p-2.5 text-14px border rounded-[3px] bg-[#fcfcfc] outline-none transition-colors duration-200 ${
                                errors.email ? 'border-[#c1272d] bg-[#fff8f8]' : 'border-[#ccc] focus:border-[#006233]'
                            }`}
                            placeholder="example@gmail.com"
                            required
                        />
                        {errors.email && <span className="text-[#c1272d] text-11px mt-0.5">{errors.email[0]}</span>}
                    </div>

                    {/* Mot de Passe */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-13px font-semibold text-[#444]">
                            Mot de Passe <span className="text-[#c1272d]">*</span>
                        </label>
                        <div className="relative w-full flex items-center">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className={`w-full p-2.5 pr-10 text-14px border rounded-[3px] bg-[#fcfcfc] outline-none transition-colors duration-200 ${
                                    errors.password ? 'border-[#c1272d] bg-[#fff8f8]' : 'border-[#ccc] focus:border-[#006233]'
                                }`}
                                placeholder="••••••••"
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
                        {errors.password && <span className="text-[#c1272d] text-11px mt-0.5">{errors.password[0]}</span>}
                    </div>

                    {/* Confirmation Mot de Passe */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-13px font-semibold text-[#444]">
                            Confirmation du Mot de Passe <span className="text-[#c1272d]">*</span>
                        </label>
                        <div className="relative w-full flex items-center">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="password_confirmation"
                                value={formData.password_confirmation}
                                onChange={handleChange}
                                className="w-full p-2.5 pr-10 text-14px border border-[#ccc] rounded-[3px] bg-[#fcfcfc] outline-none focus:border-[#006233]"
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 text-gray-500 hover:text-[#006233] focus:outline-none bg-transparent border-none p-0 cursor-pointer flex items-center justify-center"
                                title={showConfirmPassword ? "Masquer la confirmation" : "Afficher la confirmation"}
                            >
                                {showConfirmPassword ? (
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

                    {/* Bouton de soumission */}
                    <button type="submit" className="bg-[#006233] text-white border border-[#004d26] p-3 text-15px font-bold rounded-[3px] cursor-pointer mt-2.5 shadow-sm hover:bg-[#004d26] transition-colors duration-200 uppercase tracking-[0.5px]">
                        Enregistrer le Compte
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

export default Register;