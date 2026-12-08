# locaties.ai live zetten met een echte achterkant

Zonder instellingen draait de site als demo: alles blijft in de browser van de bezoeker.
Met twee gratis accounts wordt hij echt:

- **Supabase** bewaart locaties, aanvragen en reviews en regelt het inloggen (met een link per e-mail, zonder wachtwoord).
- **Web3Forms** stuurt elke nieuwe aanvraag en elke nieuwe aangemelde locatie naar jouw mailbox.

## Stap 1 · Supabase (ongeveer 10 minuten)

1. Ga naar [supabase.com](https://supabase.com) en klik op **Start your project**. Log in met GitHub.
2. Klik op **New project**. Kies als naam `locaties-ai` en als regio **Frankfurt** (EU). Bedenk een databasewachtwoord en bewaar het ergens veilig.
3. Wacht een paar minuten tot het project klaar is.
4. Open links **SQL Editor** en klik op **New query**. Plak de hele inhoud van [`supabase/schema.sql`](supabase/schema.sql) en klik op **Run**.
5. Maak in hetzelfde venster een nieuwe query met deze ene regel, met jouw eigen e-mailadres, en klik op **Run**:
   ```sql
   insert into admins (email) values ('jouw@email.nl');
   ```
6. Ga naar **Authentication → URL Configuration**:
   - **Site URL:** `https://sebastiaanzoet.github.io/locaties.ai/`
   - Bij **Redirect URLs** voeg je toe: `https://sebastiaanzoet.github.io/locaties.ai/**`
7. Ga naar **Project Settings → API Keys** (of **API**). Kopieer twee dingen:
   - de **Project URL** (begint met `https://` en eindigt op `.supabase.co`)
   - de **publishable key** of **anon public key**

Deze twee mogen openbaar zijn: de database laat alleen toe wat de regels uit stap 4 toestaan.
Deel **nooit** de `service_role`- of `secret`-sleutel.

## Stap 2 · Web3Forms (2 minuten)

1. Ga naar [web3forms.com](https://web3forms.com) en vul het e-mailadres in waar aanvragen naartoe moeten.
2. Je krijgt een **Access Key** in je mail.

## Stap 3 · Invullen

Zet de drie waarden in [`config.js`](config.js) en push naar `main`. GitHub Pages zet de site daarna vanzelf live.

## Zo werkt het daarna

- **Bezoekers** zien alleen locaties die online staan. Ze kunnen aanvragen en reviews sturen zonder account.
- **Een aanvraag** komt in de database en in jouw mailbox (met het e-mailadres van de aanvrager als antwoordadres).
- **Aanbieders** loggen in via "Voeg je locatie toe" en melden hun ruimte aan. Die staat pas online als jij als beheerder op **Zet online** klikt. Aanbieders zien de aanvragen voor hun eigen locaties.
- **Jij als beheerder** ziet alles, zet locaties online en kunt onder "Back-up" de voorbeeldlocaties toevoegen om te testen.
- De melding "Net geboekt" toont alleen echte aanvragen (voornaam, soort bijeenkomst en locatie). Voorbeelden staan in de live versie uit.

## Goed om te weten

- Het gratis Supabase-plan pauzeert een project na een week zonder bezoekers. Je zet het weer aan met één klik in het dashboard.
- De inlogmail van Supabase is bedoeld om mee te beginnen en mag maar een paar keer per uur verstuurd worden. Komen er veel aanbieders, koppel dan een eigen mailserver onder Authentication → Emails → SMTP Settings.
- Foto's worden voorlopig in de database opgeslagen. Bij veel foto's is Supabase Storage de volgende stap.
