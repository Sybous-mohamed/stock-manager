import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoohatTahamok() {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  // 1. إدارة الأدوار (Roles) للتجريب
  const [currentRole, setCurrentRole] = useState('admin');

  // 2. قائمة الموردين (للـ Select)
  const [fournisseurs] = useState([
    { id: 1, nom: "Fournisseur Textile Nord" },
    { id: 2, nom: "Maroc Agro Distribution" },
    { id: 3, nom: "Société Équipement Tanger" }
  ]);

  // 3. كتالوج المواد المتوفرة
  const [catalogueArticles] = useState([
    { id: 101, designation: "Draps de lit 140x200", unite: "Pièce" },
    { id: 102, designation: "Huile d'olive", unite: "Litre" },
    { id: 103, designation: "Ampoules LED 12W", unite: "Pièce" },
    { id: 104, designation: "Serviettes de bain", unite: "Pièce" }
  ]);

  // 4. حالات (States) استمارة الطلب
  const [fournisseurId, setFournisseurId] = useState('');
  const [numeroCommande] = useState(`BC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  const [lignes, setLignes] = useState([
    { article_id: '', quantite_commandee: 1, prix_unitaire: 0 }
  ]);

  // منطق تسجيل الخروج
  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      // هنا يمكنك تفعيل الاتصال بالباكاند إذا لزم الأمر
      // const token = localStorage.getItem("token");
      // await api.post("/api/logout", {}, { headers: { Authorization: `Bearer ${token}` } });
    } catch (error) {
      console.error("خطأ في تسجيل الخروج:", error);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    }
  };

  // التحكم في أسطر السلع
  const ajouterLigne = () => {
    setLignes([...lignes, { article_id: '', quantite_commandee: 1, prix_unitaire: 0 }]);
  };

  const supprimerLigne = (index) => {
    setLignes(lignes.filter((_, i) => i !== index));
  };

  const handleLigneChange = (index, field, value) => {
    const nouvellesLignes = [...lignes];
    nouvellesLignes[index][field] = value;
    setLignes(nouvellesLignes);
  };

  const calculerTotal = () => {
    return lignes.reduce((total, ligne) => total + (ligne.quantite_commandee * ligne.prix_unitaire), 0).toFixed(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fournisseurId) {
      alert("المرجو اختيار المورد أولاً !");
      return;
    }

    const dataToSend = {
      numero_commande: numeroCommande,
      fournisseur_id: fournisseurId,
      lignes: lignes.filter(l => l.article_id !== '')
    };

    console.log("Données prêtes pour l'API :", dataToSend);
    alert(`✅ Commande ${numeroCommande} créée avec succès ! (Vérifie la console)`);
  };

  // هيكلة القوائم الجانبية حسب الصلاحيات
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
        { title: 'Éditions & Rapports', icon: 'rapports', roles: ['admin'] },
        { title: 'Administration', icon: 'database', path: '/admin', roles: ['admin'] },
      ]
    }
  ];

  // دالة رسم الأيقونات الصغيره
  const renderIcon = (iconName) => {
    const icons = {
      box: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
      transfer: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>,
      barcode: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-16v16M8 4v16M4 4v16m14-16v16M6 4v16" /></svg>,
      bell: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
      clipboard: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
      bookmark: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>,
      'shopping-cart': <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
      database: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.58 4 8 4s8-1.79 8-4" /></svg>,
    };
    return icons[iconName] || <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      
      {/* 1. SIDEBAR (الجهة اليسرى كاملة) */}
      <div className="w-64 bg-emerald-950 border-r border-emerald-900 flex flex-col justify-between shadow-2xl shrink-0 sticky top-0 h-screen">
        <div>
          {/* شريط المعهد العلوي */}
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

          {/* روابط التنقل المحمية بالأدوار */}
          <nav className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-220px)]">
            {menuSections
              .filter(section => section.roles.includes(currentRole))
              .map((section) => {
                const allowedItems = section.items.filter(item => item.roles.includes(currentRole));
                if (allowedItems.length === 0) return null;

                return (
                  <div key={section.id} className="space-y-2">
                    <h3 className="text-xs font-semibold text-emerald-500/70 uppercase tracking-wider px-3">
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

        {/* الجزء السفلي: الملف الشخصي وزر الخروج مريغل */}
        <div className="p-4 border-t border-emerald-900 bg-[#061c13] space-y-4">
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

          {/* محاكي الأدوار للتجريب (يُحذف قبل الرفع النهائي للإنتاج) */}
          <div className="border-t border-emerald-900/50 pt-2">
            <select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              className="w-full text-xs bg-emerald-900 text-emerald-100 border border-emerald-800 rounded p-1.5 focus:outline-none"
            >
              <option value="admin">Test : Administrateur</option>
              <option value="magasinier">Test : Magasinier</option>
              <option value="demandeur">Test : Demandeur</option>
            </select>
          </div>

          {/* زر تسجيل الخروج المثبت أسفل الـ Sidebar */}
          <button 
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full bg-red-600 hover:bg-red-700 text-white border border-red-700 px-4 py-2.5 text-xs font-bold rounded shadow-sm transition-colors duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoggingOut ? "جاري الخروج..." : "تسجيل الخروج 🚪"}
          </button>
        </div>
      </div>

      {/* 2. الـ MAIN CONTENT (الجهة اليمنى: استمارة طلبات الموردين) */}
      <div className="flex-1 p-8 flex justify-center items-start overflow-y-auto">
        <div className="w-full max-w-4xl bg-white border border-slate-200 rounded shadow-sm">
          
          {/* رأس الاستمارة الرسمية */}
          <div className="p-5 border-b border-emerald-950 bg-emerald-950 text-white rounded-t">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-lg font-bold tracking-wide uppercase">Royaume du Maroc</h1>
                <p className="text-xs text-emerald-300">ISTAHT Tanger — Direction Administration</p>
              </div>
              <div className="text-right">
                <h2 className="text-sm font-bold bg-emerald-800 px-3 py-1 rounded border border-emerald-700">
                  BON DE COMMANDE FOURNISSEUR
                </h2>
              </div>
            </div>
          </div>

          {/* نموذج البيانات والجدول الديناميكي */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            {/* القسم الأول: المعلومات العامة */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Numéro de Commande (Généré)
                </label>
                <input
                  type="text"
                  value={numeroCommande}
                  readOnly
                  className="w-full text-sm bg-slate-200 border border-slate-300 text-slate-600 rounded p-2 font-mono focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Sélectionner le Fournisseur <span className="text-red-500">*</span>
                </label>
                <select
                  value={fournisseurId}
                  onChange={(e) => setFournisseurId(e.target.value)}
                  required
                  className="w-full text-sm bg-white border border-slate-300 rounded p-2 focus:outline-none focus:border-emerald-700"
                >
                  <option value="">-- Choisir un fournisseur --</option>
                  {fournisseurs.map(f => (
                    <option key={f.id} value={f.id}>{f.nom}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* القسم الثاني: جدول اختيار السلع */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Détails des Articles commandés
                </h3>
                <button
                  type="button"
                  onClick={ajouterLigne}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1 transition-colors"
                >
                  ➕ Ajouter un article
                </button>
              </div>

              <div className="border border-slate-200 rounded overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-600 text-xs font-bold uppercase border-b border-slate-200">
                      <th className="p-3 w-1/2">Désignation de l'Article</th>
                      <th className="p-3 text-center w-1/6">Quantité</th>
                      <th className="p-3 text-center w-1/5">Prix Unitaire (DH)</th>
                      <th className="p-3 text-right w-1/12">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {lignes.map((ligne, index) => (
                      <tr key={index} className="hover:bg-slate-50/50">
                        {/* اختيار المادة */}
                        <td className="p-2">
                          <select
                            value={ligne.article_id}
                            onChange={(e) => handleLigneChange(index, 'article_id', e.target.value)}
                            required
                            className="w-full text-sm bg-white border border-slate-300 rounded p-1.5 focus:outline-none focus:border-emerald-700"
                          >
                            <option value="">-- Choisir un article --</option>
                            {catalogueArticles.map(art => (
                              <option key={art.id} value={art.id}>
                                {art.designation} ({art.unite})
                              </option>
                            ))}
                          </select>
                        </td>

                        {/* الكمية */}
                        <td className="p-2">
                          <input
                            type="number"
                            min="1"
                            value={ligne.quantite_commandee}
                            onChange={(e) => handleLigneChange(index, 'quantite_commandee', parseInt(e.target.value) || 1)}
                            required
                            className="w-full text-sm bg-white border border-slate-300 rounded p-1.5 text-center focus:outline-none focus:border-emerald-700"
                          />
                        </td>

                        {/* سعر الوحدة */}
                        <td className="p-2">
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={ligne.prix_unitaire}
                            onChange={(e) => handleLigneChange(index, 'prix_unitaire', parseFloat(e.target.value) || 0)}
                            required
                            className="w-full text-sm bg-white border border-slate-300 rounded p-1.5 text-center focus:outline-none focus:border-emerald-700"
                          />
                        </td>

                        {/* حذف السطر */}
                        <td className="p-2 text-right">
                          <button
                            type="button"
                            onClick={() => supprimerLigne(index)}
                            disabled={lignes.length === 1}
                            className="text-red-600 hover:text-red-800 disabled:opacity-30 text-sm font-bold p-1"
                            title="Supprimer la ligne"
                          >
                            ❌
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* القسم الثالث: المجموع والتوثيق */}
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center pt-4 border-t border-slate-200">
              <div className="text-slate-700 font-medium text-sm mb-4 md:mb-0">
                Total Estimé : <span className="text-xl font-bold text-emerald-950 font-mono">{calculerTotal()} DH</span>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm px-5 py-2.5 rounded transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm px-6 py-2.5 rounded shadow transition-colors border border-emerald-950"
                >
                  Enregistrer & Envoyer 📨
                </button>
              </div>
            </div>

          </form>
        </div>
      </div>

    </div>
  );
}