# CzymPryskać.pl — Projekt strony

## Struktura plików

```
czympryskac/
├── index.html          ← Strona główna
├── wyniki.html         ← Wyniki wyszukiwania + porównywarka cen
├── etykiety.html       ← Porównanie etykiet SOR (styl Apple)
├── rejestr.html        ← Pełny rejestr MRiRW (do dodania)
├── css/
│   └── main.css        ← Cały design system
└── js/
    └── main.js         ← Logika: wyszukiwanie, porównywarka, nawigacja
```

## Jak uruchomić lokalnie (testowanie)

### Opcja A — VS Code (najprościej)
1. Zainstaluj rozszerzenie **Live Server** w VS Code
2. Otwórz folder `czympryskac/` w VS Code
3. Kliknij prawym na `index.html` → **Open with Live Server**
4. Strona otworzy się na `http://localhost:5500`

### Opcja B — Python (bez instalacji)
```bash
cd czympryskac
python3 -m http.server 8080
```
Otwórz: http://localhost:8080

### Opcja C — Node.js
```bash
npx serve czympryskac
```

## Jak wgrać na serwer (produkcja)

### Vercel (darmowy hosting, zalecany na start)
1. Załóż konto na vercel.com
2. Zainstaluj: `npm i -g vercel`
3. W folderze projektu: `vercel`
4. Gotowe — strona dostępna pod `*.vercel.app`
5. Podepnij domenę czympryskac.pl w ustawieniach Vercel

### Alternatywnie — tradycyjny hosting (FTP)
1. Wgraj cały folder `czympryskac/` przez FTP (FileZilla)
2. Pliki muszą być w katalogu `public_html/` lub `www/`

## Nawigacja między stronami

- `index.html` → strona główna
- `wyniki.html?q=Amistar` → wyniki dla "Amistar"
- `wyniki.html?q=glifosat` → wyniki dla "glifosat"
- `etykiety.html` → porównanie etykiet (mockup)
- `etykiety.html?a=R-44/2004&b=R-168/2015` → porównanie konkretnych (do rozbudowy)

## Co jest mockupem (dane demo), co wymaga backendu

### GOTOWE (statyczny HTML/CSS/JS):
- Wygląd i nawigacja wszystkich stron
- Wyszukiwarka z przekierowaniem
- Filtry boczne (wizualne)
- Karty produktów z rozwijaniem cen sklepów
- Porównanie etykiet w tabeli Apple-style
- Responsive design (mobile)

### DO PODŁĄCZENIA (wymaga backendu):
- Prawdziwe dane produktów z bazy MRiRW (xlsx → baza danych)
- Ceny ze sklepów (scraper / API)
- Rejestracja/logowanie użytkowników
- Panel dla sklepów (statystyki kliknięć)
- Historia cen (ukryta — premium)
- Faktyczne przekierowania do sklepów z logowaniem kliknięć

## Stos techniczny (zalecany na kolejny krok)

```
Frontend:  HTML/CSS/JS (gotowe) lub React
Backend:   Node.js (Express) lub Python (FastAPI)
Baza:      Supabase (PostgreSQL, darmowy plan)
Hosting:   Vercel (frontend) + Railway/Render (backend)
Ceny:      Scraper Python (Playwright/BeautifulSoup)
Etykiety:  Claude API (PDF → JSON)
```

## Koszty uruchomienia MVP

| Pozycja | Koszt |
|---------|-------|
| Domena czympryskac.pl | masz |
| Hosting Vercel | 0 zł/mies |
| Baza Supabase | 0 zł/mies (do 500MB) |
| Claude API (czytanie etykiet) | ~200–500 zł jednorazowo |
| Serwer scrapera (Hetzner VPS) | ~20 zł/mies |
| **RAZEM start** | **~20 zł/mies** |
