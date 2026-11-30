import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList,
  PieChart, Pie, Legend, ResponsiveContainer,
} from 'recharts';
import api from '../../api';
import Bouton from '../../components/Bouton';
import { statsMock } from './statsMock';

// true = fausses données ; false = vraie API Laravel
const USE_MOCK = false;

// Charte graphique du groupe
const C = {
  vert: '#0F6B4F',
  vertFonce: '#0A4F3A',
  vertClair: '#E3F1EC',
  jaune: '#E8B004',
  rouge: '#C0392B',
  texte: '#1C2321',
  gris: '#5F6B66',
  contour: '#E4DED1',
};
const VERT_PALE = '#7FB8A4';
const VERT_MOYEN = '#3E8E73';
const NIVEAUX_ORDRE = ['CAP', 'BEPC', 'BAC', 'Licence', 'Master', 'Doctorat'];
const COULEURS_NIVEAU = [C.vert, C.jaune, C.vertFonce, C.gris, VERT_PALE, VERT_MOYEN];
const STATUTS = {
  valide: { nom: 'Validés', fill: C.vert },
  en_attente: { nom: 'En attente', fill: C.jaune },
  rejete: { nom: 'Rejetés', fill: C.rouge },
};

const RADIAN = Math.PI / 180;

// Affiche le nombre à l'intérieur de chaque part du camembert
const etiquette = (data) => ({ cx, cy, midAngle, innerRadius, outerRadius, value, index }) => {
  if (!value) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.6;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  const fondClair = [C.jaune, VERT_PALE].includes(data[index]?.fill);
  return (
    <text
      x={x} y={y}
      fill={fondClair ? C.texte : '#fff'}
      textAnchor="middle" dominantBaseline="central"
      fontSize={15} fontWeight={700}
    >
      {value}
    </text>
  );
};

// Légende lisible : texte toujours foncé
const legende = (valeur) => <span style={{ color: C.texte }}>{valeur}</span>;

function Bloc({ titre, className = '', children }) {
  return (
    <div
      className={`rounded-xl border border-[#E4DED1] bg-white p-5 text-left [&_*:focus]:outline-none ${className}`}
    >
      <h2 className="mb-3 font-[Sora] text-base font-semibold text-[#0F6B4F]">{titre}</h2>
      {children}
    </div>
  );
}

function Carte({ titre, valeur, sous, principale, accent }) {
  if (principale) {
    return (
      <div className="rounded-xl bg-[#0F6B4F] p-5 text-left text-white">
        <p className="text-sm font-medium opacity-90">{titre}</p>
        <p className="mt-1 font-[Sora] text-4xl font-bold">{valeur}</p>
        <p className="mt-1 text-xs opacity-80">{sous}</p>
      </div>
    );
  }
  return (
    <div
      className="rounded-xl border border-[#E4DED1] border-l-4 bg-white p-5 text-left"
      style={{ borderLeftColor: accent }}
    >
      <p className="text-sm font-medium text-[#5F6B66]">{titre}</p>
      <p className="mt-1 font-[Sora] text-4xl font-bold text-[#1C2321]">{valeur}</p>
      <p className="mt-1 text-xs text-[#5F6B66]">{sous}</p>
    </div>
  );
}

