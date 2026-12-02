# KidsCity — continuitate și recuperare

Stadiu: procedură propusă, backup și restaurare încă netestate.

## Backup
- Export zilnic propus, prin Supabase CLI `db dump`: roluri, schemă și date, conform documentației oficiale.
- Păstrare criptată în spațiu privat independent de proiect; niciodată în repository public sau în loguri CI.
- Retenție propusă: 7 copii zilnice și 4 săptămânale, supusă evaluării GDPR.
- Cheile și parolele se gestionează separat, nu în cod sau în documentație.
- Obiectele Storage și configurările Auth, SMTP, OAuth, DNS și Vercel necesită proceduri separate.
- Verificare integritate și restaurare într-un mediu izolat înainte de declararea backupului operațional.

## Incident
1. Identifică serviciul afectat și oprește importurile dacă există risc de corupere a datelor.
2. Verifică istoricul deploymenturilor și execuțiilor automatizate.
3. Pentru erori de cod, evaluează revenirea la ultimul deployment valid.
4. Pentru pierdere de date, selectează copia validată și restaurează întâi într-un mediu izolat; nu suprascrie producția fără aprobare.
5. Verifică numărul de înregistrări, RLS, autentificarea, catalogul și calendarul.
6. Documentează incidentul, durata și măsurile preventive; evaluează obligațiile legale de notificare.

## Obiective propuse, nu SLA
- RPO: 24 ore după activarea și verificarea backupului zilnic.
- RTO: de stabilit după testul de restaurare.

Referință: https://supabase.com/docs/guides/platform/backups
