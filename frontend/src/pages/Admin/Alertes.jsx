import React, { useState, useEffect } from 'react';
import api from '../../lib/apis/axios'; // wla fetch 3adi

const SuiviAlertes = () => {
  const [alertes, setAlertes] = useState([]);
  const [magasins, setMagasins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Njibo les données mn Laravel
    api.get('/api/admin/suivi-alertes')
      .then(response => {
        setAlertes(response.data.alertes);
        setMagasins(response.data.magasins);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erreur f jibane dyal data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Chargement...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Suivi des Stocks et Alertes</h1>

      {/* Section 1: Les Alertes */}
      <div className="mb-8 border-l-4 border-red-500 bg-red-50 p-4 rounded-r-lg">
        <div className="flex items-center mb-4">
          <h2 className="text-xl font-bold text-red-700">
            ⚠️ Alertes de Stock ({alertes.length})
          </h2>
        </div>
        
        {alertes.length === 0 ? (
          <p className="text-green-600">Tout va bien ! Aucun article n'est en rupture.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alertes.map(alerte => (
              <div key={alerte.id} className="bg-white p-4 shadow rounded flex justify-between items-center border border-red-200">
                <div>
                  <p className="font-bold">{alerte.article.designation}</p>
                  <p className="text-sm text-gray-600">Magasin: {alerte.magasin.nom_magasin}</p>
                </div>
                <div className="text-right">
                  <p className="text-red-600 font-bold text-lg">
                    {alerte.quantite_disponible} <span className="text-sm font-normal">{alerte.article.unite_mesure}</span>
                  </p>
                  <p className="text-xs text-gray-500">Seuil: {alerte.article.seuil_alerte}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 2: Situation par Magasin */}
      <h2 className="text-xl font-bold mb-4">Situation des Magasins</h2>
      <div className="space-y-6">
        {magasins.map(magasin => (
          <div key={magasin.id} className="bg-white shadow rounded-lg overflow-hidden border">
            <div className="bg-gray-100 p-4 border-b">
              <h3 className="font-bold text-lg">{magasin.nom_magasin}</h3>
              <p className="text-sm text-gray-600">{magasin.localisation || 'Localisation non définie'}</p>
            </div>
            
            <div className="p-4">
              {magasin.stocks.length === 0 ? (
                <p className="text-gray-500 italic">Ce magasin est vide pour le moment.</p>
              ) : (
                <table className="min-w-full text-left">
                  <thead>
                    <tr className="border-b">
                      <th className="pb-2">Code Barre</th>
                      <th className="pb-2">Article</th>
                      <th className="pb-2">Qté Dispo</th>
                      <th className="pb-2">Emplacement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {magasin.stocks.map(stock => (
                      <tr key={stock.id} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="py-2 text-sm text-gray-500">{stock.article.code_barre}</td>
                        <td className="py-2 font-medium">{stock.article.designation}</td>
                        <td className="py-2">
                          {/* Badge kiweli hmer ila kan 9rib ysali */}
                          <span className={`px-2 py-1 rounded text-sm ${stock.quantite_disponible <= stock.article.seuil_alerte ? 'bg-red-100 text-red-800 font-bold' : 'bg-green-100 text-green-800'}`}>
                            {stock.quantite_disponible} {stock.article.unite_mesure}
                          </span>
                        </td>
                        <td className="py-2 text-sm text-gray-500">{stock.emplacement_code || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuiviAlertes;