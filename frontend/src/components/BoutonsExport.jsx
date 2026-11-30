import api from '../api';

async function telecharger(url, nom) {
  try {
    const res = await api.get(url, { responseType: 'blob' });
    const lien = document.createElement('a');
    lien.href = URL.createObjectURL(res.data);
    lien.download = nom;
    document.body.appendChild(lien);
    lien.click();
    lien.remove();
    URL.revokeObjectURL(lien.href);
  } catch (e) {
    alert("Échec du téléchargement. Vérifiez que vous êtes connecté en administrateur.");
  }
}

export default function BoutonsExport() {
  return (
    <div className="flex gap-3">
      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => telecharger('/admin/export/excel', 'profils.xlsx')}
      >
        Exporter en Excel
      </button>
      <button
        className="bg-red-600 text-white px-4 py-2 rounded"
        onClick={() => telecharger('/admin/export/pdf', 'profils.pdf')}
      >
        Exporter en PDF
      </button>
    </div>
  );
}