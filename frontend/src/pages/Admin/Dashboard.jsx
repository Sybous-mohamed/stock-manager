import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios"; // تأكد من المسار ديال axios

export default function Dashboard() {
    const navigate = useNavigate();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        try {
            const token = localStorage.getItem("token");
            
            // 1. إرسال طلب للباكاند باش يمسح الـ Token من قاعدة البيانات
            await api.post("/api/logout", {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } catch (error) {
            console.error("خطأ في تسجيل الخروج:", error);
        } finally {
            // 2. فجميع الحالات (سواء نجح الـ API ولا طاح السيرفور)، خاصنا نمسحو البيانات من المتصفح
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            
            // 3. توجيه المستخدم لصفحة الدخول
            navigate("/login", { replace: true });
        }
    };

    return (
        <button 
    onClick={handleLogout}
    disabled={isLoggingOut}
    className="bg-[#c1272d] text-white border border-[#a11f24] px-4 py-2.5 text-14px font-bold rounded-[3px] cursor-pointer shadow-sm hover:bg-[#a11f24] transition-colors duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
>
    {isLoggingOut ? "جاري الخروج..." : "تسجيل الخروج 🚪"}
</button>
);
}