export default function TableauDeBord() {
  const [stats, setStats] = useState(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function charger() {
      try {
        if (USE_MOCK) {
          await new Promise((r) => setTimeout(r, 400));
          setStats(statsMock);
        } else {
          const res = await api.get('/admin/stats');
          setStats(res.data);
        }
      } catch {
        setErreur('Impossible de charger les statistiques.');
      }
    }
    charger();
  }, []);

  async function telecharger(type) {
  try {
    const res = await api.get(`/admin/export/${type}`, { responseType: 'blob' });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = type === 'excel' ? 'profils.xlsx' : 'profils.pdf';
    a.click();
    URL.revokeObjectURL(url);
  } catch (e) {
    alert("L'export a échoué. Regarde la console (F12).");
  }
}

  if (erreur) {
    return (
      <section className="mx-auto max-w-6xl p-4 text-left">
        <p className="rounded-lg bg-red-50 p-3 text-[#C0392B]">{erreur}</p>
      </section>
    );
  }
  if (!stats) {
    return <section className="mx-auto max-w-6xl p-4 text-left text-[#5F6B66]">Chargement…</section>;
  }

  const total = stats.total_inscrits;
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

  const statutData = Object.entries(stats.par_statut).map(([cle, value]) => ({
    name: STATUTS[cle]?.nom || cle,
    value,
    fill: STATUTS[cle]?.fill || C.gris,
  }));

  // Niveaux d'étude triés du plus bas au plus haut
  const rang = (n) => {
    const i = NIVEAUX_ORDRE.indexOf(n.niveau_etude);
    return i === -1 ? 99 : i;
  };
  const niveauData = [...stats.par_niveau_etude]
    .sort((a, b) => rang(a) - rang(b))
    .map((n, i) => ({ ...n, fill: COULEURS_NIVEAU[i % COULEURS_NIVEAU.length] }));

  return (
    <section className="mx-auto max-w-6xl space-y-5 p-4 text-left font-['Source_Sans_3'] text-[#1C2321]">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-[Sora] text-2xl font-bold text-[#0F6B4F]">Tableau de bord</h1>
          <p className="text-sm text-[#5F6B66]">Vue d'ensemble des profils de la commune</p>
        </div>
       <div className="flex gap-3">
  <Bouton onClick={() => telecharger('excel')}>Exporter en Excel</Bouton>
  <Bouton variante="contour" onClick={() => telecharger('pdf')}>Exporter en PDF</Bouton>
</div>
       
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Carte principale titre="Inscrits" valeur={total} sous="Total des profils" />
        <Carte titre="Validés" valeur={stats.par_statut.valide}
          sous={`${pct(stats.par_statut.valide)} % des inscrits`} accent={C.vert} />
        <Carte titre="En attente" valeur={stats.par_statut.en_attente}
          sous={`${pct(stats.par_statut.en_attente)} % des inscrits`} accent={C.jaune} />
        <Carte titre="Rejetés" valeur={stats.par_statut.rejete}
          sous={`${pct(stats.par_statut.rejete)} % des inscrits`} accent={C.rouge} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Bloc titre="Profils par secteur" className="md:col-span-2">
          {stats.par_secteur.length === 0 ? (
            <p className="text-[#5F6B66]">Aucune donnée.</p>
          ) : (
            <ResponsiveContainer width="100%" height={Math.max(280, stats.par_secteur.length * 44)}>
              <BarChart data={stats.par_secteur} layout="vertical"
                margin={{ left: 10, right: 30 }} accessibilityLayer={false}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.contour} horizontal={false} />
                <XAxis type="number" allowDecimals={false} tick={{ fill: C.gris, fontSize: 12 }} />
                <YAxis type="category" dataKey="secteur" width={150}
                  tick={{ fill: C.texte, fontSize: 12 }} />
                <Bar dataKey="total" name="Profils" fill={C.vert} radius={[0, 6, 6, 0]}>
                  <LabelList dataKey="total" position="right" fill={C.texte} fontSize={12} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </Bloc>

        <Bloc titre="Par niveau d'étude">
          {niveauData.length === 0 ? (
            <p className="text-[#5F6B66]">Aucune donnée.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart accessibilityLayer={false}>
                <Pie data={niveauData} dataKey="total" nameKey="niveau_etude"
                  outerRadius={100} labelLine={false} label={etiquette(niveauData)} />
                <Legend formatter={legende} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Bloc>

        <Bloc titre="Par statut">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart accessibilityLayer={false}>
              <Pie data={statutData} dataKey="value" nameKey="name"
                outerRadius={100} labelLine={false} label={etiquette(statutData)} />
              <Legend formatter={legende} />
            </PieChart>
          </ResponsiveContainer>
        </Bloc>
      </div>
    </section>
  );
}