# Granskning, steg 8

Körd mot den publicerade sidan,
https://medieinstitutet.github.io/bcu26d-inl-2-konferens-tobias-ander/
den 19 november 2026.

## W3C HTML-validator

Nu HTML Checker, rådata i `w3c-validator.json`.

**0 fel.** 27 meddelanden av typen info, alla identiska: avslutande snedstreck
på void-element, till exempel `<meta ... />`. Prettier skriver dem så.
Prettier är dessutom ett krav i uppgiften. Info är varken fel eller varning.

## Bredder

Mätt med `document.scrollWidth` mot `clientWidth`, samt alla element vars
högerkant hamnar utanför dokumentet.

| Bredd   | Horisontell scroll | Element utanför |
| ------- | ------------------ | --------------- |
| 320 px  | nej                | inga            |
| 768 px  | nej                | inga            |
| 1024 px | nej                | inga            |
| 1440 px | nej                | inga            |

## Zoom

Emulerad genom att minska visningsytan, vilket är vad webbläsarzoom gör med
antalet CSS-pixlar.

| Motsvarar        | Visningsyta | Horisontell scroll | Element utanför |
| ---------------- | ----------- | ------------------ | --------------- |
| 200 % på 1440 px | 720 px      | nej                | inga            |
| 300 % på 1440 px | 480 px      | nej                | inga            |

## Tangentbord

16 fokuserbara element, i dokumentets ordning:

1. Skip-link
   2–5. Menyns fyra länkar
2. Knappen Byt tema
3. Köp biljett i hero
   8–12. De fem talarnas länkar
   13–15. De tre köplänkarna
4. Västtrafik

Inga `tabindex` förekommer, så ordningen följer dokumentet.

**Fokusmarkering:** mätt på skip-linken efter ett riktigt Tab-tryck.
`outline: 2px solid` i accentfärgen, `outline-offset: 2px`.

**Hover-effekten med tangentbord:** efter åtta Tab-tryck ligger fokus på
första talarlänken. Mätt på det kortet 600 ms senare:

|                                | Värde         |
| ------------------------------ | ------------- |
| Kortet matchar `:focus-within` | ja            |
| `filter` på porträttet         | `none`        |
| Scanline-lagrets `opacity`     | `0`           |
| Animation                      | `talar` igång |

## Kontrast

Uträknad med WCAG-formeln. Samtliga textpar klarar AA, 4,5:1. Tabellen finns
i projektets README.

## Kvar att köra

- [ ] Lighthouse mobil
- [ ] Lighthouse desktop
- [ ] Firefox Accessibility Tools, "All Issues"
- [ ] Skärmdumpar
