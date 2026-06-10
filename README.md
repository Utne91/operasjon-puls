# Operasjon Puls

Et digitalt escape room om seksualitet, identitet, kropp og følelser. Spillet er laget for GitHub Pages, varer omtrent 30 minutter og fungerer på PC, nettbrett og mobil.

## Slik publiserer du på GitHub Pages

1. Opprett et nytt offentlig repository på GitHub, for eksempel `operasjon-puls`.
2. Last opp `index.html`, `style.css` og `app.js` fra denne mappen.
3. Åpne **Settings → Pages**.
4. Velg **Deploy from a branch**, deretter `main` og `/ (root)`.
5. GitHub viser nettadressen når siden er publisert.

## Gjennomføring

- Elevene jobber individuelt.
- Be elevene bruke fornavn + to valgfrie tall, for eksempel `Nora27`.
- Hver nettleserøkt får tilfeldige, personlige romkoder og en unik sluttkode.
- Rekkefølgen på spørsmål og svaralternativer varierer mellom elevøktene.
- Koder fra en annen elev åpner derfor ikke sluttkammeret.
- Fremdrift lagres automatisk i nettleseren.
- Eleven får diplom med tid, feilforsøk og kontroll-ID.
- Anbefalt tidsramme: 30 minutter.

## Rommene

1. Ungdomshjerne: situasjonsquiz
2. Identitet: sortering
3. Kropp: koble sammen begreper og oppgaver
4. Samtykke: velg alle utsagn som stemmer
5. Grenser og nakenbilder: handlinger i riktig rekkefølge
6. Hygiene og SOI: fagordlåser med ord-bank
7. Akuttmottaket: situasjonsvalg
8. Prevensjon: sorter kunnskap og myter
9. Snake, 100 poeng og tre faglige kontrollporter
10. Sluttkammer og diplom

## Lærerens kontroll

Diplomet viser en kontroll-ID og samlet antall feilforsøk. Be eleven vise diplomet på skjermen før siden lukkes. Kontroll-ID-en er forskjellig for hver spilløkt.

For å starte på nytt brukes lenken **Start helt på nytt** nederst i romkartet. Dette sletter elevens lokale fremdrift og lager nye koder.

## Om juks

Løsningen hindrer vanlig kode-deling mellom elever: hver spilløkt får ni egne romkoder, egne markerte nøkkeltegn og egen sluttkode. Elevene må også åpne rommene i riktig rekkefølge.

En statisk GitHub Pages-side kan likevel ikke gjøre juks teknisk umulig for en elev som kan lese eller endre JavaScript i utviklerverktøy. Absolutt kontroll krever innlogging og en server som validerer svar og fremdrift. For vanlig klasseromsbruk anbefales derfor:

- Be elevene spille individuelt og vise slutt-diplomet.
- Ha skjermene synlige i rommet.
- Ikke la elevene bruke mobil samtidig.
- Bruk 30-minuttersrammen som konkurranseelement.
- Publiser eventuelt en ny kopi av spillet med endret filnavn eller repository før neste klasse.

## Tilpasning

Spørsmål, svar og romtitler ligger øverst i `app.js` i listen `rooms`. Snake-kravet står som `score >= 100` lenger ned i samme fil.
