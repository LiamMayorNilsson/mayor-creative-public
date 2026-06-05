# Få kontaktformuläret att mejla dig

## Nuläget
- Kontaktformuläret fungerar och sparar varje meddelande i databasen.
- Din email-domän `notify.mayorcreative.com` är **verifierad och klar**.
- Det som saknas: själva mejl-mallen och sändningssystemet. Därför kommer inga mejl fram ännu, även om allt sparas.

## Vad jag gör
1. **Aktiverar mejl-sändning** – sätter upp det interna systemet som skickar app-mejl via din verifierade domän.
2. **Skapar en mejlmall** ("Nytt kontaktmeddelande") som visar namn, e-post, telefon och meddelande snyggt och i linje med Mayor Creatives stil.
3. **Skickar till båda adresserna** – varje inskickat formulär mejlas till:
   - `liam@mayorcreative.com`
   - `liam.nilsson06@icloud.com`
4. **Kopplar ihop** kontaktrutten så den lägger mejlet i sändningskön korrekt (istället för dagens metod som inte når fram).

## Resultat
När någon fyller i formuläret:
- Meddelandet sparas (säkerhetskopia).
- Du får ett mejl till **båda** dina adresser med personens uppgifter.
- Avsändaren får fortfarande tack-rutan på sidan.

## Teknisk detalj
- Använder Lovables inbyggda mejlinfrastruktur (`setup_email_infra` + transactional scaffold).
- Ny mall `contact-notification` i `src/lib/email-templates/` + registrering i registry.
- Den publika `/api/public/contact`-rutten köar mejlet via det interna sändsystemet till båda mottagarna.

## Att tänka på
Du behöver **publicera** appen efteråt för att sändningen ska aktiveras helt i produktion.
