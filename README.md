# UorS · U-Bahn or S-Bahn

Lični PWA planer javnog prevoza Frankfurt / Bad Homburg (P+R Nieder-Eschbach + U2).

- Vremena polazaka su **procena po taktu**, ne pravi RMV red vožnje. Dugme „Proveri uživo“ otvara Google Maps sa pravim polascima.
- Adrese, RMV ključ i vremena čuvaju se samo u pregledaču (localStorage), nisu u kodu.
- Radi offline (service worker), može se dodati na početni ekran iPhone-a (Share → Add to Home Screen).
- Mapa rute je SVG nacrtan iz GeoJSON koordinata (u razmeri, radi offline). „📍 Gde sam?“ prikazuje poziciju na ruti; lokacija se obrađuje samo na telefonu i nigde se ne šalje.
- RMV uživo: ključ (accessId) se upisuje u Podešavanja na telefonu i čuva samo u localStorage; nikad nije u kodu. Aplikacija zove `trip` na www.rmv.de/hapi direktno (nije `/latest`), a ako to ne uspe, opcioni proxy iz podešavanja, pa procenu po taktu.
