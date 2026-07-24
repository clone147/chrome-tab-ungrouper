# Chrome Tab Ungrouper

Minimalne rozszerzenie Chrome (Manifest V3), które **natychmiast rozgrupowuje każdą grupę kart** — w praktyce wyłącza grupowanie kart, którego nie da się wyłączyć w ustawieniach przeglądarki.

Powstało, bo Claude Code / Claude in Chrome wrzuca otwierane karty do grup. Działa jednak uniwersalnie: rozgrupowuje grupy tworzone przez dowolne rozszerzenie i przez samego Chrome'a (np. „Organizuj karty”).

## Jak to działa

Service worker nasłuchuje na trzy zdarzenia i po każdym z nich wywołuje `chrome.tabs.ungroup()`:

- `tabGroups.onCreated` — nowa grupa
- `tabGroups.onUpdated` — zmiana istniejącej grupy
- `tabs.onUpdated` (`changeInfo.groupId`) — karta dołożona do grupy

Dodatkowo przy starcie przeglądarki i po instalacji robi jednorazowy sweep wszystkich istniejących grup.

Bez UI, bez opcji, bez sieci — ~30 linii kodu.

## Instalacja

1. Sklonuj repo:
   ```bash
   git clone https://github.com/clone147/chrome-tab-ungrouper.git
   ```
2. Wejdź w `chrome://extensions`.
3. Włącz **Tryb dewelopera** (prawy górny róg).
4. Kliknij **Załaduj rozpakowane** i wskaż katalog repo.

Gotowe — od tej chwili grupy kart znikają same.

## Uprawnienia

| Uprawnienie | Po co |
|---|---|
| `tabs` | odczyt kart w grupie i wywołanie `ungroup` |
| `tabGroups` | nasłuch na tworzenie/zmianę grup |

Rozszerzenie nie czyta treści stron, nie ma `host_permissions` i nie wysyła nigdzie żadnych danych.

## Kompatybilność

Chrome 89+ (API `chrome.tabGroups`). Działa też w Edge i innych przeglądarkach na Chromium.

## Licencja

MIT — patrz [LICENSE](LICENSE).

---

Zrobione przez [SZRON](https://szron.tech) — wdrożenia AI dla zespołów technicznych.
