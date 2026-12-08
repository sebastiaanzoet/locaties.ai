// Cluster "pop-up winkel & concept store". Pas hier tekst aan en draai daarna: node scripts/build-gidsen.mjs
// Velden: slug, titel (h1), kortetitel (in menu's), seo (title-tag), omschrijving (meta description),
// kort (kort antwoord bovenaan, goed citeerbaar voor Google en AI-zoekmachines), intro,
// secties [{kop, tekst[], punten[], na[]}], faq [[vraag, antwoord]], bronnen [[naam, url]], verwant [slugs], stad.
// Links in tekst: [linktekst](gids/slug/) voor eigen pagina's of [linktekst](https://...) voor bronnen.
// Regel: geen verzonnen cijfers, prijzen, citaten of klantverhalen. Rekenvoorbeelden altijd als voorbeeld benoemen.

const GEPUBLICEERD = '2026-12-08';

const B = {
  kvk: ['KVK: Een eigen pop-up store starten doe je zo (bijgewerkt 30 oktober 2026)', 'https://www.kvk.nl/starten/een-eigen-pop-up-store-starten-doe-je-zo/'],
  stappen: ['Ondernemersplein (KVK en overheid): Stappenplan pop-up store beginnen', 'https://ondernemersplein.overheid.nl/stappenplan-pop-up-store-beginnen/'],
  checklist: ['Business.gov.nl: How to set up a pop-up store in the Netherlands, a checklist', 'https://business.gov.nl/starting-your-business/starting-situations/how-to-set-up-a-pop-up-store-in-the-netherlands-a-checklist'],
  waarborg: ['Ondernemersplein: Gouden, zilveren of platina voorwerpen waarborgen', 'https://ondernemersplein.overheid.nl/wetten-en-regels/gouden-zilveren-of-platina-voorwerpen-waarborgen/'],
  sieraden: ['KVK: Sieraden importeren (regels voor stoffen en keurtekens)', 'https://www.kvk.nl/internationaal/sieraden-importeren/'],
};

const APP = '#gids-pop-up-locatie';

// Stadspagina's delen dezelfde opbouw; de lokale tekst verschilt per stad.
function stad({ naam, slug, omschrijving, kort, intro, buurten, tips, seizoen, faq, gidsSlug }) {
  return {
    slug, soort: 'popup', stad: naam, app: APP, gepubliceerd: GEPUBLICEERD,
    titel: `Pop-up store in ${naam}: winkelruimte huren voor korte tijd`,
    kortetitel: `Pop-up store ${naam}`,
    seo: `Pop-up store ${naam}: tijdelijke winkelruimte huren | locaties.ai`,
    omschrijving, kort, intro,
    over: ['Pop-up store', 'Tijdelijke winkelruimte', naam],
    ctaKop: `Pop-up locaties in ${naam}`,
    ctaTekst: `Bekijk winkelruimtes voor korte tijd en vraag direct een offerte aan.`,
    secties: [
      { kop: `Waar werkt een pop-up in ${naam}?`, tekst: ['Een pop-up verdient zich terug als de juiste mensen langslopen. Kies daarom eerst je publiek en zoek dan de buurt. Deze gebieden zijn bekende winkelplekken, elk met een eigen soort bezoeker:'], punten: buurten },
      { kop: 'Waar let je op bij een ruimte?', punten: [
        'Etalage en zichtbaarheid: zie je de ruimte vanaf de overkant van de straat? Mag je de ramen bestickeren?',
        'Aanloop op jouw tijden: tel op een doordeweekse middag en op zaterdag hoeveel mensen er langslopen. Drukte op het verkeerde moment helpt je niet.',
        'Wat er al staat: verlichting, rekken, een toonbank, wifi, een pinplek en een paskamer schelen je tijd en geld.',
        'Laden en lossen: vraag naar venstertijden voor leveranciers en waar je kunt stoppen met een busje.',
        'Afspraken op papier: huurperiode, wat er bij de prijs zit, de staat bij oplevering en of verlengen kan. Lees ook [hoe een huurcontract voor een pop-up werkt](gids/pop-up-winkel-huurcontract/).',
      ] },
      { kop: 'Lokale regels', tekst: [
        `Gemeente ${naam} bepaalt via het omgevingsplan of je op een adres een winkel mag hebben, en via de APV (de Algemene Plaatselijke Verordening) onder meer de winkeltijden en regels voor de openbare ruimte. Reclame op de gevel vraagt vaak een omgevingsvergunning, en een openingsfeest soms een evenementenvergunning. Check dit bij de gemeente voordat je tekent: zo staat het ook in het [stappenplan van Ondernemersplein](https://ondernemersplein.overheid.nl/stappenplan-pop-up-store-beginnen/).`,
        'Verkoop je eten of drinken, dan komen daar regels bij, zoals registratie bij de NVWA. Draai je muziek in de winkel, dan heb je meestal een muzieklicentie nodig.',
      ] },
      { kop: 'Beste momenten in het jaar', tekst: seizoen },
      { kop: `Tips voor een pop-up in ${naam}`, punten: tips },
    ],
    faq,
    bronnen: [B.stappen, B.kvk],
    verwant: ['pop-up-winkel-huren', gidsSlug, 'pop-up-winkel-kosten', 'pop-up-kerstwinkel-huren'],
  };
}

export const REDIRECTS = { 'gids/pop-up-locatie-huren/': 'gids/pop-up-winkel-huren/' };

