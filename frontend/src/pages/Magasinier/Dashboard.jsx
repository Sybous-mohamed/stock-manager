import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Assure-toi d'importer ton instance api (axios ou fetch)
// import api from '../services/api'; 

export default function Sidebar() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  // Pour le test, on définit un rôle par défaut. 
  // En prod, tu récupèreras ça depuis ton contexte ou localStorage.
  const [currentRole, setCurrentRole] = useState('admin');

  // Logique de déconnexion que tu as fournie
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const token = localStorage.getItem("token");
      
      // 1. إرسال طلب للباكاند باش يمسح الـ Token من قاعدة البيانات
      // (Décommenter et adapter l'import api en haut si besoin)
      /*
      await api.post("/api/logout", {}, {
        headers: { Authorization: Bearer ${token} }
      });
      */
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

  // Structure des menus basée sur le cahier des charges
  const menuSections = [
    {
      id: 'demandeur',
      title: 'Espace Service',
      roles: ['admin', 'demandeur'],
      items: [
        { title: 'Mes Demandes Internes', icon: 'clipboard', path: '/demandes', roles: ['admin', 'demandeur'] },
        { title: 'Réservations', icon: 'bookmark', path: '/reservations', roles: ['admin', 'demandeur'] },
      ]
    },
    {
      id: 'magasinier',
      title: 'Gestion Magasin',
      roles: ['admin', 'magasinier'],
      items: [
        { title: 'Fiches Articles', icon: 'box', path: '/articles', roles: ['admin', 'magasinier'] },
        { title: 'Mouvements de Stock', icon: 'transfer', path: '/mouvements', roles: ['admin', 'magasinier'] },
        { title: 'Inventaire Physique', icon: 'barcode', path: '/inventaire', roles: ['admin', 'magasinier'] },
        { title: 'Suivi & Alertes', icon: 'bell', path: '/alertes', roles: ['admin', 'magasinier'] },
      ]
    },
    {
      id: 'admin',
      title: 'Direction & Achats',
      roles: ['admin'],
      items: [
        { title: 'Achats & Commandes', icon: 'shopping-cart', path: '/achats', roles: ['admin'] },
        { title: 'Éditions & Rapports', icon: 'document-report', path: '/rapports', roles: ['admin'] },
        { title: 'Administration', icon: 'database', path: '/admin', roles: ['admin'] },
      ]
    }
  ];

  // Dictionnaire d'icônes SVG simples
  const renderIcon = (iconName) => {
    const icons = {
      box: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
      transfer: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>,
      barcode: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-16v16M8 4v16M4 4v16m14-16v16M6 4v16" /></svg>,
      bell: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
      clipboard: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
      bookmark: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>,
      'shopping-cart': <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
      'document-report': <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
      database: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4" /></svg>,
    };
    return icons[iconName] || null;
  };

  return (
    // Utilisation d'un vert très foncé (emerald-950) pour le fond
    <div className="w-64 h-screen bg-emerald-950 border-r border-emerald-900 flex flex-col justify-between font-sans shadow-2xl">
      
      {/* HEADER : Logo & Nom de l'Institut */}
      <div>
        <div className="p-5 border-b border-emerald-900 bg-[#061c13]">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-700 text-white rounded shadow-md border border-emerald-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold text-emerald-50 tracking-wide uppercase">ISTAHT Tanger</h1>
              <span className="text-xs text-emerald-400 font-medium tracking-tight">Gestion des Stocks</span>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-200px)] custom-scrollbar">
          {menuSections
            .filter(section => section.roles.includes(currentRole))
            .map((section) => {
              const allowedItems = section.items.filter(item => item.roles.includes(currentRole));
              if (allowedItems.length === 0) return null;

              return (
                <div key={section.id} className="space-y-2">
                  <h3 className="text-xs font-semibold text-emerald-600/70 uppercase tracking-wider px-3">
                    {section.title}
                  </h3>
                  
                  <ul className="space-y-1">
                    {allowedItems.map((item, index) => (
                      <li key={index}>
                        <a
                          href={item.path}
                          className="flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm font-medium text-emerald-100 hover:bg-emerald-800 hover:text-white transition-all duration-200 group"
                        >
                          <span className="text-emerald-500 group-hover:text-white transition-colors">
                            {renderIcon(item.icon)}
                          </span>
                          <span>{item.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
        </nav>
      </div>

      {/* FOOTER : Profil, Test & Logout */}
      <div className="p-4 border-t border-emerald-900 bg-[#061c13] space-y-4">
        
        {/* Infos utilisateur */}
        <div className="flex items-center space-x-3 px-2">
          <div className="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center text-xs font-bold text-emerald-50 uppercase border border-emerald-700">
            {currentRole.substring(0, 2)}
          </div>
          <div>
            <p className="text-xs font-semibold text-emerald-100 capitalize">{currentRole}</p>
            <p className="text-[10px] text-green-400 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 inline-block animate-pulse"></span>
              En ligne
            </p>
          </div>
        </div>

        {/* --- À SUPPRIMER EN PROD : Sélecteur de rôle pour tes tests --- */}
        <div className="border-t border-emerald-900/50 pt-3">
          <select
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value)}
            className="w-full text-xs bg-emerald-900 text-emerald-100 border border-emerald-800 rounded p-1.5 focus:outline-none focus:border-emerald-500 mb-2"
          >
            <option value="admin">Test : Administrateur</option>
            <option value="magasinier">Test : Magasinier</option>
            <option value="demandeur">Test : Demandeur</option>
          </select>
        </div>
        {/* ----------------------------------------------------------- */}

        {/* زر تسجيل الخروج داخل الـ Footer باش يجي مريغل */}
        <button 
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full bg-red-600 hover:bg-red-700 text-white border border-red-700 px-4 py-2.5 text-xs font-bold rounded shadow-sm transition-colors duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isLoggingOut ? "جاري الخروج..." : "تسجيل الخروج 🚪"}
        </button>

      </div>
    </div>
  );
}