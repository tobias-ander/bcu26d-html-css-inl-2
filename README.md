# Ctrl Alt Retro 2027

En fiktiv konferenssida byggd för inlämningsuppgift 2 i kursen BCU26D, HTML & CSS
på Medieinstitutet.
Konferensen heter Ctrl Alt Retro och handlar om CRT-skärmar
och datorer från 1990 till 2010. Sidan är en one-pager.

**Live-sida:** https://medieinstitutet.github.io/bcu26d-inl-2-konferens-tobias-ander/

## Innehåll

- Program med fem punkter. Varje punkt har tid, titel, talare och beskrivning.
- Talargalleri med fem talare. Porträtten ligger i grön fosforton bakom brus och
  scanlines. När kortet aktiveras med focus klarnar korten med bilderna.
- Tre olika biljettnivåer med tillhörande information.
- Praktisk information för resan till eventet med adress, kollektivtrafik och statisk karta.
- Ljust och mörkt tema som följer operativsystemet men osckå en knapp för att växla mellan mörkt eller ljust tema.

## Teknik

| Verktyg    | Version | Roll                                   |
| ---------- | ------- | -------------------------------------- |
| Dart Sass  | 1.108.2 | kompilerar `scss/` till `css/main.css` |
| Prettier   | 3.10.1  | formatering                            |
| Node       | 26      | lokalt och i GitHub Actions            |
| JavaScript | -       | enbart temaknappen, inget ramverk      |

`css/` har jag gitignorerat. Jag kör `npm install` och sedan `npm run build` för att bygga
CSS:en lokalt och se hur sidan förändras under arbetet. GitHub Actions gör samma sak vid varje push till `main`.

## Namnkonvention

CSS:en följer **BEM** i kebab-case. Exempel på namngivning för saker som hänger ihop: `.speaker`
är ett block och `.speaker__portrait` ett av dess tillhörande element.

## Palett

Sidan har två olika teman (ljust och mörkt) via `prefers-color-scheme`.

**Mörkt tema**

| Roll         | Värde     |
| ------------ | --------- |
| Bakgrund     | `#000000` |
| Kortyta      | `#111111` |
| Text         | `#ffffff` |
| Dämpad text  | `#b3b3b3` |
| Accent       | `#0efd7a` |
| Accent hover | `#ffffff` |
| Ram          | `#5a5a5a` |

**Ljust tema**

| Roll         | Värde     |
| ------------ | --------- |
| Bakgrund     | `#d4d0c8` |
| Panel        | `#e8e6e0` |
| Text         | `#1a1a1a` |
| Dämpad text  | `#4a4a4a` |
| Accent       | `#00562a` |
| Accent hover | `#000000` |
| Ram          | `#808080` |

## Granskningar

Sidan är granskad med tre verktyg. Full transparens: Best Practices stannade på 96.

| Verktyg                     | Resultat                                                       |
| --------------------------- | -------------------------------------------------------------- |
| W3C HTML Validator          | No errors or warnings to show                                  |
| Chrome Lighthouse, Mobile   | Performance 99, Accessibility 100, Best Practices 96, SEO 100  |
| Chrome Lighthouse, Desktop  | Performance 100, Accessibility 100, Best Practices 96, SEO 100 |
| Firefox Accessibility Tools | Inga problem                                                   |

Skärmdumparna ligger i mappen `audits/`.

| Skärmdump                                                                 | Innehåll                             |
| ------------------------------------------------------------------------- | ------------------------------------ |
| [w3c-html-validator.png](audits/w3c-html-validator.png)                   | Validatorns sammanfattning           |
| [lighthouse-mobile-settings.png](audits/lighthouse-mobile-settings.png)   | Inställningar, Mobile                |
| [lighthouse-mobile.png](audits/lighthouse-mobile.png)                     | Resultat, Mobile                     |
| [lighthouse-desktop-settings.png](audits/lighthouse-desktop-settings.png) | Inställningar, Desktop               |
| [lighthouse-desktop.png](audits/lighthouse-desktop.png)                   | Resultat, Desktop                    |
| [firefox-accessibility.png](audits/firefox-accessibility.png)             | Resultatet från fliken Accessibility |

![Lighthouse mobilläge](audits/lighthouse-mobile.png)

## AI-logg och process

### Verktyg

- **Claude** via Claude Code i skrivbordsappen för kod och rådgivning.
- **Google Flow** för att generera talarporträtten och kartan.
- **ImageMagick** och **Claude** för att beskära bilderna och bygga spritefilerna från **Google Flow**.
- **Neovim** med **LazyVim**-plugin på **Arch Linux** i terminalen **Ghostty**.

### Tillvägagångssätt

Jag började med att skapa en projektplan över allt som behövdes och ett par basregler för
Claude och kod- och git-konventioner som jag sedan förklarade för Claude.
Jag gav sedan Claude mina idéer och vi började bygga en skiss av sidan utifrån detta.
Vi skapade tillsammans en planering för tillvägagångssätt utifrån mina regler och idé om sidan.
Claude gav förslag på kod, bit för bit, och jag skrev all kod för hand. Jag bad Claude att alltid
förklara vad koden gjorde för mig så att jag själv kunde förstå vad varje steg gjorde.

Claude fick aldrig köra git och fick inte skriva ny kod i filerna. Senare i
projektet fick Claude i uppdrag att analysera koden efter avvikelser, död kod,
felaktiga kommentarer och stavfel, och att rätta det den hittade direkt i
filerna efter min analys och godkännande. Claude gjorde också all bildbehandling (se Verktyg).

Uppgiftens förslag om en budget på cirka tio promptar höll inte. Det blev
betydligt fler på grund av detaljer i bildbehandlingen och för att jag gick igenom all kod stegvis, bit för bit.

### Vad jag lärde mig

Jag lärde mig jättemycket nytt från både denna uppgiften med även resterande uppgifter från kursen, några av sakerna är:
Jag hade tidigare inte arbetat så mycket med Sass och detta var ett ganska stort och nytt moment för mig, men väldigt intressant och roligt.
Jag lärde mig hur filerna för CSS-koden binds samman och inkluderas som om de vore bibliotek till projektets kod.
Jag fick också ett bredare perspektiv av hur jag kan använda semantisk kod och vilka element som bör användas var.
Jag fick testa på och lära mig mer om custom properties och mixins vilket jag aldrig arbetat med tidigare.

### Kunskapsluckor

Jag fick läsa på lite extra om komprimerade if-satser i JavaScript då detta var lite nytt för mig.
Jag hade inte sett mycket av varken mixins eller custom properties tidigare.
Jag hade inte arbetat med sprite-animationer tidigare och en del CSS-egenskaper
hade jag inte sett förut.

### Kritisk självreflektion och framtida förbättringar

Claude hade fel flera gånger och jag var tvungen att kontrollera allt noga steg för steg innan
jag godkände ett moment eller kod och gick vidare.
Hade jag haft lite bättre program och kunskaper för bildredigering hade jag gjort detta själv istället för att överlåta det arbetet till Claude.
Jag kunde ta hjälp av w3schools.com för att läsa om saker jag inte förstod eller kontrollera det Claude hade gett förslag på.

Slutsatsen är att Claude är snabb på att producera kod men inte hundra procent pålitlig trots hårda regler vid start av projektet.
