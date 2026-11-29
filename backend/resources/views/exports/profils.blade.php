<html><head><meta charset="utf-8">
<style>
 body{font-family:DejaVu Sans,sans-serif;font-size:11px}
 table{width:100%;border-collapse:collapse}
 th,td{border:1px solid #999;padding:4px;text-align:left}
 th{background:#eee}
</style></head>
<body>
<h2>Annuaire des profils validés</h2>
<p>Date : {{ $date }}</p>
<table>
<tr><th>Nom</th><th>E-mail</th><th>Catégorie</th><th>Secteur</th><th>Métier</th><th>Localisation</th><th>Téléphone</th></tr>
@foreach($profils as $p)
<tr><td>{{ $p->name }}</td><td>{{ $p->email }}</td><td>{{ $p->categorie }}</td><td>{{ $p->secteur }}</td><td>{{ $p->metier }}</td><td>{{ $p->localisation }}</td><td>{{ $p->telephone }}</td></tr>
@endforeach
</table>
</body></html>