export const POPUP = [
  // ---------- PILLAR ----------
  {
    slug: 'pop-up-winkel-huren', soort: 'popup', pillar: true, app: APP, gepubliceerd: GEPUBLICEERD,
    naam: 'Pop-up winkel',
    titel: 'Pop-up winkel huren: de complete gids',
    kortetitel: 'Pop-up winkel huren',
    seo: 'Pop-up winkel huren: soorten, kosten, regels en tips (gids) | locaties.ai',
    omschrijving: 'Een pop-up winkel of pop-up store huren? Alles over soorten ruimtes, huurvormen, kosten, vergunningen en de juiste plek, per stad en per branche.',
    over: ['Pop-up store', 'Tijdelijke winkelruimte', 'Winkelruimte huren', 'Concept store'],
    kort: 'Een pop-up winkel is een winkel die er maar korte tijd is: van één dag tot een paar maanden. Je huurt daarvoor een lege winkelruimte, een hoek in een bestaande winkel of een plek in een concept store, meestal per dag, week of maand. Spreek je schriftelijk een huur af van korter dan twee jaar, dan heb je geen huurbescherming en stopt de huur op de afgesproken datum. Check vóór je tekent bij de gemeente of een winkel op dat adres mag, en welke vergunningen je nodig hebt.',
    intro: 'Een pop-up is de snelste manier om je merk echt te laten zien: klanten kunnen je product vasthouden, passen en proeven. Je zit niet vast aan een huurcontract van jaren en je leert in een paar weken meer dan in maanden online. In deze gids lees je welke soorten ruimtes er zijn, hoe huren werkt, wat het kost en waar je op let.',
    ctaKop: 'Pop-up locaties zoeken',
    secties: [
      { kop: 'Wat is een pop-up winkel?', tekst: [
        'Een pop-up winkel, ook pop-up store of pop-up shop genoemd, is een winkel die bewust tijdelijk is. KVK omschrijft het simpel als “een winkel die voor korte tijd bestaat”. Merken gebruiken een pop-up om een product te testen, een nieuwe stad te verkennen, voorraad te verkopen of een webshop een fysiek gezicht te geven.',
        'Het tijdelijke is juist de kracht: “alleen deze maand” geeft mensen een reden om nú langs te komen. En omdat je kort huurt, is het risico kleiner dan bij een vaste winkel.',
      ] },
      { kop: 'Soorten pop-up ruimtes', tekst: ['Niet elke pop-up heeft een hele winkel nodig. Dit zijn de meest voorkomende vormen:'], punten: [
        'Lege winkelruimte: een hele winkel voor jezelf, vaak een pand dat tussen twee huurders in leegstaat. De meeste vrijheid, maar je regelt zelf inrichting, personeel en kassa.',
        'Shop-in-shop of winkelhoek: een vaste plek in een bestaande winkel. Je profiteert van hun aanloop en vaak ook van hun personeel en kassa.',
        'Plek in een concept store: een rek, plank of tafel in een winkel die merken samenbrengt rond een thema. Lees meer in [concept store huren](gids/concept-store-huren/).',
        'Gedeelde pop-up: een paar merken huren samen één ruimte en delen kosten en bezoekers. Zie [tijdelijke pop-up concept store](gids/tijdelijke-pop-up-concept-store/).',
        'Kiosk, unit of stand: een kleine plek in een station, winkelcentrum of op een event. Ideaal voor één product of een korte actie.',
        'Eventruimte of studio: een loods, galerie of studio voor een lancering, sample sale of één weekend verkopen.',
      ] },
      { kop: 'Hoe lang huur je een pop-up?', tekst: [
        'Van één dag tot een paar maanden. Een sample sale of lancering duurt vaak een weekend, een seizoenswinkel zoals een [pop-up kerstwinkel](gids/pop-up-kerstwinkel-huren/) een paar weken, en een test van een nieuwe winkel soms drie tot zes maanden.',
        'Vraag altijd of je kunt verlengen als het goed loopt. Verlengen is meestal goedkoper dan opnieuw beginnen op een nieuwe plek, omdat je inrichting en bekendheid al staan.',
      ] },
      { kop: 'Huren of een gebruiksovereenkomst?', tekst: [
        'Voor een pop-up teken je meestal een huurcontract voor korte duur of een gebruiksovereenkomst. Volgens Ondernemersplein geldt bij een winkelruimte: leg je schriftelijk vast dat de huur korter is dan twee jaar en niet langer wordt, dan heb je geen huurbescherming en eindigt de huur op de afgesproken datum. Blijf je langer dan twee jaar, dan wordt het contract automatisch een contract van vijf jaar.',
        'Bij een gebruiksovereenkomst betaal je een vergoeding voor het gebruik van de ruimte, vaak zonder huurbescherming. Laat zo’n overeenkomst bij twijfel nakijken door een jurist. Alles over de afspraken die je maakt lees je in [huurcontract voor een pop-up winkel](gids/pop-up-winkel-huurcontract/).',
      ] },
      { kop: 'Wat kost een pop-up winkel huren?', tekst: [
        'Er is geen vaste prijs. De huur hangt vooral af van de stad, de straat, de grootte, het seizoen en wat er bij de prijs zit. KVK noemt dat de kosten per stad en gemeente verschillen, en raadt aan om te onderhandelen over de huur en de voorwaarden, zoals onderhoud of een alarm.',
        'Reken naast de huur ook op inrichting, personeel, kassa en pinapparaat, verzekering, energie en promotie. In [wat kost een pop-up winkel?](gids/pop-up-winkel-kosten/) staan alle kosten op een rij, met een rekenvoorbeeld om je eigen begroting te maken.',
      ] },
      { kop: 'Regels en vergunningen in het kort', punten: [
        'Omgevingsplan: check bij de gemeente of een winkel op dat adres mag. Zo niet, dan kun je soms tijdelijk ontheffing of een vergunning aanvragen via het Omgevingsloket.',
        'APV: de gemeente bepaalt onder meer winkeltijden, ook op zondag.',
        'Omgevingsvergunning: nodig voor reclame op de gevel of als je verbouwt.',
        'Evenementenvergunning: bijvoorbeeld voor een openingsfeest op straat.',
        'Muzieklicentie: als je muziek draait in de winkel.',
        'Eten en drinken: registratie bij de NVWA en een voedselveiligheidsplan. Schenk je alcohol, dan heb je ook een alcoholvergunning nodig.',
        'KVK: voldoe je aan de ondernemerscriteria, dan schrijf je je in. Zit je al ingeschreven, geef dan het tijdelijke adres door.',
        'Sieraden van goud, zilver of platina: boven een bepaald gewicht is een keurteken verplicht. Lees [sieraden pop-up winkel](gids/sieraden-pop-up-winkel/).',
      ], na: ['Deze lijst volgt het [stappenplan van Ondernemersplein](https://ondernemersplein.overheid.nl/stappenplan-pop-up-store-beginnen/). Regels verschillen per gemeente, dus bel of mail je gemeente als je twijfelt.'] },
      { kop: 'Zo kies je de juiste plek', punten: [
        'Begin bij je klant: waar lopen de mensen die jouw product kopen? Een kleine ruimte in de goede straat verkoopt meer dan een grote ruimte op de verkeerde plek.',
        'Tel de aanloop zelf, op de dagen en tijden dat jij open bent.',
        'Let op de etalage: een pop-up leeft van mensen die spontaan binnenlopen.',
        'Kijk naar je buren: winkels met een vergelijkbaar publiek trekken ook jouw klanten.',
        'Vraag wat er al staat: verlichting, rekken, toonbank, wifi en een plek om te pinnen besparen je opbouwtijd.',
      ] },
      { kop: 'Pop-up per stad', tekst: [
        'Elke stad heeft eigen winkelgebieden, met elk een ander publiek. Lees de gids voor jouw stad: [pop-up store in Amsterdam](gids/pop-up-store-amsterdam/), [Rotterdam](gids/pop-up-store-rotterdam/), [Utrecht](gids/pop-up-store-utrecht/), [Den Haag](gids/pop-up-store-den-haag/) en [Eindhoven](gids/pop-up-store-eindhoven/).',
      ] },
      { kop: 'Pop-up per branche en moment', tekst: [
        'Sommige pop-ups vragen om eigen keuzes. Een [pop-up kerstwinkel](gids/pop-up-kerstwinkel-huren/) draait om timing en vroeg boeken. Een [sieraden pop-up](gids/sieraden-pop-up-winkel/) vraagt om een veilige toonbank en de juiste keurtekens. En wil je liever samen met andere merken staan, kijk dan naar [een plek in een concept store](gids/concept-store-huren/).',
        'Klaar om te beginnen? Volg het [stappenplan voor een pop-up shop](gids/pop-up-shop-openen-stappenplan/).',
      ] },
    ],
    faq: [
      ['Wat is een pop-up winkel?', 'Een winkel die bewust maar korte tijd open is, van één dag tot een paar maanden. Merken gebruiken het om producten te testen, een nieuwe stad te proberen of een webshop een fysieke plek te geven.'],
      ['Wat is het verschil tussen een pop-up store, pop-up shop en pop-up winkel?', 'Er is geen verschil: het zijn drie namen voor hetzelfde, een tijdelijke winkel.'],
      ['Hoe kort kan ik een winkelruimte huren?', 'Dat verschilt per verhuurder. Sommige ruimtes zijn per dag te huren, andere per week of maand. Vraag naar de kortste periode en of je kunt verlengen.'],
      ['Heb ik huurbescherming bij een pop-up?', 'Meestal niet. Spreek je schriftelijk af dat de huur van een winkelruimte korter is dan twee jaar en niet langer wordt, dan heb je geen huurbescherming en eindigt de huur op de afgesproken datum. Bij een gebruiksovereenkomst is er vaak ook geen huurbescherming.'],
      ['Heb ik een vergunning nodig voor een pop-up store?', 'Niet altijd. Check in elk geval of een winkel op dat adres mag volgens het omgevingsplan. Voor reclame op de gevel, een openingsfeest, muziek, eten of alcohol gelden aparte vergunningen of licenties.'],
      ['Moet ik me inschrijven bij KVK voor een pop-up?', 'Als je aan de ondernemerscriteria van KVK voldoet wel. Ben je al ingeschreven, dan geef je het tijdelijke adres van de pop-up door.'],
    ],
    bronnen: [B.kvk, B.stappen, B.checklist],
    verwant: ['pop-up-shop-openen-stappenplan', 'pop-up-winkel-kosten', 'concept-store-huren'],
  },

  // ---------- STAPPENPLAN ----------
  {
    slug: 'pop-up-shop-openen-stappenplan', soort: 'popup', app: APP, gepubliceerd: GEPUBLICEERD,
    titel: 'Pop-up shop openen: stappenplan van idee tot opening',
    kortetitel: 'Pop-up shop openen: stappenplan',
    seo: 'Pop-up shop openen: stappenplan in 8 stappen + planning | locaties.ai',
    omschrijving: 'Een pop-up shop openen in acht stappen: doel, budget, locatie, contract, regels, inrichting, promotie en evaluatie. Met planning terug vanaf je openingsdag.',
    over: ['Pop-up store', 'Winkel openen'],
    kort: 'Een pop-up shop open je in acht stappen: bepaal je doel, maak een budget, kies een plek met aanloop, leg de huur schriftelijk vast, check de regels bij je gemeente, richt simpel in, begin op tijd met promotie en houd tijdens de pop-up bij wat werkt. Begin bij een pop-up van een paar weken liefst twee tot drie maanden voor de opening met zoeken.',
    intro: 'Een pop-up shop is een slimme manier om je merk te laten zien, een product te testen of voorraad te verkopen. Met dit stappenplan weet je wat je wanneer regelt, zodat je op de openingsdag alleen nog hoeft te verkopen.',
    ctaKop: 'Vind je pop-up plek',
    secties: [
      { kop: '1. Bepaal je doel', tekst: [
        'Wil je verkopen, nieuwe klanten bereiken, een product testen of e-mailadressen verzamelen? Kies één hoofddoel. Dat bepaalt de plek, de duur en wat je meet. Een merk dat wil testen of een vaste winkel kan werken, kiest een andere straat dan een merk dat in één weekend voorraad wil verkopen.',
      ] },
      { kop: '2. Maak een budget', tekst: [
        'Zet alle kosten op een rij: huur, inrichting, personeel, kassa, verzekering, energie en promotie. Reken daarna uit hoeveel je moet verkopen om quitte te spelen. In [wat kost een pop-up winkel?](gids/pop-up-winkel-kosten/) staat een rekenvoorbeeld dat je kunt overnemen.',
      ] },
      { kop: '3. Kies de locatie', tekst: [
        'Zoek een plek waar jouw klanten al lopen, met een etalage. Kijk op verschillende dagen en tijden hoe druk het is. Twijfel je tussen steden of buurten? Lees de gidsen per stad, zoals [pop-up store in Amsterdam](gids/pop-up-store-amsterdam/) of [Rotterdam](gids/pop-up-store-rotterdam/).',
        'Geen hele winkel nodig? Een hoek in een bestaande zaak of een plek in een [concept store](gids/concept-store-huren/) is goedkoper en je krijgt hun bezoekers erbij.',
      ] },
      { kop: '4. Leg de afspraken vast', tekst: [
        'Spreek de huurperiode, de prijs, wat erbij zit (energie, wifi, schoonmaak), de staat bij oplevering en een eventuele verlenging schriftelijk af. Volgens Ondernemersplein heb je geen huurbescherming als je bij een winkelruimte vastlegt dat de huur korter is dan twee jaar en niet langer wordt. Meer in [huurcontract voor een pop-up](gids/pop-up-winkel-huurcontract/).',
      ] },
      { kop: '5. Check de regels', punten: [
        'Mag er een winkel op dit adres volgens het omgevingsplan?',
        'Welke winkeltijden gelden er in de APV van de gemeente, ook op zondag?',
        'Wil je reclame op de gevel? Dan heb je vaak een omgevingsvergunning nodig.',
        'Draai je muziek? Regel een muzieklicentie.',
        'Verkoop je eten of drinken? Registreer bij de NVWA.',
        'Ben je ondernemer volgens KVK? Schrijf je in, of geef het tijdelijke adres door.',
      ] },
      { kop: '6. Richt slim in', tekst: [
        'Houd het simpel: goede verlichting, een opvallende etalage, een duidelijke route door de winkel en een plek om af te rekenen. Huur of leen rekken en meubels in plaats van te kopen. Een mobiele kassa of pinapparaat dat je ook online gebruikt, houdt je voorraad op één plek bij.',
      ] },
      { kop: '7. Maak het bekend', tekst: [
        'Begin een paar weken vooraf met promotie via social media, je nieuwsbrief en je webshop. Vertel waarom het tijdelijk is en tot wanneer. Een openingsavond of iets wat alleen in de pop-up te koop is, geeft mensen een reden om te komen. Vraag de buren of je een flyer bij hen mag neerleggen.',
      ] },
      { kop: '8. Meet en evalueer', tekst: [
        'Houd dagelijks bij hoeveel mensen binnenkomen, hoeveel er kopen en wat ze kopen. Vraag klanten hoe ze je gevonden hebben. Zo weet je na afloop of een volgende pop-up, een langere huur of een andere stad de moeite waard is.',
      ] },
      { kop: 'Planning: terugrekenen vanaf je openingsdag', tekst: ['Een richtlijn voor een pop-up van een paar weken. Bij een drukke periode, zoals december, begin je eerder.'], punten: [
        'Twee tot drie maanden vooraf: doel en budget, plek zoeken en bezichtigen.',
        'Zes tot acht weken vooraf: contract tekenen, regels en vergunningen checken, inrichting en voorraad bestellen.',
        'Drie tot vier weken vooraf: promotie starten, personeel en kassa regelen.',
        'De week ervoor: opbouwen, etalage inrichten, kassa testen.',
        'Na afloop: opruimen, ruimte opleveren en je cijfers bekijken.',
      ] },
    ],
    faq: [
      ['Hoe lang duurt een pop-up meestal?', 'Van één dag tot een paar maanden. Veel pop-ups lopen een paar weken; een test van een nieuwe winkel soms drie tot zes maanden.'],
      ['Hoe ver van tevoren begin ik met een pop-up?', 'Voor een pop-up van een paar weken is twee tot drie maanden vooraf beginnen met zoeken een goede richtlijn. Voor december of een populaire straat liefst eerder.'],
      ['Kan ik een pop-up openen zonder eigen personeel?', 'Ja, bijvoorbeeld met een plek in een concept store of een shop-in-shop. Dan verkoopt het personeel van de winkel jouw producten, meestal tegen een commissie of vaste huur.'],
    ],
    bronnen: [B.stappen, B.kvk],
    verwant: ['pop-up-winkel-huren', 'pop-up-winkel-kosten', 'pop-up-winkel-huurcontract'],
  },

  // ---------- KOSTEN ----------
  {
    slug: 'pop-up-winkel-kosten', soort: 'popup', app: APP, gepubliceerd: GEPUBLICEERD,
    titel: 'Wat kost een pop-up winkel? Alle kosten op een rij',
    kortetitel: 'Wat kost een pop-up winkel?',
    seo: 'Wat kost een pop-up winkel? Kosten, huur en rekenvoorbeeld | locaties.ai',
    omschrijving: 'Wat kost een pop-up winkel of pop-up store? Alle kosten naast de huur, hoe verhuurders prijzen rekenen en een rekenvoorbeeld om je eigen begroting te maken.',
    over: ['Pop-up store', 'Kosten winkelruimte'],
    kort: 'Er is geen vaste prijs voor een pop-up winkel. De huur hangt af van de stad, de straat, de grootte, het seizoen en wat er bij de prijs zit, en verhuurders rekenen per dag, week of maand, soms met een deel van je omzet. Tel bij de huur ook inrichting, personeel, kassa, verzekering, energie en promotie op, en reken uit hoeveel je moet verkopen om quitte te spelen.',
    intro: 'De huur is meestal de grootste post, maar zeker niet de enige. Wie alleen naar de huurprijs kijkt, schrikt na afloop van de rest. Hier lees je welke kosten je kunt verwachten, hoe prijzen worden opgebouwd en hoe je met een simpele som bepaalt of een pop-up uit kan.',
    ctaKop: 'Vergelijk pop-up ruimtes',
    secties: [
      { kop: 'Waar hangt de huur van af?', punten: [
        'Stad en straat: een A-locatie in een grote stad is duurder dan een zijstraat of een kleinere stad.',
        'Grootte en etalage: meer vierkante meters en een grote etalage kosten meer.',
        'Seizoen: in drukke periodes, zoals december, vragen verhuurders vaak meer en zijn ruimtes sneller weg.',
        'Duur: per dag is de prijs vaak hoger dan per week of maand.',
        'Wat erbij zit: energie, wifi, schoonmaak, inrichting of personeel kunnen inbegrepen zijn, of juist niet.',
      ], na: ['Ook KVK zegt dat de kosten per stad en gemeente verschillen, en raadt aan om te onderhandelen over de huur en de voorwaarden.'] },
      { kop: 'Zo rekenen verhuurders', punten: [
        'Vaste prijs per dag, week of maand: het meest gebruikelijk bij een lege winkelruimte.',
        'Omzetdeel of commissie: je betaalt een percentage van wat je verkoopt. Komt vaak voor in concept stores en bij een shop-in-shop.',
        'Combinatie: een lagere vaste huur plus een kleiner percentage van je omzet.',
        'Gebruiksvergoeding: bij een gebruiksovereenkomst, bijvoorbeeld voor een pand dat tijdelijk leegstaat.',
      ], na: ['Vraag altijd of de prijs inclusief of exclusief btw is, en of er servicekosten bijkomen.'] },
      { kop: 'Alle kosten naast de huur', punten: [
        'Borg of waarborgsom: vraag wanneer je die terugkrijgt.',
        'Inrichting: rekken, tafels, verlichting, spiegels, een toonbank. Huren of lenen scheelt.',
        'Etalage en signing: stickers, een bord, eventueel een vergunning voor reclame op de gevel.',
        'Kassa en betalen: een pinapparaat of mobiele kassa en de transactiekosten.',
        'Personeel: ook als je zelf staat, wil je iemand voor pauzes en drukke dagen.',
        'Verzekering: voor je voorraad en aansprakelijkheid. KVK heeft een overzicht van verzekeringen voor starters.',
        'Energie, internet en schoonmaak: als het niet in de huur zit.',
        'Gemeentelijke lasten: bij een huurcontract soms rioolheffing, afvalstoffenheffing of ozb. Vraag wie wat betaalt.',
        'Transport en voorraad: heen en terug, en voorraad die je misschien niet verkoopt.',
        'Promotie: advertenties, flyers, een openingsavond.',
        'Opbouw en oplevering: de dagen dat je wel huurt maar nog niet verkoopt, en eventueel herstel van de ruimte.',
      ] },
      { kop: 'Rekenvoorbeeld: wanneer speel je quitte?', tekst: [
        'Dit voorbeeld gebruikt verzonnen, ronde getallen om de som uit te leggen. Het zijn geen marktprijzen: vul je eigen offertes in.',
        'Stel: je pop-up van vier weken kost alles bij elkaar € 8.000 (huur, inrichting, personeel en promotie). Je verkoopt producten met een gemiddelde verkoopprijs van € 50, en na inkoop en btw houd je per product € 20 over.',
        'Dan moet je 8.000 ÷ 20 = 400 producten verkopen om quitte te spelen. Dat is ongeveer 14 per dag als je elke dag open bent. Kom je met de aanloop die je in de straat telde niet in de buurt, kies dan een goedkopere plek, een kortere periode of een gedeelde ruimte.',
      ] },
      { kop: 'Zo bespaar je op een pop-up', punten: [
        'Deel een ruimte met andere merken. Zie [tijdelijke pop-up concept store](gids/tijdelijke-pop-up-concept-store/).',
        'Huur een hoek of plank in een bestaande winkel of [concept store](gids/concept-store-huren/) in plaats van een hele winkel.',
        'Kies een rustigere periode: buiten de feestdagen is er meer keus en ruimte om te onderhandelen.',
        'Vraag naar een ruimte die al is ingericht, met rekken, verlichting en toonbank.',
        'Onderhandel over wat erbij zit, zoals energie, wifi of een verlenging tegen dezelfde prijs.',
      ] },
    ],
    faq: [
      ['Wat kost een pop-up store per week?', 'Daar is geen vaste prijs voor. Het hangt af van de stad, de straat, de grootte, het seizoen en wat er bij de prijs zit. Vraag een paar offertes op voor dezelfde periode, zodat je eerlijk kunt vergelijken.'],
      ['Betaal ik btw over de huur van een pop-up?', 'Dat hangt af van de verhuurder en de afspraak. Vraag altijd of een prijs inclusief of exclusief btw is.'],
      ['Is een plek in een concept store goedkoper dan een eigen pop-up?', 'Vaak wel, omdat je maar een deel van de ruimte gebruikt en de winkel personeel en kassa regelt. Je betaalt dan vaak een vaste huur per rek of plank, een commissie op je verkoop, of een combinatie.'],
    ],
    bronnen: [B.kvk, B.stappen],
    verwant: ['pop-up-winkel-huren', 'pop-up-winkel-huurcontract', 'concept-store-huren'],
  },

  // ---------- HUURCONTRACT ----------
  {
    slug: 'pop-up-winkel-huurcontract', soort: 'popup', app: APP, gepubliceerd: GEPUBLICEERD,
    titel: 'Huurcontract voor een pop-up winkel: kort huren zonder verrassingen',
    kortetitel: 'Huurcontract voor een pop-up',
    seo: 'Huurcontract pop-up winkel: korter dan 2 jaar en gebruiksovereenkomst | locaties.ai',
    omschrijving: 'Welk contract teken je voor een pop-up winkel? Uitleg over huur korter dan twee jaar, huurbescherming, gebruiksovereenkomst en de afspraken die je vastlegt.',
    over: ['Huurcontract winkelruimte', 'Gebruiksovereenkomst', 'Pop-up store'],
    kort: 'Voor een pop-up teken je meestal een huurcontract voor korte duur of een gebruiksovereenkomst. Leg je bij een winkelruimte schriftelijk vast dat de huur korter is dan twee jaar en niet langer wordt, dan heb je geen huurbescherming en eindigt de huur op de afgesproken datum. Blijf je langer dan twee jaar, dan wordt het automatisch een contract van vijf jaar. Leg ook prijs, btw, wat erbij zit, onderhoud en oplevering vast.',
    intro: 'Het contract is het minst leuke deel van een pop-up, maar wel het deel dat je achteraf veel gedoe bespaart. Dit is geen juridisch advies, wel een heldere uitleg van wat je tegenkomt, gebaseerd op de informatie van Ondernemersplein en KVK.',
    ctaKop: 'Pop-up ruimtes bekijken',
    secties: [
      { kop: 'Winkelruimte of overige bedrijfsruimte?', tekst: [
        'De wet maakt onderscheid tussen middenstandsbedrijfsruimte en overige bedrijfsruimte. Een middenstandsbedrijfsruimte is open voor publiek, zoals een winkel of café. Een overige bedrijfsruimte is dat niet, zoals een kantoor, showroom of loods. Welk soort het is, bepaalt onder meer de huurbescherming en de opzegtermijn.',
        'Huur je voor een pop-up een loods of studio waar je wel klanten ontvangt, vraag dan na welk soort ruimte het volgens de verhuurder is.',
      ] },
      { kop: 'Huur korter dan twee jaar', tekst: [
        'Voor een pop-up in een winkelruimte gebruik je een huurcontract voor korte duur. Volgens Ondernemersplein leg je schriftelijk vast dat de overeenkomst korter is dan twee jaar en niet langer wordt. Dan geldt er geen huurbescherming en stopt de huur na de afgesproken periode. Dit staat in artikel 7:301 van het Burgerlijk Wetboek.',
        'Let op: blijf je in een winkelruimte langer dan twee jaar, dan wordt het contract automatisch een contract van vijf jaar, met minstens een jaar opzegtermijn. Voor een pop-up wil je dat juist niet. De ROZ heeft modelcontracten die veel verhuurders gebruiken.',
      ] },
      { kop: 'Gebruiksovereenkomst', tekst: [
        'Bij leegstaande panden krijg je soms een gebruiksovereenkomst in plaats van een huurcontract. Je betaalt dan een vergoeding voor het gebruik, vaak lager dan een gewone huur. KVK en Ondernemersplein waarschuwen dat je dan misschien geen huurbescherming hebt en dat je de overeenkomst bij twijfel moet laten nakijken door een jurist.',
        'Het voordeel: snel, flexibel en vaak goedkoop. Het nadeel: de eigenaar kan je soms snel laten vertrekken, bijvoorbeeld als er een vaste huurder komt. Vraag dus naar de opzegtermijn.',
      ] },
      { kop: 'Huurcontract overnemen', tekst: [
        'Soms kun je een bestaand huurcontract overnemen van een winkelier die vertrekt. Dat heet indeplaatsstelling: je huurt dan tegen dezelfde prijs en voorwaarden. Voor een korte pop-up is dat meestal te zwaar, omdat je dan ook de looptijd overneemt.',
      ] },
      { kop: 'Wat leg je vast?', tekst: ['Ondernemersplein noemt de afspraken die je in elk geval vastlegt. Aangevuld met praktische vragen voor een pop-up:'], punten: [
        'Begin- en einddatum, inclusief opbouw- en afbouwdagen.',
        'Huurprijs, betaaltermijn en of de prijs inclusief of exclusief btw is.',
        'Borg: hoeveel, en wanneer je die terugkrijgt.',
        'Wat erbij zit: energie, water, internet, schoonmaak, alarm, inrichting.',
        'Wat je mag aanpassen: verven, boren, bestickeren, verlichting ophangen.',
        'Onderhoud en schade: wie betaalt wat als er iets kapotgaat.',
        'Gemeentelijke belastingen en servicekosten: wie betaalt ze.',
        'Brandveiligheid: blusmiddelen, nooduitgangen en het maximum aantal bezoekers.',
        'Verzekering: wat de verhuurder verzekert en wat jij moet regelen.',
        'Openingstijden: zijn er afspraken met een winkelcentrum of de gemeente?',
        'Verlengen: kan dat, tegen welke prijs, en wanneer moet je het laten weten?',
        'Oplevering: in welke staat lever je de ruimte terug?',
      ] },
      { kop: 'Inschrijven bij KVK op het pop-up adres', tekst: [
        'Je kunt je pas bij KVK op het adres van de pop-up inschrijven als je een huur- of gebruiksovereenkomst hebt. Ben je al ingeschreven, dan geef je het tijdelijke adres door. Lees verder in [pop-up shop openen: stappenplan](gids/pop-up-shop-openen-stappenplan/).',
      ] },
    ],
    faq: [
      ['Heb ik huurbescherming bij een pop-up?', 'Meestal niet. Leg je bij een winkelruimte schriftelijk vast dat de huur korter is dan twee jaar en niet langer wordt, dan heb je geen huurbescherming. Bij een gebruiksovereenkomst is er vaak ook geen huurbescherming.'],
      ['Wat gebeurt er als mijn pop-up langer dan twee jaar blijft?', 'Bij een winkelruimte wordt het contract dan automatisch een contract van vijf jaar, met minstens een jaar opzegtermijn. Wil je langer blijven, maak dan bewust een nieuw contract.'],
      ['Wat is een gebruiksovereenkomst?', 'Een afspraak waarbij je een vergoeding betaalt om een pand tijdelijk te gebruiken, vaak bij leegstand. Het is meestal goedkoper en flexibeler dan huur, maar je hebt vaak geen huurbescherming. Laat het bij twijfel nakijken door een jurist.'],
    ],
    bronnen: [B.stappen, B.kvk, B.checklist],
    verwant: ['pop-up-winkel-huren', 'pop-up-winkel-kosten', 'pop-up-shop-openen-stappenplan'],
  },

  // ---------- KERST ----------
  {
    slug: 'pop-up-kerstwinkel-huren', soort: 'popup', app: APP, gepubliceerd: GEPUBLICEERD,
    titel: 'Pop-up kerstwinkel huren: zo pak je het aan',
    kortetitel: 'Pop-up kerstwinkel huren',
    seo: 'Pop-up kerstwinkel huren: planning, plek en tips voor december | locaties.ai',
    omschrijving: 'Een pop-up kerstwinkel of tijdelijke winkel voor de feestdagen huren? Wanneer je boekt, welke plek werkt, wat je regelt en hoe je ook last minute nog iets vindt.',
    over: ['Pop-up store', 'Kerstwinkel', 'Feestdagen'],
    kort: 'Voor een pop-up kerstwinkel zoek je het liefst in de zomer of vroege herfst een ruimte, want in november en december zijn goede winkelruimtes snel bezet. Kies een plek waar mensen cadeaus komen shoppen, open vóór Black Friday of Sinterklaas, en check de winkeltijden en koopzondagen in de APV van je gemeente. Last minute? Kijk dan naar een hoek in een bestaande winkel of een plek in een concept store.',
    intro: 'In december zijn mensen op zoek naar cadeaus, en ze willen ze zien en vasthouden. Dat maakt de feestdagen de drukste en meest gewilde periode voor pop-ups. Met een goede planning sta je er op tijd, op de juiste plek.',
    ctaKop: 'Vind een ruimte voor de feestdagen',
    secties: [
      { kop: 'Wanneer boek je een kerstwinkel?', tekst: [
        'Hoe eerder, hoe meer keus. Veel merken willen in november en december een tijdelijke winkel, dus de beste plekken gaan snel. Een goede richtlijn: begin in de zomer of vroeg in de herfst met zoeken en teken uiterlijk in oktober.',
        'Denk na over je openingsdatum. Wie cadeaushoppers wil vangen, staat er vaak al rond Black Friday (de laatste vrijdag van november) of vóór Sinterklaas op 5 december. Een kerstwinkel kan doorlopen tot na kerst, of tot oud en nieuw voor een uitverkoop.',
      ] },
      { kop: 'Welke plek werkt in december?', punten: [
        'Winkelstraten en winkelcentra waar mensen gericht cadeaus komen kopen.',
        'Plekken bij een kerstmarkt of lichtroute: extra bezoekers in de avond en het weekend.',
        'Stations en drukke overstappunten: goed voor kleine, snelle cadeaus.',
        'Een hoek in een cadeauwinkel, boekhandel of concept store: je profiteert van hun bezoekers.',
      ], na: ['Let ook op warmte: een ruimte met een deur die steeds opengaat, wordt in december koud. Vraag naar verwarming of een warmtegordijn.'] },
      { kop: 'Wat verkoop je in een kerstwinkel?', tekst: [
        'Cadeaus, decoratie, verlichting, lekkernijen, kaarten en inpakmateriaal. Producten tussen kleine en middelgrote cadeauprijzen verkopen in deze periode vaak makkelijk. Bied ook cadeaubonnen en gratis inpakken aan: dat scheelt je klant moeite en levert je vaak extra verkoop op.',
        'Verkoop je eten of drinken, zoals chocolade of glühwein? Dan gelden er extra regels, zoals registratie bij de NVWA en voor alcohol een vergunning.',
      ] },
      { kop: 'Regels om op tijd te checken', punten: [
        'Winkeltijden en koopzondagen: die staan in de APV van je gemeente en verschillen per stad.',
        'Reclame op de gevel of verlichting buiten: vaak een omgevingsvergunning nodig.',
        'Muziek in de winkel: kerstmuziek is ook muziek, dus regel een muzieklicentie.',
        'Kraam of stand buiten de winkel: daar heb je meestal toestemming van de gemeente voor nodig.',
      ], na: ['Een volledig overzicht staat in het [stappenplan van Ondernemersplein](https://ondernemersplein.overheid.nl/stappenplan-pop-up-store-beginnen/).'] },
      { kop: 'Last minute een kerstwinkel?', tekst: [
        'Is het al december? Dan is een lege winkelruimte vaak lastig te vinden, maar er zijn alternatieven. Vraag bij winkels met een vergelijkbaar publiek of je een hoek of tafel kunt huren, kijk naar een plek in een [concept store](gids/concept-store-huren/), of huur samen met andere merken een ruimte voor een paar dagen. Ook een studio of galerie voor één cadeaumarkt-weekend kan goed werken.',
      ] },
      { kop: 'Na de feestdagen', tekst: [
        'Januari is rustiger, en dat kan juist een kans zijn. Er is meer keus en verhuurders zijn vaak flexibeler. Goed voor een uitverkoop, of om te testen of je merk ook buiten de feestdagen loopt. Alles over de basis lees je in [pop-up winkel huren](gids/pop-up-winkel-huren/).',
      ] },
    ],
    faq: [
      ['Wanneer moet ik een pop-up kerstwinkel boeken?', 'Liefst in de zomer of vroege herfst, en uiterlijk in oktober. In november en december zijn goede winkelruimtes snel bezet.'],
      ['Mag mijn kerstwinkel op zondag open?', 'Dat hangt af van de gemeente. Winkeltijden en koopzondagen staan in de APV van je gemeente.'],
      ['Kan ik in december nog een pop-up vinden?', 'Soms wel, maar de keus is kleiner. Kijk dan ook naar een hoek in een bestaande winkel, een plek in een concept store of een gedeelde pop-up met andere merken.'],
    ],
    bronnen: [B.stappen, B.kvk],
    verwant: ['pop-up-winkel-huren', 'pop-up-shop-openen-stappenplan', 'tijdelijke-pop-up-concept-store'],
  },

  // ---------- SIERADEN ----------
  {
    slug: 'sieraden-pop-up-winkel', soort: 'popup', app: APP, gepubliceerd: GEPUBLICEERD,
    titel: 'Sieraden pop-up winkel: plek, presentatie en regels',
    kortetitel: 'Sieraden pop-up winkel',
    seo: 'Sieraden pop-up winkel openen: ruimte, keurtekens en tips | locaties.ai',
    omschrijving: 'Een pop-up voor je sieradenmerk? Welke ruimte past, hoe je sieraden veilig presenteert en welke regels gelden, zoals keurtekens voor goud en zilver.',
    over: ['Sieraden', 'Pop-up store', 'Waarborg edelmetaal'],
    kort: 'Voor een sieraden pop-up heb je geen grote ruimte nodig: een kleine winkel, een hoek in een boetiek of een plek in een concept store werkt vaak beter. Zorg voor goed licht, spiegels, een afsluitbare vitrine en een verzekering voor je voorraad. Verkoop je goud vanaf 1 gram, zilver vanaf 8 gram of platina vanaf 0,5 gram, dan moet er een erkend keurteken in staan. Sieraden zonder edelmetaal mag je niet als goud of zilver verkopen.',
    intro: 'Sieraden koop je het liefst als je ze kunt passen. Een pop-up geeft je klanten die kans, en geeft jou direct reactie op je collectie. Klein, mooi uitgelicht en veilig: dat is waar het om draait.',
    ctaKop: 'Vind een plek voor je sieraden',
    secties: [
      { kop: 'Welke ruimte past bij sieraden?', tekst: [
        'Sieraden zijn klein, dus je hebt weinig vierkante meters nodig. Een kleine winkel met een mooie etalage, een hoek in een mode- of cadeauwinkel of een plek in een [concept store](gids/concept-store-huren/) is vaak beter dan een grote, lege ruimte.',
        'Kies een plek met een publiek dat bij je prijsniveau past. Handgemaakte zilveren sieraden passen in een straat met boetieks en concept stores; betaalbare fashion-sieraden juist op een plek met veel aanloop.',
      ] },
      { kop: 'Presentatie: zo vallen sieraden op', punten: [
        'Licht: goed, warm licht direct op de sieraden laat metaal en stenen glanzen. Vraag of je eigen spots mag ophangen.',
        'Spiegels: op elke tafel of vitrine, zodat klanten kunnen passen.',
        'Op ooghoogte: ringen en oorbellen op een verhoogd plateau, niet plat op een grote tafel.',
        'Rust: minder stuks per tafel, duidelijk gegroepeerd per collectie of prijs.',
        'Oorbellen passen: bedenk vooraf hoe je dat hygiënisch regelt, bijvoorbeeld met testers.',
      ] },
      { kop: 'Veiligheid en verzekering', punten: [
        'Een afsluitbare vitrine voor duurdere stukken, en alleen een deel van je voorraad uitgestald.',
        'Nooit alleen in de winkel op drukke momenten: met z’n tweeën kun je helpen én opletten.',
        'Een verzekering voor je voorraad en aansprakelijkheid. Vraag na of je voorraad ook verzekerd is in een tijdelijke ruimte.',
        'Vraag de verhuurder naar alarm, camera’s en wie de sleutels heeft.',
      ] },
      { kop: 'Regels voor goud, zilver en platina', tekst: [
        'In Nederland moeten sieraden van edelmetaal boven een bepaald gewicht een erkend keurteken hebben voordat je ze mag verkopen. Volgens Ondernemersplein geldt dat voor goud vanaf 1 gram, zilver vanaf 8 gram en platina vanaf 0,5 gram. Lichtere stukken zijn vrijgesteld.',
        'Het keuren doet een erkende waarborginstelling: WaarborgHolland of Edelmetaal Waarborg Nederland. KVK schrijft dat een sieraad minimaal twee tekens heeft: een gehalteteken en een verantwoordelijkheidsteken. Keurtekens van een officieel waarborgkantoor in een ander EER-land en Common Control Marks (CCM) worden ook erkend. Sieraden zonder geldig keurteken mag je maar kort in bezit hebben en niet aan klanten laten zien of te koop aanbieden.',
        'Verkoop je edelmetaal, dan moet de keurtekenplaat zichtbaar in je winkel hangen. Dat geldt ook in een pop-up.',
      ] },
      { kop: 'Geen echt goud of zilver?', tekst: [
        'Sieraden zonder edelmetaal mag je niet verkopen als goud, zilver of platina. Wel mag je ze goudkleurig, zilverkleurig, gold-plated of verzilverd noemen, en ze moeten apart liggen van echt edelmetaal. Zet dit dus duidelijk op je prijskaartjes.',
        'Voor alle sieraden die op de huid zitten gelden Europese regels voor stoffen zoals nikkel, lood en cadmium. De NVWA controleert dit. Koop je in bij een leverancier buiten de EU, vraag dan om testrapporten. KVK verwijst voor de precieze grenzen naar de REACH Helpdesk.',
      ] },
      { kop: 'Slim samen staan', tekst: [
        'Een sieraden pop-up werkt goed naast merken met hetzelfde publiek, zoals kleding, tassen of cadeaus. Samen een ruimte huren deelt de kosten en geeft klanten een reden om langer te blijven. Lees [tijdelijke pop-up concept store](gids/tijdelijke-pop-up-concept-store/) als je dat overweegt.',
      ] },
    ],
    faq: [
      ['Hoe groot moet een ruimte voor een sieraden pop-up zijn?', 'Klein is vaak genoeg. Een kleine winkel, een hoek in een boetiek of een plek in een concept store werkt goed, zolang er goed licht, spiegels en een etalage zijn.'],
      ['Moeten mijn zilveren sieraden een keurteken hebben?', 'Ja, als een zilveren sieraad 8 gram of meer weegt. Voor goud geldt dat vanaf 1 gram en voor platina vanaf 0,5 gram. Lichtere stukken zijn vrijgesteld.'],
      ['Mag ik verguld zilver of gold-plated sieraden verkopen?', 'Ja, maar je mag ze niet als (massief) goud verkopen. Noem ze bijvoorbeeld gold-plated of goudkleurig, en leg ze apart van echt edelmetaal.'],
      ['Wie keurt sieraden van edelmetaal in Nederland?', 'De erkende waarborginstellingen WaarborgHolland en Edelmetaal Waarborg Nederland.'],
    ],
    bronnen: [B.waarborg, B.sieraden, B.stappen],
    verwant: ['pop-up-winkel-huren', 'concept-store-huren', 'tijdelijke-pop-up-concept-store'],
  },

  // ---------- CONCEPT STORE HUREN ----------
  {
    slug: 'concept-store-huren', soort: 'popup', app: APP, gepubliceerd: GEPUBLICEERD,
    titel: 'Concept store huren: eigen winkel of een plek in een concept store',
    kortetitel: 'Concept store huren',
    seo: 'Concept store huren: ruimte, rek of plank huren en hoe het werkt | locaties.ai',
    omschrijving: 'Wat is een concept store en hoe huur je er een, of een plek erin? Uitleg over ruimte huren, rek of plank huren, commissie en waar je op let.',
    over: ['Concept store', 'Shop-in-shop', 'Winkelruimte huren'],
    kort: 'Een concept store is een winkel die producten van verschillende merken samenbrengt rond één thema of levensstijl, zoals duurzaam wonen of lokaal design. "Concept store huren" kan twee dingen betekenen: een ruimte huren om zelf een concept store te beginnen, of als merk een plek huren in een bestaande concept store. Voor die plek betaal je meestal een vaste huur per rek, plank of vierkante meter, een commissie op je verkoop, of een combinatie.',
    intro: 'Concept stores zijn populair bij klanten die iets bijzonders zoeken, en bij merken die een fysieke plek willen zonder een hele winkel te runnen. In deze gids lees je hoe beide kanten werken.',
    ctaKop: 'Ruimte voor je concept store',
    secties: [
      { kop: 'Wat is een concept store?', tekst: [
        'Een concept store verkoopt niet één merk of één soort product, maar een zorgvuldig gekozen mix rond een verhaal: bijvoorbeeld duurzame mode, Scandinavisch wonen of alles van lokale makers. Vaak zit er een koffiebar, werkplaats of expositieruimte in. Klanten komen voor de sfeer en de ontdekkingen, niet alleen voor één product.',
        'Het verschil met een pop-up: een concept store is vaak blijvend, terwijl de merken erin kunnen wisselen. Een tijdelijke concept store combineert beide. Lees daarover [tijdelijke pop-up concept store](gids/tijdelijke-pop-up-concept-store/).',
      ] },
      { kop: 'Optie 1: een ruimte huren voor je eigen concept store', tekst: [
        'Begin je zelf een concept store, dan huur je een winkelruimte en kies je zelf de merken. Begin bij je concept: voor wie is de winkel, en welk verhaal vertel je? Daar kies je de buurt, de merken en de inrichting bij.',
        'Twijfel je nog? Start dan als pop-up voor een paar maanden met een huur van korter dan twee jaar. Zo test je of je concept aanslaat voordat je je voor lang vastlegt. Lees [huurcontract voor een pop-up](gids/pop-up-winkel-huurcontract/).',
      ] },
      { kop: 'Optie 2: als merk een plek huren in een concept store', tekst: [
        'Voor kleine merken en makers is een plek in een concept store vaak de makkelijkste stap naar een fysieke winkel. Je hoeft niet zelf in de winkel te staan en je profiteert van de bezoekers en de naam van de winkel.'
      ], punten: [
        'Rek, plank of tafel huren: je betaalt een vaste prijs per periode voor een eigen plek.',
        'Commissie: de winkel houdt een percentage van elke verkoop.',
        'Combinatie: een lagere vaste huur en een lagere commissie.',
        'Inkoop: de winkel koopt je producten in. Dat is geen huur, maar wel een optie om naar te vragen.',
      ], na: ['Er bestaat geen standaardprijs of standaardpercentage: elke winkel maakt eigen afspraken. Vergelijk daarom niet alleen de prijs, maar ook hoeveel bezoekers er komen en hoe goed je producten bij de rest passen.'] },
      { kop: 'Vragen aan een concept store', punten: [
        'Wie komen hier winkelen, en hoeveel?',
        'Welke merken staan er al, en passen die bij mij?',
        'Hoe lang huur ik minimaal, en hoe zeg ik op?',
        'Wie verkoopt mijn producten en vertelt mijn verhaal?',
        'Hoe en wanneer krijg ik mijn omzet uitbetaald, en zie ik mijn verkopen?',
        'Wie is verantwoordelijk bij diefstal of schade?',
        'Mag ik mijn eigen presentatiemateriaal en visitekaartjes neerzetten?',
        'Deelt de winkel mijn merk op social media of in de nieuwsbrief?',
      ] },
      { kop: 'Een goede concept store-ruimte', punten: [
        'Een etalage die nieuwsgierig maakt: het concept moet je van buiten al zien.',
        'Flexibele inrichting: rekken en tafels die je per merk of seizoen kunt verschuiven.',
        'Ruimte voor iets extra’s: een koffiehoek, werktafel of plek voor workshops en events.',
        'Een buurt met ontdekkers: denk aan straten met boetieks, galerieën en koffiebars.',
      ] },
    ],
    faq: [
      ['Wat is een concept store?', 'Een winkel die producten van verschillende merken samenbrengt rond één thema of levensstijl, vaak met een koffiebar, werkplaats of expositieruimte erbij.'],
      ['Wat is het verschil tussen een concept store en een pop-up store?', 'Een pop-up store is bewust tijdelijk. Een concept store is vaak blijvend, maar de merken erin kunnen wisselen. Een tijdelijke pop-up concept store combineert beide.'],
      ['Hoe werkt een plek huren in een concept store?', 'Je huurt een rek, plank of tafel voor een vaste prijs per periode, of de winkel houdt een commissie op je verkoop, of een combinatie van beide. De winkel verkoopt dan jouw producten.'],
      ['Wat kost een plek in een concept store?', 'Daar is geen standaardprijs voor: elke winkel maakt eigen afspraken. Vergelijk ook hoeveel bezoekers er komen en of je producten bij de rest van de winkel passen.'],
    ],
    bronnen: [B.kvk, B.stappen],
    verwant: ['tijdelijke-pop-up-concept-store', 'pop-up-winkel-huren', 'sieraden-pop-up-winkel'],
  },

  // ---------- TIJDELIJKE CONCEPT STORE ----------
  {
    slug: 'tijdelijke-pop-up-concept-store', soort: 'popup', app: APP, gepubliceerd: GEPUBLICEERD,
    titel: 'Tijdelijke pop-up concept store: samen met andere merken een winkel',
    kortetitel: 'Tijdelijke pop-up concept store',
    seo: 'Tijdelijke pop-up concept store starten met meerdere merken | locaties.ai',
    omschrijving: 'Een tijdelijke pop-up concept store met meerdere merken? Zo kies je merken en ruimte, verdeel je kosten en omzet en maak je goede afspraken.',
    over: ['Concept store', 'Pop-up store', 'Samenwerking merken'],
    kort: 'Een tijdelijke pop-up concept store is een winkel die een paar dagen tot een paar maanden open is en waarin meerdere merken samen verkopen rond één thema. De merken delen de huur, de inrichting en de promotie, en bereiken elkaars klanten. Maak vooraf schriftelijke afspraken over wie huurt, hoe je kosten en omzet verdeelt, wie in de winkel staat en hoe afrekenen werkt.',
    intro: 'Samen sta je sterker. Vier merken met elk een trouwe groep volgers trekken samen meer mensen dan één merk alleen, en de kosten worden kleiner. Zo zet je een tijdelijke concept store op die voor iedereen werkt.',
    ctaKop: 'Vind een ruimte om te delen',
    secties: [
      { kop: 'Waarom samen?', punten: [
        'Lagere kosten: huur, inrichting en promotie deel je.',
        'Meer bezoekers: elk merk brengt eigen klanten mee, die ook bij de anderen kijken.',
        'Minder uren: je hoeft niet elke dag zelf in de winkel te staan.',
        'Een sterker verhaal: een goed gekozen mix voelt als een ontdekking.',
      ] },
      { kop: 'Kies merken die bij elkaar passen', tekst: [
        'Zoek merken met hetzelfde publiek en ongeveer hetzelfde prijsniveau, maar niet met dezelfde producten. Kleding, sieraden, verzorging en woonaccessoires vullen elkaar goed aan; vier kledingmerken concurreren vooral met elkaar. Kies samen een thema, zoals duurzaam, lokaal gemaakt of cadeaus voor de feestdagen.',
      ] },
      { kop: 'Wie huurt de ruimte?', tekst: [
        'Eén partij tekent het contract met de verhuurder en is daar dus verantwoordelijk voor. De andere merken maken afspraken met die partij. Leg dat vast, zodat duidelijk is wie betaalt als een merk eerder stopt. Lees [huurcontract voor een pop-up](gids/pop-up-winkel-huurcontract/) voor de afspraken met de verhuurder.',
      ] },
      { kop: 'Kosten en omzet verdelen', tekst: ['Er zijn een paar gangbare manieren. Kies wat eerlijk voelt voor iedereen:'], punten: [
        'Gelijk delen: iedereen betaalt evenveel. Simpel, als de merken ongeveer even groot zijn.',
        'Naar ruimte: wie meer vierkante meters of rekken gebruikt, betaalt meer.',
        'Vast plus commissie: een lage vaste bijdrage en een percentage van de eigen omzet voor gedeelde kosten.',
      ], na: ['Spreek ook af hoe je samen afrekent. Met één kassasysteem waarin je per merk kunt zien wat er verkocht is, kun je de omzet na afloop eerlijk verdelen.'] },
      { kop: 'Afspraken die je vastlegt', punten: [
        'Wie de huur tekent en betaalt, en hoe de rest bijdraagt.',
        'Wie wanneer in de winkel staat, en of iedereen elkaars producten verkoopt.',
        'Hoe afrekenen werkt en wanneer de omzet wordt uitbetaald.',
        'Wie welke inrichting meebrengt en wat ervan gedeeld wordt.',
        'Wie verantwoordelijk is bij diefstal of schade, en welke verzekering iedereen heeft.',
        'Hoe je samen promotie maakt: één naam, één openingsavond, elkaar taggen.',
        'Wat er gebeurt als een merk eerder wil stoppen.',
      ] },
      { kop: 'De ruimte', tekst: [
        'Een open ruimte met flexibele inrichting werkt het best: elk merk een eigen herkenbare hoek, en één gezamenlijke kassa bij de ingang. Een etalage die alle merken laat zien trekt mensen naar binnen. Voor de basis over plekken en straten, lees [pop-up winkel huren](gids/pop-up-winkel-huren/) en de gidsen per stad, zoals [pop-up store in Utrecht](gids/pop-up-store-utrecht/).',
      ] },
    ],
    faq: [
      ['Wat is een tijdelijke pop-up concept store?', 'Een winkel die een paar dagen tot een paar maanden open is en waarin meerdere merken samen verkopen rond één thema. De merken delen de kosten en elkaars bezoekers.'],
      ['Hoe verdeel je de kosten van een gedeelde pop-up?', 'Gelijk, naar gebruikte ruimte, of met een lage vaste bijdrage plus een percentage van de eigen omzet. Leg de verdeling vooraf schriftelijk vast.'],
      ['Wie tekent het huurcontract bij een gedeelde pop-up?', 'Meestal één partij, die daarmee verantwoordelijk is tegenover de verhuurder. De andere merken maken afspraken met die partij.'],
    ],
    bronnen: [B.stappen, B.kvk],
    verwant: ['concept-store-huren', 'pop-up-winkel-kosten', 'sieraden-pop-up-winkel'],
  },

  // ---------- STEDEN ----------
  stad({
    naam: 'Amsterdam', slug: 'pop-up-store-amsterdam', gidsSlug: 'locatie-huren-amsterdam',
    omschrijving: 'Een pop-up store of tijdelijke winkel in Amsterdam huren? Welke buurten bij jouw merk passen, waar je op let en welke regels gelden.',
    kort: 'Voor een pop-up store in Amsterdam kies je de buurt op je publiek: de Kalverstraat en Nieuwendijk voor veel aanloop, de Negen Straatjes en Haarlemmerstraat voor boetieks en concept stores, De Pijp en Oud-West voor een lokaal en jong publiek, en Amsterdam-Noord voor grote, rauwe ruimtes en events. Check bij de gemeente het omgevingsplan en de APV, en houd rekening met beperkte laad- en lostijden in het centrum.',
    intro: 'Amsterdam trekt het hele jaar door bezoekers uit binnen- en buitenland, en heeft veel kleine winkelstraten met elk een eigen karakter. Dat maakt de stad aantrekkelijk voor een pop-up, maar ook gewild. Met een goede keuze voor de buurt haal je er het meeste uit.',
    buurten: [
      'Kalverstraat en Nieuwendijk: drukke winkelstraten in het centrum met veel toeristen en dagjesmensen. Veel aanloop, vooral voor bekende merken en betaalbare producten.',
      'De Negen Straatjes: kleine straatjes tussen de grachten met boetieks, vintage en design. Past bij merken met een verhaal.',
      'Haarlemmerstraat en Haarlemmerdijk: een lange winkelstraat met veel zelfstandige winkels, eten en concept stores.',
      'P.C. Hooftstraat: luxemerken en een koopkrachtig publiek.',
      'De Pijp: rond de Albert Cuypmarkt, met een lokaal, jong en internationaal publiek.',
      'Oud-West: rond de Kinkerstraat en De Hallen, met veel buurtbewoners en weekendbezoek.',
      'Amsterdam-Noord: voormalige werf- en industriegebieden met grote ruimtes, ideaal voor een lancering of sample sale.',
    ],
    seizoen: [
      'In Amsterdam is het het hele jaar druk, maar rond de feestdagen zijn winkelruimtes het meest gewild. Wil je in november of december open, begin dan op tijd: lees [pop-up kerstwinkel huren](gids/pop-up-kerstwinkel-huren/).',
      'Januari en februari zijn rustiger: meer keus en vaak meer ruimte om te onderhandelen.',
    ],
    tips: [
      'Laden en lossen in het centrum is lastig: veel straten hebben venstertijden. Plan je opbouw en levering daarop.',
      'Veel bezoekers komen te voet of met de fiets. Een opvallende etalage is belangrijker dan parkeerplaatsen.',
      'Spreek ook toeristen aan: zet je openingstijden en een korte uitleg ook in het Engels op het raam.',
      'Bekijk ook de gids [locatie huren in Amsterdam](gids/locatie-huren-amsterdam/) als je naast je pop-up een event of lancering plant.',
    ],
    faq: [
      ['Waar is de beste plek voor een pop-up store in Amsterdam?', 'Dat hangt af van je publiek. De Kalverstraat en Nieuwendijk hebben de meeste aanloop, de Negen Straatjes en Haarlemmerstraat passen bij boetieks en concept stores, en Amsterdam-Noord bij grote events en sample sales.'],
      ['Heb ik een vergunning nodig voor een pop-up in Amsterdam?', 'Check bij de gemeente Amsterdam of een winkel op het adres mag volgens het omgevingsplan. Voor reclame op de gevel, een openingsfeest, muziek, eten of alcohol gelden aparte vergunningen of licenties.'],
    ],
  }),
  stad({
    naam: 'Rotterdam', slug: 'pop-up-store-rotterdam', gidsSlug: 'locatie-huren-rotterdam',
    omschrijving: 'Een pop-up store of tijdelijke winkel in Rotterdam huren? Welke winkelgebieden bij jouw merk passen, waar je op let en welke regels gelden.',
    kort: 'Voor een pop-up store in Rotterdam kies je de plek op je publiek: de Lijnbaan en Beurstraverse voor veel aanloop, de Meent en de buurt rond de Markthal voor een stedelijk publiek, de Nieuwe Binnenweg en Witte de Withstraat voor zelfstandige winkels en creatieve merken, en havengebieden voor grote events. Check het omgevingsplan en de APV bij de gemeente Rotterdam.',
    intro: 'Rotterdam is modern, ruim en houdt van nieuwe dingen. Brede winkelstraten in het centrum, creatieve straten met eigen winkels en grote haven- en bedrijfsgebouwen maken de stad geschikt voor bijna elk soort pop-up.',
    buurten: [
      'Lijnbaan: een brede, autovrije winkelstraat in het centrum met veel aanloop en grote ketens.',
      'Beurstraverse (de Koopgoot): verdiept winkelen onder de Coolsingel door, met veel passanten.',
      'Meent en de buurt rond de Markthal: een mix van winkels, eten en een stedelijk publiek.',
      'Nieuwe Binnenweg en Witte de Withstraat: zelfstandige winkels, vintage, galerieën en horeca. Past bij creatieve en kleinere merken.',
      'Katendrecht en de havengebieden: grote, rauwe ruimtes voor lanceringen, markten en sample sales.',
    ],
    seizoen: [
      'De feestdagen zijn ook in Rotterdam de drukste periode voor pop-ups. Plan op tijd: lees [pop-up kerstwinkel huren](gids/pop-up-kerstwinkel-huren/).',
      'In de zomer trekken de terrassen en de kades veel mensen naar buiten: goed voor pop-ups bij het water of in de buurt van horeca.',
    ],
    tips: [
      'In grote, industriële ruimtes: let op verwarming, akoestiek en verlichting. Zonder aankleding voelt een hal snel leeg.',
      'Rotterdam is goed bereikbaar met de auto en het openbaar vervoer. Vermeld beide duidelijk in je promotie.',
      'Vraag bij een havenlocatie hoe bezoekers er komen, bijvoorbeeld met de watertaxi.',
      'Plan je naast je pop-up een event? Lees ook [locatie huren in Rotterdam](gids/locatie-huren-rotterdam/).',
    ],
    faq: [
      ['Waar is de beste plek voor een pop-up store in Rotterdam?', 'Dat hangt af van je publiek. De Lijnbaan en Beurstraverse hebben veel aanloop, de Nieuwe Binnenweg en Witte de Withstraat passen bij creatieve en kleinere merken, en de havengebieden bij grote events.'],
      ['Kan ik in Rotterdam een grote ruimte huren voor een sample sale?', 'Ja, in de haven- en bedrijfsgebieden zijn grote hallen die voor korte tijd verhuurd worden. Let op verwarming, verlichting en hoe bezoekers er komen.'],
    ],
  }),
  stad({
    naam: 'Utrecht', slug: 'pop-up-store-utrecht', gidsSlug: 'locatie-huren-utrecht',
    omschrijving: 'Een pop-up store of tijdelijke winkel in Utrecht huren? Welke winkelstraten bij jouw merk passen, waar je op let en welke regels gelden.',
    kort: 'Voor een pop-up store in Utrecht kies je de plek op je publiek: Hoog Catharijne bij het station voor veel passanten, de Oudegracht en Steenweg voor het historische centrum, de Twijnstraat, Voorstraat en Lange Elisabethstraat voor zelfstandige winkels en concept stores. Utrecht ligt midden in het land, dus je bereikt makkelijk bezoekers uit de hele regio. Check het omgevingsplan en de APV bij de gemeente Utrecht.',
    intro: 'Utrecht is een stad met veel studenten, jonge gezinnen en mensen die er voor een dagje heen gaan. Het historische centrum zit vol kleine winkels aan de grachten, en bij het station loopt het de hele dag door.',
    buurten: [
      'Hoog Catharijne: het winkelcentrum bij Utrecht Centraal, met heel veel passanten.',
      'Oudegracht, Steenweg en Lange Elisabethstraat: het historische winkelhart, met een mix van ketens en eigen winkels.',
      'Twijnstraat en Voorstraat: kleinere straten met zelfstandige winkels, vintage, eten en concept stores.',
      'Werfkelders aan de Oudegracht: bijzondere ruimtes aan het water met veel sfeer, vaak klein en met eigen regels.',
      'Leidsche Rijn Centrum: een nieuwer stadsdeel met een groeiend, lokaal publiek.',
    ],
    seizoen: [
      'Rond de feestdagen is het binnenstad-winkelen druk. Plan je pop-up op tijd: lees [pop-up kerstwinkel huren](gids/pop-up-kerstwinkel-huren/).',
      'Utrecht heeft veel studenten: in de zomervakantie is de stad rustiger, en bij de start van het studiejaar juist levendig.',
    ],
    tips: [
      'Het centrum is grotendeels voor voetgangers en fietsers. Laden en lossen gaat vaak via venstertijden, dus plan je opbouw daarop.',
      'Een werfkelder is sfeervol, maar vraag naar vocht, toegankelijkheid en hoe goed je zichtbaar bent vanaf de straat.',
      'Utrecht is centraal: een goede plek als je klanten uit verschillende steden wilt bereiken.',
      'Ook een vergadering of event in de buurt? Lees [locatie huren in Utrecht](gids/locatie-huren-utrecht/).',
    ],
    faq: [
      ['Waar is de beste plek voor een pop-up store in Utrecht?', 'Dat hangt af van je publiek. Hoog Catharijne heeft de meeste passanten, het centrum rond de Oudegracht en Steenweg trekt dagjesmensen, en de Twijnstraat en Voorstraat passen bij kleinere, zelfstandige merken.'],
      ['Kan ik een werfkelder huren voor een pop-up?', 'Soms wel. Werfkelders aan de Oudegracht hebben veel sfeer, maar zijn vaak klein. Vraag naar vocht, toegankelijkheid en zichtbaarheid vanaf de straat.'],
    ],
  }),
  stad({
    naam: 'Den Haag', slug: 'pop-up-store-den-haag', gidsSlug: 'locatie-huren-den-haag',
    omschrijving: 'Een pop-up store of tijdelijke winkel in Den Haag huren? Welke winkelgebieden bij jouw merk passen, waar je op let en welke regels gelden.',
    kort: 'Voor een pop-up store in Den Haag kies je de plek op je publiek: de Grote Marktstraat en Spuistraat voor veel aanloop, het Hofkwartier en de Denneweg voor boetieks en een koopkrachtig publiek, de Frederik Hendriklaan voor een lokaal buurtpubliek en Scheveningen voor zomerse pop-ups. Check het omgevingsplan en de APV bij de gemeente Den Haag.',
    intro: 'Den Haag combineert een druk winkelcentrum met chique straatjes, een internationaal publiek en de kust. Daardoor past er bijna elk merk, als je de juiste buurt kiest.',
    buurten: [
      'Grote Marktstraat en Spuistraat: het drukke winkelhart met grote winkels en veel aanloop.',
      'De Passage: een historische, overdekte winkelgalerij in het centrum.',
      'Hofkwartier (Noordeinde, Hoogstraat, Heulstraat en Prinsestraat): boetieks, galerieën en design, met een koopkrachtig publiek.',
      'Denneweg: een sfeervolle straat met eigen winkels, antiek en horeca.',
      'Frederik Hendriklaan (de Fred): een winkelstraat met een trouw buurtpubliek in het Statenkwartier.',
      'Scheveningen: drukte in de zomer, goed voor seizoenspop-ups aan zee.',
    ],
    seizoen: [
      'Rond de feestdagen is het centrum het drukst. Wil je dan open? Lees [pop-up kerstwinkel huren](gids/pop-up-kerstwinkel-huren/).',
      'Scheveningen is vooral in voorjaar en zomer druk: ideaal voor een strand- of zomerpop-up.',
    ],
    tips: [
      'Den Haag heeft veel internationale bewoners. Zet je teksten ook in het Engels.',
      'In het Hofkwartier en aan de Denneweg past een verzorgde presentatie bij het publiek.',
      'Een pop-up aan zee: vraag naar regels voor terras of stoep en naar openingstijden buiten het seizoen.',
      'Plan je naast je pop-up een event? Lees ook [locatie huren in Den Haag](gids/locatie-huren-den-haag/).',
    ],
    faq: [
      ['Waar is de beste plek voor een pop-up store in Den Haag?', 'Dat hangt af van je publiek. De Grote Marktstraat heeft de meeste aanloop, het Hofkwartier en de Denneweg passen bij boetieks en design, en Scheveningen bij zomerse pop-ups.'],
      ['Werkt een pop-up in Scheveningen het hele jaar?', 'Het is vooral in voorjaar en zomer druk. Buiten het seizoen komen er veel minder bezoekers, dus kies je periode bewust.'],
    ],
  }),
  stad({
    naam: 'Eindhoven', slug: 'pop-up-store-eindhoven', gidsSlug: 'locatie-huren-eindhoven',
    omschrijving: 'Een pop-up store of tijdelijke winkel in Eindhoven huren? Welke winkelgebieden bij jouw merk passen, waar je op let en welke regels gelden.',
    kort: 'Voor een pop-up store in Eindhoven kies je de plek op je publiek: de Demer, Rechtestraat en het 18 Septemberplein voor veel aanloop, de Kleine Berg en het Bergenkwartier voor eigen winkels en creatieve merken, en Strijp-S voor design, events en grote ruimtes. Tijdens Dutch Design Week in oktober is de stad extra druk. Check het omgevingsplan en de APV bij de gemeente Eindhoven.',
    intro: 'Eindhoven is de stad van design en technologie. Dat merk je aan het publiek: nieuwsgierig, jong en open voor nieuwe merken. Ideaal voor een pop-up die iets wil laten zien.',
    buurten: [
      'Demer, Rechtestraat en 18 Septemberplein: het winkelhart met de meeste aanloop.',
      'De Heuvel: een overdekt winkelcentrum in het centrum.',
      'Kleine Berg en het Bergenkwartier: zelfstandige winkels, vintage, eten en creatieve merken.',
      'Strijp-S: een voormalig Philips-terrein met grote hallen, studio’s en een creatief publiek. Goed voor lanceringen en design.',
    ],
    seizoen: [
      'Dutch Design Week (elk jaar in oktober) en het lichtfestival GLOW (in november) trekken veel bezoekers naar de stad. Ruimtes in die periode zijn gewild, dus boek op tijd.',
      'Voor de feestdagen geldt hetzelfde als elders: begin vroeg. Lees [pop-up kerstwinkel huren](gids/pop-up-kerstwinkel-huren/).',
    ],
    tips: [
      'Op Strijp-S passen pop-ups met een design- of techverhaal. Laat zien hoe je product gemaakt is.',
      'Eindhoven heeft veel internationale werknemers. Zet je teksten ook in het Engels.',
      'Grote hallen zijn mooi, maar zorg voor warmte, licht en een duidelijke route voor bezoekers.',
      'Plan je naast je pop-up een event of meeting? Lees ook [locatie huren in Eindhoven](gids/locatie-huren-eindhoven/).',
    ],
    faq: [
      ['Waar is de beste plek voor een pop-up store in Eindhoven?', 'Dat hangt af van je publiek. De Demer en Rechtestraat hebben de meeste aanloop, de Kleine Berg past bij kleinere en creatieve merken, en Strijp-S bij design, lanceringen en events.'],
      ['Wanneer is het druk in Eindhoven?', 'Onder meer tijdens Dutch Design Week in oktober, het lichtfestival GLOW in november en rond de feestdagen. Boek in die periodes op tijd.'],
    ],
  }),
];

// Elke pagina in het cluster linkt naar de kern; zo blijven pillar en clusterpagina's met elkaar verbonden.
for (const p of POPUP) if (!p.pillar && !p.verwant.includes('pop-up-winkel-huren')) p.verwant = ['pop-up-winkel-huren', ...p.verwant].slice(0, 4);
