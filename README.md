# Global Bartender Pro

Gra mobilna na zaliczenie „Programowania gier na urządzenia mobilne”. Autor: Maksymilian Piechel.

Stoisz za barem i robisz drinki na zamówienie. Jedna zmiana to trzy drinki, każdy inny. Nalewasz składniki przytrzymując przycisk, mieszasz potrząsając telefonem i podajesz, zanim klient się zniecierpliwi. Przepisy są w księdze barmana, ale za zajrzenie do niej tracisz premię, więc opłaca się je zapamiętać.

Są cztery bary: Londyn, Hawaje, Tokio i Kraków, każdy z sześcioma drinkami. Kolejny odblokowuje się po dobrej zmianie w poprzednim. Najlepsze wyniki trafiają do rankingu w Firebase. Cała oprawa graficzna (postacie, scena, interfejs i animacje, w SVG i CSS, bez silnika graficznego) została wygenerowana z pomocą AI.

## Uruchomienie

Projekt nie ma zależności, ale trzeba go odpalić przez serwer, a nie przez dwuklik na `index.html`. Najprościej przez Live Server w VS Code.

Akcelerometr działa tylko przez HTTPS, więc na telefonie najlepiej testować wersję wrzuconą na Firebase Hosting:

```
firebase deploy --only hosting
```

Dopisanie `?unlock=all` do adresu odblokowuje wszystkie bary.

## Pliki

- `app.js` – logika gry
- `levels.js`, `dialogs.js` – bary, przepisy i teksty klientów
- `scoring.js` – punktacja
- `characters.js`, `scenes.js`, `art.js` – postacie, tła barów, butelki i drinki
- `fx.js`, `audio.js` – efekty i dźwięki
- `cloud.js` – ranking w Firestore
- `firestore.rules` – reguły bazy
- `sw.js`, `manifest.webmanifest` – PWA
- `fonts/` – Baloo 2 i Nunito (licencja OFL)
