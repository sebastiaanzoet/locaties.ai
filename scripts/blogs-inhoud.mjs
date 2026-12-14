// Blogs over vergaderen, events, feesten en praktische zaken. Pas hier tekst aan en draai daarna: node scripts/build-gidsen.mjs
// Zelfde velden als popup-inhoud.mjs, plus thema (vergaderen | events | feesten | praktisch).
// Regel: geen verzonnen cijfers, prijzen, citaten of klantverhalen. Regels altijd met bron.

const GEPUBLICEERD = '2026-12-14';

const B = {
  evenement: ['Ondernemersplein: Evenementenvergunning aanvragen', 'https://ondernemersplein.overheid.nl/evenementenvergunning-aanvragen/'],
  lokaal: ['Lokale regelgeving (APV en verordeningen per gemeente)', 'https://lokaleregelgeving.overheid.nl/'],
  btw9: ['Belastingdienst: Diensten met 9% btw', 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/tarieven_en_vrijstellingen/diensten_9_btw'],
  licentie: ['Mijnlicentie.nl: welke muzieklicentie heb je nodig?', 'https://www.mijnlicentie.nl/'],
};

// "Kort antwoord" voor de bestaande stads-, ruimte- en blogpagina's (GEO: goed citeerbaar bovenaan).
export const KORT = {
  'locatie-huren-amsterdam': 'Voor een locatie in Amsterdam kies je eerst de buurt bij je plan: een rustige zaal buiten het drukke centrum voor een meeting, Amsterdam-Noord en de havengebieden voor grote, rauwe eventruimtes, en een winkelstraat met veel voetgangers voor een pop-up. Kies een plek dicht bij trein, metro of tram, want parkeren is duur en schaars. Vraag naar geluidsregels, eindtijden en laad- en lostijden, en boek voor december en het voorjaar ruim op tijd.',
  'locatie-huren-rotterdam': 'Rotterdam heeft veel grote, flexibele ruimtes in voormalige haven- en bedrijfsgebouwen, plus strakke zalen met uitzicht over de Maas. Let bij grote hallen op verwarming, akoestiek en verlichting, en vraag bij een plek aan het water hoe gasten er komen, bijvoorbeeld met openbaar vervoer of een watertaxi.',
  'locatie-huren-utrecht': 'Utrecht ligt midden in het land, dus het is vaak de eerlijkste keuze als je gasten uit verschillende steden komen. Kies een zaal op loopafstand van een station als de meeste mensen met de trein komen, of een landgoed of villa rond de stad met eigen parkeerplaatsen voor een heidag of training.',
  'locatie-huren-den-haag': 'Den Haag combineert zalen in het centrum met plekken aan zee in Scheveningen en een internationaal publiek. Kies het centrum voor een goed bereikbare meeting of congres, en de kust voor een event of feest met sfeer. Houd bij plekken aan zee rekening met drukte en parkeren in de zomer.',
  'locatie-huren-eindhoven': 'Eindhoven heeft veel ruimtes met een design- en technologieverhaal, zoals de hallen en studio’s op Strijp-S. Die passen goed bij lanceringen, events en creatieve sessies. Tijdens drukke weken zoals Dutch Design Week in oktober zijn ruimtes snel bezet, dus boek dan op tijd.',
  'vergaderlocatie-huren': 'Een goede vergaderlocatie past bij je groepsgrootte en opstelling, heeft daglicht en werkende techniek, snelle wifi, ruimte om even apart te zitten en is goed bereikbaar. Vraag wat er in het dagarrangement zit, hoe laat je erin kunt en wat de annuleringsvoorwaarden zijn. Voor een kleine meeting boek je een paar weken vooruit, voor een grote groep liefst een paar maanden.',
  'congreslocatie-huren': 'Een congreslocatie kies je op capaciteit in theateropstelling voor de plenaire sessies, genoeg zalen voor break-outs, ruimte voor catering en een beursvloer, goede techniek met begeleiding en bereikbaarheid voor alle deelnemers. Boek een congres ruim van tevoren, vaak een half jaar tot een jaar, omdat grote zalen snel vastliggen.',
  'eventlocatie-huren': 'Bij een eventlocatie kijk je naar capaciteit voor jouw opstelling (staand of zittend), hoe vrij je bent in aankleding, catering en techniek, eindtijden en geluidsregels, laden en lossen, en bereikbaarheid. Vraag altijd of een evenementenvergunning nodig is en wie die regelt.',
  'feestlocatie-huren': 'Een feestlocatie kies je op het aantal gasten, ruimte om te eten, praten én dansen, de eindtijd, geluidsregels en of je eigen catering of muziek mag meenemen. Vraag wat er in de prijs zit, of er een minimale besteding is, en boek voor december en populaire zaterdagen ruim van tevoren.',
  'verjaardagslocatie-huren': 'Voor een verjaardagsfeest huur je een zaal, een afgehuurd deel van een café of restaurant, of een bijzondere plek zoals een boot of loods. Kies op het aantal gasten, de sfeer, de eindtijd en wat er bij de prijs zit, en vraag of er een minimale besteding is en of je eigen taart of muziek mag meenemen.',
  'checklist-vergaderlocatie-kiezen': 'Stel deze tien vragen voor je een vergaderlocatie boekt: hoeveel mensen en welke opstelling, daglicht en verduistering, techniek en hulp, wifi, wat er in het arrangement zit, dieetwensen, break-outruimtes, bereikbaarheid, begin- en eindtijd en annuleringsvoorwaarden.',
  'bedrijfsfeest-organiseren-tips': 'Een bedrijfsfeest organiseer je in vijf stappen: kies een datum (januari of de zomer is makkelijker dan december), kies een locatie met ruimte om te eten, praten en dansen, regel eten met vegetarische en alcoholvrije opties, zorg voor muziek, en regel vervoer zodat iedereen veilig thuiskomt.',
};

// Thema's en "lees ook" voor bestaande pagina's, zodat oude en nieuwe pagina's naar elkaar linken.
export const THEMA_BESTAAND = { 'checklist-vergaderlocatie-kiezen': 'vergaderen', 'bedrijfsfeest-organiseren-tips': 'feesten' };
export const VERWANT_BESTAAND = {
  'vergaderlocatie-huren': ['vergaderopstellingen', 'heidag-organiseren', 'checklist-vergaderlocatie-kiezen'],
  'congreslocatie-huren': ['congres-organiseren-stappenplan', 'vergaderopstellingen', 'draaiboek-evenement-maken'],
  'eventlocatie-huren': ['draaiboek-evenement-maken', 'evenementenvergunning-nodig', 'productlancering-organiseren'],
  'feestlocatie-huren': ['zaal-huren-voor-feest', 'jubileumfeest-organiseren', 'nieuwjaarsborrel-organiseren'],
  'verjaardagslocatie-huren': ['verjaardag-vieren-zaal-huren', 'zaal-huren-voor-feest', 'wat-kost-een-locatie-huren'],
  'checklist-vergaderlocatie-kiezen': ['vergaderopstellingen', 'heidag-organiseren', 'offerte-locatie-vergelijken'],
  'bedrijfsfeest-organiseren-tips': ['nieuwjaarsborrel-organiseren', 'jubileumfeest-organiseren', 'zaal-huren-voor-feest'],
};

export const THEMAS = [['vergaderen', 'Vergaderen & congres'], ['events', 'Events & borrels'], ['feesten', 'Feesten & verjaardagen'], ['praktisch', 'Praktisch: kosten en offertes']];

const blog = o => ({ soort: 'blog', gepubliceerd: GEPUBLICEERD, ...o });

export const BLOGS_NIEUW = [
  // ---------------- VERGADEREN ----------------
  blog({
    slug: 'vergaderopstellingen', thema: 'vergaderen', app: '#gids-vergaderlocatie',
    titel: 'Vergaderopstellingen: theater, U-vorm, carré en meer uitgelegd',
    kortetitel: 'Vergaderopstellingen uitgelegd',
    seo: 'Vergaderopstellingen: theater, U-vorm, carré, cabaret en school | locaties.ai',
    omschrijving: 'Welke zaalopstelling past bij jouw meeting? Theater, school, U-vorm, carré, boardroom, cabaret en receptie uitgelegd, met wanneer je welke kiest.',
    over: ['Vergaderopstelling', 'Zaalopstelling', 'Vergaderlocatie'],
    kort: 'De zeven meest gebruikte opstellingen zijn theater (rijen stoelen, voor luisteren), school (rijen tafels, voor meeschrijven), U-vorm (tafels in een U, voor discussie met een spreker), carré (tafels in een gesloten vierkant), boardroom (één lange tafel), cabaret (ronde tafels, halfopen naar voren) en receptie (staand). Dezelfde zaal past in theateropstelling de meeste mensen en in U-vorm of carré de minste, dus vraag de capaciteit altijd per opstelling.',
    intro: 'Dezelfde zaal kan geschikt zijn voor 120 luisteraars of voor 25 mensen in gesprek. Het verschil zit in de opstelling. Kies je die bewust, dan werkt je meeting beter en betaal je niet voor een te grote zaal.',
    secties: [
      { kop: 'De zeven opstellingen op een rij', punten: [
        'Theater: rijen stoelen zonder tafels, gericht op een podium of scherm. Voor presentaties, keynotes en plenaire sessies waarin mensen vooral luisteren.',
        'School of klaslokaal: rijen tafels met stoelen, allemaal naar voren. Voor trainingen en cursussen waarbij mensen schrijven of een laptop gebruiken.',
        'U-vorm: tafels in de vorm van een U, met de open kant naar het scherm. Voor workshops en overleg waarin een spreker en de groep met elkaar praten.',
        'Carré: tafels in een gesloten vierkant of rechthoek. Iedereen ziet elkaar; goed voor discussies zonder vaste spreker.',
        'Boardroom: één grote tafel met iedereen eromheen. Voor directieoverleg en kleine groepen die beslissingen nemen.',
        'Cabaret: ronde tafels waarbij de kant naar het podium vrij blijft. Voor sessies die afwisselen tussen luisteren en in groepjes werken.',
        'Receptie: staand, met statafels. Voor borrels, netwerken en ontvangst.',
      ] },
      { kop: 'Welke opstelling kies je?', tekst: ['Begin bij wat mensen gaan dóén:'], punten: [
        'Vooral luisteren: theater.',
        'Luisteren en aantekeningen maken: school.',
        'Samen praten met een begeleider: U-vorm.',
        'Gelijkwaardig overleg: carré of boardroom.',
        'Wisselen tussen presentatie en groepswerk: cabaret.',
        'Elkaar ontmoeten: receptie.',
      ], na: ['Wissel je tijdens de dag van werkvorm, vraag dan of de zaal tussendoor kan worden omgebouwd of of er een tweede ruimte voor groepswerk is. Zie ook de [checklist voor een vergaderlocatie](gids/checklist-vergaderlocatie-kiezen/).'] },
      { kop: 'Capaciteit: waarom één getal niet genoeg is', tekst: [
        'Een locatie die “tot 100 personen” zegt, bedoelt meestal theateropstelling. In school-, cabaret- of U-vorm passen er veel minder mensen in dezelfde zaal, omdat tafels ruimte innemen. Vraag daarom altijd de capaciteit voor jouw opstelling. Zet je opstelling daarom in je aanvraag op locaties.ai, zodat de locatie meteen kan zeggen of je groep past.',
        'Tel ook ruimte mee voor een podium, scherm, catering, statafels en een looproute. En plan een paar plekken extra voor mensen die op het laatste moment aanschuiven.',
      ] },
      { kop: 'Tips voor elke opstelling', punten: [
        'Zet in een U-vorm of carré niemand met de rug naar het scherm.',
        'Bij theater en school: controleer of iedereen op de achterste rij het scherm goed kan lezen.',
        'Bij cabaret: gebruik ronde tafels met een paar stoelen minder dan er passen, zodat niemand met de rug naar het podium zit.',
        'Bij een lange dag: zorg voor daglicht en genoeg beenruimte. Dat merk je na de lunch.',
      ] },
    ],
    faq: [
      ['Wat is het verschil tussen een U-vorm en een carré?', 'Bij een U-vorm is één kant open, meestal naar het scherm of de spreker. Bij een carré zijn de tafels aan alle kanten gesloten, zodat iedereen elkaar aankijkt.'],
      ['Wat is een cabaretopstelling?', 'Ronde tafels waarbij de kant naar het podium vrij blijft. Mensen kunnen zo naar voren kijken én in groepjes aan tafel werken.'],
      ['In welke opstelling passen de meeste mensen?', 'In theateropstelling, omdat er geen tafels staan. Staand in receptieopstelling passen er vaak nog meer, maar dan zit er niemand.'],
    ],
    verwant: ['vergaderlocatie-huren', 'checklist-vergaderlocatie-kiezen', 'heidag-organiseren'],
  }),
  blog({
    slug: 'heidag-organiseren', thema: 'vergaderen', app: '#gids-vergaderlocatie',
    titel: 'Heidag organiseren: zo wordt het een dag die iets oplevert',
    kortetitel: 'Heidag organiseren',
    seo: 'Heidag organiseren: doel, programma, locatie en tips | locaties.ai',
    omschrijving: 'Een heidag organiseren met je team? Zo bepaal je het doel, maak je een programma, kies je een locatie buiten de deur en zorg je dat er na afloop echt iets gebeurt.',
    over: ['Heidag', 'Teamdag', 'Vergaderlocatie'],
    kort: 'Een heidag is een dag waarop een team buiten de dagelijkse werkplek samen nadenkt over koers, plannen of samenwerking. Je organiseert hem in vijf stappen: kies één duidelijk doel, maak een programma met afwisseling tussen praten, denken en bewegen, kies een rustige locatie buiten kantoor met daglicht en ruimte voor groepjes, laat iemand anders dan de leidinggevende begeleiden, en sluit af met concrete afspraken.',
    intro: 'Een heidag kan een team een flinke stap verder helpen, of een gezellige dag worden waar daarna niets mee gebeurt. Het verschil zit in de voorbereiding. Met deze stappen haal je er het meeste uit.',
    secties: [
      { kop: '1. Kies één doel', tekst: [
        'Wat moet er aan het eind van de dag liggen? Een plan voor volgend jaar, keuzes over prioriteiten, betere samenwerking of een oplossing voor één concreet probleem? Kies één hoofddoel en vertel het vooraf aan iedereen. Een heidag die alles wil, levert meestal niets op.',
      ] },
      { kop: '2. Maak een programma met afwisseling', punten: [
        'Start met iets luchtigs, zodat iedereen uit de werkmodus komt.',
        'Zet zware onderwerpen in de ochtend, als mensen nog fris zijn.',
        'Wissel plenaire delen af met werken in kleine groepjes.',
        'Plan na de lunch iets actiefs, zoals een wandeling in tweetallen met een vraag.',
        'Houd het eind van de dag vrij voor afspraken: wie doet wat, en wanneer?',
      ] },
      { kop: '3. Kies een locatie buiten de deur', tekst: [
        'Een andere omgeving helpt om anders te denken. Een landgoed, een boerderij, een studio of een zaal met uitzicht werkt vaak beter dan een vergaderruimte die op kantoor lijkt.'
      ], punten: [
        'Daglicht en buitenruimte om tussendoor even naar buiten te gaan.',
        'Een plenaire zaal plus plekken voor groepjes.',
        'Goede, simpele techniek: een scherm, flip-overs en wifi die werkt.',
        'Een lunch die niet zwaar valt.',
        'Bereikbaar voor iedereen: zie bijvoorbeeld [locatie huren in Utrecht](gids/locatie-huren-utrecht/) als je team uit het hele land komt.',
      ], na: ['Welke zaalindeling past bij jouw programma? Lees [vergaderopstellingen uitgelegd](gids/vergaderopstellingen/).'] },
      { kop: '4. Laat iemand anders begeleiden', tekst: [
        'Als de leidinggevende ook de dag leidt, praten mensen minder vrij. Een collega van een ander team of een externe begeleider houdt de tijd in de gaten en zorgt dat iedereen aan het woord komt. Zo kan de leidinggevende gewoon meedoen.',
      ] },
      { kop: '5. Zorg dat er iets mee gebeurt', tekst: [
        'Schrijf de afspraken op met een naam en een datum erbij, en stuur ze binnen een paar dagen rond. Plan meteen een kort moment een paar weken later om te kijken hoe het gaat. Dan wordt de heidag het begin van iets, en niet een losse dag.',
      ] },
    ],
    faq: [
      ['Wat is het verschil tussen een heidag en een teamuitje?', 'Een heidag is bedoeld om samen inhoudelijk vooruit te komen, bijvoorbeeld met plannen of samenwerking. Een teamuitje draait vooral om ontspanning en elkaar beter leren kennen. Je kunt ze combineren door de middag of avond een uitje te plannen.'],
      ['Hoe lang duurt een heidag?', 'Meestal een hele werkdag. Bij een groot onderwerp kiezen teams soms voor twee dagen met een overnachting.'],
      ['Hoe ver van tevoren plan je een heidag?', 'Een paar weken tot een paar maanden, afhankelijk van de groepsgrootte en de agenda’s. Populaire locaties zijn in het voorjaar en het najaar snel bezet.'],
    ],
    verwant: ['vergaderlocatie-huren', 'vergaderopstellingen', 'checklist-vergaderlocatie-kiezen'],
  }),
  blog({
    slug: 'congres-organiseren-stappenplan', thema: 'vergaderen', app: '#gids-congreslocatie',
    titel: 'Congres organiseren: stappenplan van idee tot evaluatie',
    kortetitel: 'Congres organiseren: stappenplan',
    seo: 'Congres organiseren: stappenplan, planning en locatiekeuze | locaties.ai',
    omschrijving: 'Een congres of symposium organiseren in negen stappen: doel, budget, datum, locatie, programma, sprekers, registratie, promotie en evaluatie. Met planning.',
    over: ['Congres', 'Symposium', 'Congreslocatie'],
    kort: 'Een congres organiseer je in negen stappen: bepaal doel en doelgroep, maak een begroting, kies een datum, boek een locatie met een plenaire zaal en break-outruimtes, stel een programma samen, nodig sprekers uit, regel registratie, promoot het congres en evalueer na afloop. Begin bij een groot congres een half jaar tot een jaar vooraf, omdat grote zalen en goede sprekers snel vastliggen.',
    intro: 'Een congres heeft veel bewegende delen: sprekers, zalen, catering, techniek en honderden deelnemers. Wie het in de juiste volgorde aanpakt, houdt het overzicht. Dit stappenplan helpt je daarbij.',
    secties: [
      { kop: '1. Doel en doelgroep', tekst: ['Wat moeten deelnemers na afloop weten, kunnen of voelen? En wie wil je er hebben? Dat bepaalt het programma, de prijs van een ticket en de plek.'] },
      { kop: '2. Begroting', tekst: ['Zet de kosten op een rij: zaalhuur, catering per deelnemer, techniek, sprekers, aankleding, promotie, registratiesysteem en personeel. Zet daar de inkomsten tegenover, zoals tickets of sponsors. Lees ook [wat kost een locatie huren?](gids/wat-kost-een-locatie-huren/).'] },
      { kop: '3. Datum', tekst: ['Kijk naar vakanties, feestdagen en andere events voor je doelgroep. Doordeweeks is vaak makkelijker voor zakelijke deelnemers. Houd een of twee reservedata achter de hand terwijl je locaties vergelijkt.'] },
      { kop: '4. Locatie', punten: [
        'Een plenaire zaal met genoeg plekken in theateropstelling. Zie [vergaderopstellingen](gids/vergaderopstellingen/).',
        'Break-outzalen voor parallelle sessies.',
        'Ruimte voor ontvangst, catering, netwerken en eventueel stands.',
        'Techniek met een technicus erbij: geluid, beeld, microfoons, eventueel een livestream.',
        'Bereikbaarheid met openbaar vervoer en parkeren; bij meerdaagse congressen ook hotels in de buurt.',
        'Toegankelijkheid voor iedereen, ook voor rolstoelgebruikers.',
      ], na: ['Meer over de keuze lees je in [congreslocatie huren](gids/congreslocatie-huren/).'] },
      { kop: '5. Programma', tekst: ['Begin en eindig plenair, met een sterke opening en een duidelijke afsluiting. Wissel lange sessies af met pauzes en ruimte om te netwerken. Plan niet te vol: uitloop gebeurt altijd.'] },
      { kop: '6. Sprekers', tekst: ['Nodig sprekers vroeg uit en spreek af wat ze vertellen, hoe lang, en wat ze nodig hebben. Vraag presentaties ruim vooraf op en test ze op de techniek van de locatie.'] },
      { kop: '7. Registratie', tekst: ['Kies een systeem voor aanmelden en betalen, vraag dieetwensen en toegankelijkheidswensen op, en stuur kort voor het congres praktische informatie: route, parkeren, programma en wifi.'] },
      { kop: '8. Promotie', tekst: ['Gebruik je eigen netwerk, de netwerken van je sprekers en partners, en vakmedia. Laat sprekers zelf delen dat ze er zijn: dat werkt vaak beter dan advertenties.'] },
      { kop: '9. Evaluatie', tekst: ['Stuur dezelfde dag of de dag erna een korte vragenlijst. Deel presentaties of opnames met deelnemers, bedank sprekers en partners, en noteer wat je volgende keer anders doet.'] },
      { kop: 'Planning', punten: [
        'Zes tot twaalf maanden vooraf: doel, begroting, datum en locatie.',
        'Vier tot zes maanden vooraf: programma en sprekers, registratie openen.',
        'Twee tot drie maanden vooraf: promotie, catering en techniek vastleggen.',
        'Laatste weken: draaiboek, briefing van personeel en sprekers, alles testen. Zie [draaiboek voor een evenement](gids/draaiboek-evenement-maken/).',
      ] },
    ],
    faq: [
      ['Wat is het verschil tussen een congres en een symposium?', 'Een congres is meestal groter en duurt vaak een of meer dagen, met parallelle sessies. Een symposium is vaak kleiner en korter, rond één onderwerp met een paar sprekers.'],
      ['Hoe ver van tevoren organiseer je een congres?', 'Voor een groot congres een half jaar tot een jaar. Voor een klein symposium kan het in een paar maanden.'],
    ],
    verwant: ['congreslocatie-huren', 'draaiboek-evenement-maken', 'vergaderopstellingen'],
  }),

  // ---------------- EVENTS ----------------
  blog({
    slug: 'nieuwjaarsborrel-organiseren', thema: 'events', app: '#gids-eventlocatie',
    titel: 'Nieuwjaarsborrel organiseren: datum, locatie en programma',
    kortetitel: 'Nieuwjaarsborrel organiseren',
    seo: 'Nieuwjaarsborrel organiseren: wanneer, waar en hoe (tips) | locaties.ai',
    omschrijving: 'Een nieuwjaarsborrel organiseren voor collega’s, klanten of je netwerk? Wanneer je hem houdt, hoe je een locatie kiest en hoe je de borrel leuk en kort houdt.',
    over: ['Nieuwjaarsborrel', 'Zakelijke borrel', 'Eventlocatie'],
    kort: 'Een nieuwjaarsborrel houd je meestal in de eerste helft van januari, vaak eind van de middag of vroeg in de avond. Kies een locatie waar mensen staand kunnen praten, dicht bij kantoor of het openbaar vervoer, met hapjes en ook alcoholvrije drankjes. Houd het programma kort: een welkom, een korte toespraak met een terugblik en een vooruitblik, en daarna vooral tijd om bij te praten. Nodig mensen in december al uit.',
    intro: 'Na de feestdagen is een nieuwjaarsborrel hét moment om collega’s, klanten en relaties weer te zien. Het hoeft niet groot te zijn om goed te zijn. Zo pak je het aan.',
    secties: [
      { kop: 'Wanneer houd je een nieuwjaarsborrel?', tekst: [
        'De meeste nieuwjaarsborrels zijn in de eerste twee of drie weken van januari. Veel mensen zijn de eerste werkdagen nog niet terug, dus de tweede week is vaak een veilige keuze. Een tijd aan het eind van de werkdag werkt goed: mensen komen direct van hun werk en zijn op tijd thuis.',
        'Omdat veel bedrijven in dezelfde weken een borrel houden, zijn locaties en data snel bezet. Nodig je gasten uit in december, liefst vóór de kerstvakantie.',
      ] },
      { kop: 'Een locatie kiezen', punten: [
        'Staand en informeel: een ruimte met statafels, bar en een plek voor een korte toespraak.',
        'Bereikbaar: dicht bij kantoor of een station, zodat mensen makkelijk aanschuiven.',
        'Warm: in januari wil je een ruimte die goed verwarmd is, met een garderobe.',
        'Niet te groot: een ruimte die net vol is voelt gezelliger dan een halflege zaal.',
      ], na: ['Zoek je een plek in een bepaalde stad? Bekijk bijvoorbeeld [locatie huren in Amsterdam](gids/locatie-huren-amsterdam/) of [Rotterdam](gids/locatie-huren-rotterdam/), of lees [eventlocatie huren](gids/eventlocatie-huren/).'] },
      { kop: 'Programma: kort en simpel', punten: [
        'Ontvangst met een drankje.',
        'Na een half uur tot een uur: een korte toespraak met een terugblik op het afgelopen jaar en een vooruitblik.',
        'Eventueel een toost of een kort moment om iemand te bedanken.',
        'Daarna vooral tijd om bij te praten.',
      ], na: ['Een kleine verrassing, zoals een muzikant, een fotohoek of een bijzondere hap, maakt de borrel net wat specialer zonder veel gedoe.'] },
      { kop: 'Eten en drinken', tekst: [
        'Zorg voor hapjes die je staand kunt eten, met vegetarische opties en iets voor mensen met een allergie. Bied een paar echte alcoholvrije keuzes aan, niet alleen water en fris: in januari drinken veel mensen bewust minder.',
      ] },
      { kop: 'Na afloop', tekst: [
        'Deel een paar foto’s en bedank gasten voor hun komst. Voor een klantenborrel is dat ook een mooi moment om alvast een afspraak voor het nieuwe jaar voor te stellen.',
      ] },
    ],
    faq: [
      ['Wanneer is een nieuwjaarsborrel?', 'Meestal in de eerste helft van januari, vaak in de tweede week, aan het eind van de werkdag.'],
      ['Hoe lang duurt een nieuwjaarsborrel?', 'Meestal twee tot drie uur. Langer is niet nodig: de meeste mensen komen om even bij te praten.'],
      ['Wanneer stuur je de uitnodiging voor een nieuwjaarsborrel?', 'In december, liefst voor de kerstvakantie, zodat mensen hem in hun agenda zetten voordat januari volloopt.'],
    ],
    verwant: ['eventlocatie-huren', 'bedrijfsfeest-organiseren-tips', 'draaiboek-evenement-maken'],
  }),
  blog({
    slug: 'draaiboek-evenement-maken', thema: 'events', app: '#gids-eventlocatie',
    titel: 'Draaiboek voor een evenement maken (met opzet om over te nemen)',
    kortetitel: 'Draaiboek voor een evenement',
    seo: 'Draaiboek evenement maken: opzet, voorbeeld-indeling en tips | locaties.ai',
    omschrijving: 'Hoe maak je een draaiboek voor een evenement, feest of congres? Wat erin staat, een indeling die je kunt overnemen en tips om op de dag zelf rustig te blijven.',
    over: ['Draaiboek', 'Evenement organiseren'],
    kort: 'Een draaiboek is het document waarin per minuut staat wat er op de dag van je evenement gebeurt, wie het doet en waar. Het bevat een contactlijst, een tijdschema van opbouw tot afbouw met per regel tijd, wat, wie en waar, plus de afspraken met locatie en leveranciers en een plan voor als er iets misgaat. Iedereen die meewerkt krijgt dezelfde versie.',
    intro: 'Op de dag zelf heb je geen tijd om na te denken. Een goed draaiboek doet dat voor je: iedereen weet wat hij moet doen, en jij kunt bijsturen in plaats van brandjes blussen.',
    secties: [
      { kop: 'Wat staat er in een draaiboek?', punten: [
        'Basisgegevens: naam, datum, adres van de locatie, aantal gasten.',
        'Contactlijst: telefoonnummers van jouw team, de contactpersoon van de locatie, catering, techniek, sprekers of artiesten en vervoer.',
        'Tijdschema: van de eerste levering tot de laatste die de deur dichtdoet.',
        'Plattegrond: waar staat wat, waar komen leveranciers binnen, waar zijn nooduitgangen.',
        'Afspraken: wat er met de locatie en leveranciers is afgesproken, met aantallen.',
        'Plan B: wat je doet bij regen, uitval van een spreker, een technisch probleem of een ongeluk.',
      ] },
      { kop: 'Een indeling die je kunt overnemen', tekst: ['Maak het tijdschema als tabel met vijf kolommen. Elke regel is één actie:'], punten: [
        'Tijd: wanneer het begint (en eventueel eindigt).',
        'Wat: de actie, zo concreet mogelijk, bijvoorbeeld “catering zet koffie klaar in de foyer”.',
        'Wie: één naam per regel, niet “iedereen”.',
        'Waar: de ruimte of plek.',
        'Opmerking: wat je nodig hebt, of waar je op moet letten.',
      ], na: ['Zet de regels op tijdsvolgorde en verdeel ze in blokken: opbouw, ontvangst, programma, afsluiting en afbouw.'] },
      { kop: 'Tips voor een draaiboek dat werkt', punten: [
        'Begin bij het eind: hoe laat moet de ruimte leeg zijn? Reken van daaruit terug.',
        'Plan buffers: elke opbouw duurt langer dan gedacht.',
        'Loop het draaiboek een week vooraf door met de locatie. Zij weten waar het vaak misgaat.',
        'Geef iedereen dezelfde, genummerde versie, en print er een paar.',
        'Wijs één persoon aan die op de dag beslist als er iets verandert.',
      ] },
      { kop: 'Voor elk soort evenement', tekst: [
        'Een draaiboek is handig voor een [congres](gids/congres-organiseren-stappenplan/), een [productlancering](gids/productlancering-organiseren/), een [bedrijfsfeest](gids/bedrijfsfeest-organiseren-tips/) en zelfs voor een [groot verjaardagsfeest](gids/verjaardag-vieren-zaal-huren/). Hoe groter het evenement, hoe gedetailleerder het schema.',
        'Organiseer je iets in de openbare ruimte of met veel bezoekers? Check dan ook of je [een evenementenvergunning nodig hebt](gids/evenementenvergunning-nodig/).',
      ] },
    ],
    faq: [
      ['Wat is een draaiboek?', 'Een document waarin per tijdstip staat wat er tijdens een evenement gebeurt, wie het doet en waar, met contactgegevens en afspraken.'],
      ['Wanneer begin je met een draaiboek?', 'Zodra de locatie en het programma vastliggen. Werk het bij tot een paar dagen voor het evenement en deel dan de definitieve versie.'],
      ['Wat is het verschil tussen een draaiboek en een planning?', 'Een planning beschrijft wat je in de weken en maanden voor het evenement regelt. Een draaiboek beschrijft wat er op de dag zelf gebeurt.'],
    ],
    verwant: ['eventlocatie-huren', 'congres-organiseren-stappenplan', 'evenementenvergunning-nodig'],
  }),
  blog({
    slug: 'evenementenvergunning-nodig', thema: 'events', app: '#gids-eventlocatie',
    titel: 'Heb je een evenementenvergunning nodig? Zo zit het',
    kortetitel: 'Evenementenvergunning nodig?',
    seo: 'Evenementenvergunning nodig? Vergunning of melding uitgelegd | locaties.ai',
    omschrijving: 'Wanneer heb je een evenementenvergunning nodig en wanneer is een melding genoeg? Uitleg over gemeente, APV, muziek, alcohol en eten, met bronnen.',
    over: ['Evenementenvergunning', 'APV', 'Evenement organiseren'],
    kort: 'Of je een evenementenvergunning nodig hebt, bepaalt je gemeente, in de APV (Algemene Plaatselijke Verordening) en andere lokale regels. Volgens Ondernemersplein is voor veel evenementen een melding genoeg en heb je alleen voor sommige een vergunning nodig. Een feest of meeting binnen in een locatie die daarvoor bedoeld is, valt vaak onder de vergunning van die locatie. Check het altijd op de website van je gemeente en vraag het de locatie.',
    intro: 'Vergunningen klinken ingewikkeld, maar voor de meeste events in een zaal hoef je zelf niets aan te vragen. Het wordt anders als je naar buiten gaat, veel bezoekers verwacht of iets doet wat de locatie normaal niet doet. Zo zoek je uit wat voor jou geldt.',
    secties: [
      { kop: 'Wie bepaalt het?', tekst: [
        'De gemeente. Elke gemeente heeft eigen regels, onder meer in de APV, een evenementenverordening of een festiviteitenregeling, en in het omgevingsplan. Ondernemersplein verwijst daarvoor naar de website van je gemeente en naar [lokaleregelgeving.overheid.nl](https://lokaleregelgeving.overheid.nl/), waar je de lokale regels kunt opzoeken.',
      ] },
      { kop: 'Vergunning of melding?', tekst: [
        'Ondernemersplein schrijft dat je voor sommige evenementen een evenementenvergunning nodig hebt, maar dat vaak een melding genoeg is. Bij een melding laat je de gemeente weten wat je van plan bent; bij een vergunning moet de gemeente eerst toestemming geven. Waar de grens ligt, bijvoorbeeld bij het aantal bezoekers, de eindtijd, versterkte muziek of het gebruik van de openbare weg, verschilt per gemeente.',
        'Vraag een vergunning ruim op tijd aan: de gemeente heeft tijd nodig om te beoordelen, en bij grote evenementen kijken ook brandweer en politie mee.',
      ] },
      { kop: 'Binnen in een locatie', tekst: [
        'Organiseer je een meeting, congres of feest in een zaal, restaurant of eventlocatie die daar gewoon voor bedoeld is? Dan heeft de locatie meestal zelf de nodige vergunningen. Vraag het altijd na, zeker als je iets bijzonders doet, zoals later doorgaan dan normaal, een groot podium bouwen of veel meer gasten ontvangen.',
      ] },
      { kop: 'Andere vergunningen en licenties', punten: [
        'Muziek: wie muziek draait voor publiek, heeft meestal een muzieklicentie nodig. Op [Mijnlicentie.nl](https://www.mijnlicentie.nl/) zie je welke. Een vaste locatie heeft vaak al een licentie.',
        'Alcohol: schenk je zelf alcohol in een ruimte zonder vergunning, dan heb je mogelijk een ontheffing van de gemeente nodig. Vraag het bij je gemeente.',
        'Eten: verkoop je eten of drinken, dan gelden er regels voor voedselveiligheid. Laat het bij voorkeur over aan een cateraar of de locatie.',
        'Buiten: een tent, podium of reclame in de openbare ruimte vraagt vaak om toestemming van de gemeente.',
      ] },
      { kop: 'Stappen om het uit te zoeken', punten: [
        'Vraag de locatie welke vergunningen zij hebben en wat wel en niet mag.',
        'Zoek op de website van je gemeente naar “evenement melden” of “evenementenvergunning”.',
        'Twijfel je? Bel of mail de gemeente met een korte beschrijving: datum, tijden, aantal gasten, muziek, eten en drinken, binnen of buiten.',
        'Zet de afspraken en eventuele vergunning in je [draaiboek](gids/draaiboek-evenement-maken/).',
      ] },
    ],
    faq: [
      ['Heb ik een vergunning nodig voor een feest in een zaal?', 'Meestal niet zelf: een zaal die voor feesten is bedoeld, heeft meestal de nodige vergunningen. Vraag het de locatie, zeker bij een late eindtijd of veel gasten.'],
      ['Wat is het verschil tussen een melding en een evenementenvergunning?', 'Bij een melding laat je de gemeente weten wat je van plan bent. Bij een vergunning moet de gemeente eerst toestemming geven. Welke van de twee nodig is, verschilt per gemeente.'],
      ['Waar vind ik de regels van mijn gemeente?', 'Op de website van je gemeente en op lokaleregelgeving.overheid.nl, waar de APV en andere lokale regels staan.'],
    ],
    bronnen: [B.evenement, B.lokaal, B.licentie],
    verwant: ['eventlocatie-huren', 'draaiboek-evenement-maken', 'feestlocatie-huren'],
  }),
  blog({
    slug: 'productlancering-organiseren', thema: 'events', app: '#gids-eventlocatie',
    titel: 'Productlancering organiseren: een launch event dat blijft hangen',
    kortetitel: 'Productlancering organiseren',
    seo: 'Productlancering organiseren: launch event, locatie en pers | locaties.ai',
    omschrijving: 'Een productlancering of launch event organiseren? Zo kies je doel, gasten en locatie, maak je het product beleefbaar en zorg je dat het verhaal na afloop doorgaat.',
    over: ['Productlancering', 'Launch event', 'Eventlocatie'],
    kort: 'Een productlancering organiseer je rond één doel: pers en content, verkoop, of klanten en partners enthousiast maken. Kies de gasten bij dat doel, een locatie die past bij het merk en ruimte geeft om het product te zien en te proberen, en een kort programma met één duidelijk onthulmoment. Zorg voor goede foto’s en video en plan de opvolging vooraf, zodat het verhaal na afloop doorgaat.',
    intro: 'Een nieuw product verdient een moment. Een goede lancering zorgt dat de juiste mensen het zien, ervaren en erover vertellen. Zo zet je er een neer.',
    secties: [
      { kop: 'Bepaal het doel', punten: [
        'Aandacht: pers, creators en social media. Dan draait alles om beeld en een sterk verhaal.',
        'Verkoop: bestaande klanten en dealers. Dan wil je ruimte voor gesprekken en bestellen ter plekke.',
        'Draagvlak: medewerkers en partners. Dan staat het waarom van het product centraal.',
      ] },
      { kop: 'Kies een locatie die het verhaal vertelt', tekst: [
        'De plek zegt iets over je product. Een rauwe loods past bij iets stoers, een lichte studio bij design, een bijzondere plek bij een premium merk. Let ook op het praktische:'
      ], punten: [
        'Ruimte om het product te laten zien en te laten proberen.',
        'Mooi licht voor foto’s en video, en een plek voor interviews.',
        'Techniek voor een presentatie of onthulling.',
        'Een goed bereikbare plek, zodat drukke gasten echt komen.',
      ], na: ['Voor een lancering in een stad met veel creatieve ruimtes, zie bijvoorbeeld [locatie huren in Eindhoven](gids/locatie-huren-eindhoven/) of [Rotterdam](gids/locatie-huren-rotterdam/). Wil je het product daarna ook verkopen? Overweeg een [pop-up winkel](gids/pop-up-winkel-huren/) die direct na de lancering opengaat.'] },
      { kop: 'Een programma met één hoogtepunt', punten: [
        'Ontvangst met iets wat al nieuwsgierig maakt.',
        'Een korte presentatie: waarom dit product, voor wie, en wat het anders maakt.',
        'Het onthulmoment.',
        'Tijd om het product te proberen en vragen te stellen.',
        'Iets om mee naar huis te nemen: een sample, een kaartje met een code of een persmap.',
      ] },
      { kop: 'Na de lancering', tekst: [
        'Stuur binnen een dag foto’s, een persbericht en een link naar meer informatie. Deel content van gasten en volg gesprekken op. Het event duurt een avond; het verhaal moet weken doorgaan.',
      ] },
      { kop: 'Planning', tekst: [
        'Begin een paar maanden vooraf met doel, gastenlijst en locatie. Stuur uitnodigingen een paar weken vooraf, en eerder voor pers en drukke gasten. Gebruik een [draaiboek](gids/draaiboek-evenement-maken/) voor de dag zelf.',
      ] },
    ],
    faq: [
      ['Wat is een launch event?', 'Een evenement waarmee een merk een nieuw product, dienst of collectie voor het eerst laat zien aan pers, klanten of partners.'],
      ['Hoe lang duurt een productlancering?', 'Meestal een paar uur. Een kort programma met één duidelijk hoogtepunt werkt beter dan een lange avond.'],
    ],
    verwant: ['eventlocatie-huren', 'draaiboek-evenement-maken', 'pop-up-winkel-huren'],
  }),

  // ---------------- FEESTEN ----------------
  blog({
    slug: 'zaal-huren-voor-feest', thema: 'feesten', app: '#gids-feestlocatie',
    titel: 'Zaal huren voor een feest: waar let je op?',
    kortetitel: 'Zaal huren voor een feest',
    seo: 'Zaal huren voor een feest: capaciteit, kosten en vragen | locaties.ai',
    omschrijving: 'Een zaal huren voor een feest, bruiloft, jubileum of verjaardag? Waar je op let bij capaciteit, eindtijd, catering, muziek en prijs, plus de vragen voor je boekt.',
    over: ['Feestzaal', 'Zaal huren', 'Feestlocatie'],
    kort: 'Bij het huren van een feestzaal let je op vijf dingen: past je groep erin met ruimte om te eten, praten en dansen; hoe laat moet het feest stoppen en hoe hard mag de muziek; mag je eigen catering, drank of DJ meenemen; wat zit er in de prijs en is er een minimale besteding; en hoe is de zaal bereikbaar. Vraag een offerte op met dezelfde gegevens bij een paar zalen, zodat je eerlijk kunt vergelijken.',
    intro: 'De zaal bepaalt voor een groot deel hoe je feest voelt. Te groot voelt leeg, te klein voelt benauwd, en een te vroege eindtijd haalt de vaart eruit. Met deze punten kies je goed.',
    secties: [
      { kop: '1. Hoeveel ruimte heb je nodig?', tekst: [
        'Tel niet alleen gasten, maar kijk wat ze gaan doen. Een staande receptie past in een kleinere ruimte dan een zittend diner met dansvloer. Vraag de capaciteit voor jouw opzet en kijk of er plek is voor een bar, een buffet, een DJ of band en een garderobe.',
      ] },
      { kop: '2. Eindtijd en geluid', tekst: [
        'Vraag hoe laat de muziek uit moet en hoe laat de zaal leeg moet zijn. In woonwijken gelden vaak strengere regels. Zit de zaal in een gebouw met buren, vraag dan of er een geluidsbegrenzer is.',
      ] },
      { kop: '3. Catering, drank en muziek', punten: [
        'Mag je een eigen cateraar meenemen, of werkt de zaal met een vaste partij?',
        'Mag je eigen drank meenemen, en zo ja, tegen welke vergoeding?',
        'Is er een geluidsinstallatie, of neem je zelf een DJ of band mee?',
        'Mag je eigen taart of hapjes meebrengen?',
      ] },
      { kop: '4. Prijs: wat zit erin?', tekst: [
        'Zalen rekenen op verschillende manieren: een vaste zaalhuur, een arrangement per persoon, een minimale besteding aan eten en drinken, of een combinatie. Vraag precies wat erin zit, zoals personeel, aankleding, schoonmaak en garderobe, en of prijzen inclusief of exclusief btw zijn. Meer in [wat kost een locatie huren?](gids/wat-kost-een-locatie-huren/).',
      ] },
      { kop: '5. Bereikbaarheid', tekst: [
        'Kunnen gasten met het openbaar vervoer komen, en is er parkeerruimte? Na een feest wil je dat iedereen veilig thuiskomt: denk aan taxi’s of een pendelbus als de zaal afgelegen ligt.',
      ] },
      { kop: 'Vragen voor je boekt', punten: [
        'Is de zaal op mijn datum vrij, en hoe lang houdt u een optie vast?',
        'Hoe laat kunnen we opbouwen en hoe laat moeten we weg zijn?',
        'Wat gebeurt er als er minder of meer gasten komen dan gepland?',
        'Wat zijn de annuleringsvoorwaarden?',
        'Zijn er nog andere feesten in het gebouw op dezelfde avond?',
        'Is de zaal toegankelijk voor gasten die slecht ter been zijn?',
      ], na: ['Organiseer je een verjaardag of jubileum? Lees ook [verjaardag vieren met een zaal](gids/verjaardag-vieren-zaal-huren/) en [jubileumfeest organiseren](gids/jubileumfeest-organiseren/).'] },
    ],
    faq: [
      ['Wat is een minimale besteding?', 'Een afspraak waarbij je geen of weinig zaalhuur betaalt, maar wel minimaal een bepaald bedrag aan eten en drinken besteedt. Kom je daaronder, dan betaal je het verschil.'],
      ['Hoe ver van tevoren huur je een zaal voor een feest?', 'Voor populaire zaterdagen en december liefst een paar maanden of eerder. Voor een doordeweekse avond lukt het vaak sneller.'],
      ['Mag ik mijn eigen drank meenemen in een feestzaal?', 'Dat verschilt per zaal. Sommige zalen staan het toe tegen een vergoeding per fles (kurkengeld), andere niet. Vraag het voordat je boekt.'],
    ],
    verwant: ['feestlocatie-huren', 'verjaardag-vieren-zaal-huren', 'offerte-locatie-vergelijken'],
  }),
  blog({
    slug: 'verjaardag-vieren-zaal-huren', thema: 'feesten', app: '#gids-verjaardagslocatie',
    titel: 'Verjaardag vieren met veel gasten: zaal of locatie huren',
    kortetitel: 'Verjaardag vieren: zaal huren',
    seo: 'Verjaardag vieren met veel gasten: zaal huren voor je 18e, 30e of 50e | locaties.ai',
    omschrijving: 'Een groot verjaardagsfeest geven voor je 18e, 30e, 40e, 50e of 60e? Welke soort locatie past, hoe je de avond indeelt en wat je regelt voor je boekt.',
    over: ['Verjaardagsfeest', 'Zaal huren', 'Verjaardagslocatie'],
    kort: 'Voor een verjaardagsfeest met veel gasten huur je een zaal, een afgehuurd deel van een café of restaurant, of een bijzondere plek zoals een boot, loods of tuin. Kies de plek op het aantal gasten, de sfeer die je wilt (borrel, diner of dansen), de eindtijd en wat er bij de prijs zit. Nodig gasten zes tot acht weken vooraf uit en boek de locatie eerder, zeker voor een zaterdag.',
    intro: 'Een ronde verjaardag of gewoon een groot feest: als de woonkamer te klein wordt, is een zaal of bijzondere locatie de oplossing. Dan hoef je niet op te ruimen en kun je zelf genieten.',
    secties: [
      { kop: 'Welke soort plek past bij jouw feest?', punten: [
        'Afgehuurd café of restaurant: makkelijk en gezellig, met eten en drinken geregeld.',
        'Feestzaal: veel ruimte, vaak met dansvloer en geluid.',
        'Bijzondere plek: een boot, loods, kas, boerderij of tuin. Meer sfeer, soms meer zelf regelen.',
        'Studio of galerie: licht en leeg, ideaal als je zelf wilt aankleden.',
      ] },
      { kop: 'Feest per leeftijd', tekst: ['Elke leeftijd vraagt iets anders van een locatie:'], punten: [
        '18e: een plek waar het laat mag worden en de muziek hard mag. Vraag naar regels rond alcohol en leeftijd.',
        '30e of 40e: vaak een borrel of diner met daarna een dansvloer, met vrienden en familie door elkaar.',
        '50e of 60e: vaak een diner of buffet met toespraken, een plek om te zitten en goede bereikbaarheid voor alle generaties.',
      ] },
      { kop: 'Een avond die loopt', punten: [
        'Ontvangst met een drankje.',
        'Eten: buffet, walking dinner of hapjes, afhankelijk van hoe lang je feest duurt.',
        'Een moment voor toespraken of een verrassing, liefst vroeg op de avond.',
        'Daarna muziek en dansen, of gewoon doorpraten.',
      ] },
      { kop: 'Wat regel je voor je boekt?', punten: [
        'Een gastenlijst, zodat je weet hoeveel plek je nodig hebt.',
        'Je budget, en of je per persoon of in één bedrag wilt rekenen.',
        'Wat je zelf wilt meenemen: taart, muziek, versiering.',
        'Hoe gasten thuiskomen, zeker als de plek afgelegen ligt.',
      ], na: ['Alle vragen om aan een zaal te stellen staan in [zaal huren voor een feest](gids/zaal-huren-voor-feest/). Wil je prijzen eerlijk vergelijken? Lees [offertes van locaties vergelijken](gids/offerte-locatie-vergelijken/).'] },
    ],
    faq: [
      ['Wanneer nodig je gasten uit voor een verjaardagsfeest?', 'Voor een groot feest zes tot acht weken vooraf. Rond de feestdagen of in de zomervakantie liefst eerder.'],
      ['Wat voor locatie huur je voor een 50e verjaardag?', 'Vaak een zaal, restaurant of bijzondere plek waar gasten kunnen zitten en eten, met ruimte voor toespraken en eventueel een dansvloer. Let op bereikbaarheid voor alle generaties.'],
    ],
    verwant: ['verjaardagslocatie-huren', 'zaal-huren-voor-feest', 'feestlocatie-huren'],
  }),
  blog({
    slug: 'jubileumfeest-organiseren', thema: 'feesten', app: '#gids-feestlocatie',
    titel: 'Jubileumfeest organiseren voor je bedrijf of medewerker',
    kortetitel: 'Jubileumfeest organiseren',
    seo: 'Jubileumfeest organiseren: bedrijfsjubileum of 25-jarig jubileum | locaties.ai',
    omschrijving: 'Een bedrijfsjubileum of het jubileum van een medewerker vieren? Ideeën voor de opzet, de locatie, een terugblik en hoe je gasten echt betrekt.',
    over: ['Jubileum', 'Bedrijfsjubileum', 'Feestlocatie'],
    kort: 'Een jubileumfeest organiseer je rond een verhaal: wat vier je, en wie heeft het mogelijk gemaakt? Voor een bedrijfsjubileum nodig je vaak medewerkers, klanten en partners uit; voor een medewerker vooral collega’s en familie. Kies een locatie die bij het verhaal past, plan een korte terugblik met beeld en een toespraak, en laat ruimte voor ontmoeting. Begin bij een groot bedrijfsjubileum een half jaar vooraf.',
    intro: 'Een jubileum vier je niet elk jaar. Dat maakt het een kans om stil te staan bij wat er is bereikt en om de mensen te bedanken die het mogelijk maakten.',
    secties: [
      { kop: 'Bedrijfsjubileum of jubileum van een medewerker?', tekst: [
        'Bij een bedrijfsjubileum (bijvoorbeeld 10, 25 of 50 jaar) vier je de geschiedenis van het bedrijf, vaak met medewerkers, klanten en partners. Bij het jubileum van een medewerker staat één persoon centraal, met collega’s en soms familie. Het doel bepaalt de gastenlijst, de toon en de plek.',
      ] },
      { kop: 'Ideeën voor de opzet', punten: [
        'Een terugblik met oude foto’s, video’s of verhalen van mensen van het eerste uur.',
        'Een tijdlijn of expositie die gasten tijdens de borrel kunnen bekijken.',
        'Een korte toespraak van de directie of een collega, met humor en concrete herinneringen.',
        'Een vooruitblik: waar gaat het bedrijf de komende jaren heen?',
        'Iets blijvends: een boekje, een foto-wand of een cadeau voor iedereen.',
      ] },
      { kop: 'Een locatie die past', tekst: [
        'Kies een plek die bij jullie verhaal past: de plek waar het bedrijf begon, een locatie in de stad waar je groot bent geworden, of juist iets heel anders om te laten zien dat je vooruitkijkt. Let op capaciteit voor jouw opzet, ruimte voor een presentatie met beeld, en goede bereikbaarheid voor gasten van buiten.',
        'Lees [feestlocatie huren](gids/feestlocatie-huren/) of [zaal huren voor een feest](gids/zaal-huren-voor-feest/) voor de vragen die je stelt.',
      ] },
      { kop: 'Planning', punten: [
        'Zes maanden vooraf: doel, budget, datum en locatie.',
        'Drie maanden vooraf: programma, beeldmateriaal verzamelen, uitnodigingen.',
        'Laatste weken: [draaiboek](gids/draaiboek-evenement-maken/), techniek testen, toespraken oefenen.',
      ] },
    ],
    faq: [
      ['Wanneer vier je een bedrijfsjubileum?', 'Rond de oprichtingsdatum, of op een moment in het jubileumjaar dat beter uitkomt, bijvoorbeeld buiten de vakanties en drukke periodes.'],
      ['Wie nodig je uit voor een bedrijfsjubileum?', 'Meestal medewerkers en hun partners, vaste klanten, partners en mensen die belangrijk waren voor de geschiedenis van het bedrijf, zoals oud-medewerkers.'],
    ],
    verwant: ['feestlocatie-huren', 'bedrijfsfeest-organiseren-tips', 'zaal-huren-voor-feest'],
  }),

  // ---------------- PRAKTISCH ----------------
  blog({
    slug: 'wat-kost-een-locatie-huren', thema: 'praktisch', app: '#zoeken',
    titel: 'Wat kost een locatie huren? Zo werken de prijzen',
    kortetitel: 'Wat kost een locatie huren?',
    seo: 'Wat kost een locatie of zaal huren? Prijsmodellen uitgelegd | locaties.ai',
    omschrijving: 'Wat kost een vergaderzaal, feestzaal of eventlocatie huren? Uitleg over zaalhuur, arrangementen per persoon, minimale besteding, btw en verborgen kosten.',
    over: ['Zaalhuur', 'Locatie huren', 'Kosten evenement'],
    kort: 'Er is geen vaste prijs voor een locatie: die hangt af van de stad, de ruimte, de dag, het seizoen en wat erbij zit. Locaties rekenen meestal op een van vier manieren: vaste zaalhuur per dagdeel of dag, een arrangement per persoon (bijvoorbeeld een vergaderarrangement met koffie en lunch), een minimale besteding aan eten en drinken, of een combinatie. Vraag altijd wat er in de prijs zit en of die inclusief of exclusief btw is.',
    intro: 'Twee offertes voor dezelfde avond kunnen ver uit elkaar liggen, terwijl je uiteindelijk ongeveer hetzelfde betaalt. Dat komt doordat locaties op verschillende manieren rekenen. Als je de prijsmodellen kent, vergelijk je eerlijk.',
    secties: [
      { kop: 'De vier prijsmodellen', punten: [
        'Zaalhuur: een vast bedrag per dagdeel, dag of avond. Eten, drinken en techniek komen er los bij.',
        'Arrangement per persoon: een vast bedrag per deelnemer, bijvoorbeeld een vergaderarrangement met zaal, koffie, thee en lunch, of een feestarrangement met drank en hapjes.',
        'Minimale besteding: geen of lage zaalhuur, maar je besteedt minimaal een afgesproken bedrag aan eten en drinken.',
        'Combinatie: bijvoorbeeld een lage zaalhuur plus een arrangement per persoon.',
      ] },
      { kop: 'Waar hangt de prijs van af?', punten: [
        'Stad en ligging: centraal in een grote stad is vaak duurder.',
        'Dag en tijd: vrijdag en zaterdag en avonden zijn vaak duurder dan doordeweeks overdag.',
        'Seizoen: december en het voorjaar zijn drukke periodes.',
        'Grootte en exclusiviteit: de hele locatie afhuren kost meer dan één zaal.',
        'Service: personeel, techniek met technicus, aankleding en schoonmaak.',
      ] },
      { kop: 'Kosten die je makkelijk vergeet', punten: [
        'Techniek: beamer, microfoons, geluid, en een technicus.',
        'Extra uren: opbouwen, afbouwen of later doorgaan dan gepland.',
        'Garderobe, beveiliging en schoonmaak.',
        'Kurkengeld als je eigen drank meeneemt.',
        'Aankleding en bloemen.',
        'Toeslagen voor dieetwensen of een kleiner aantal gasten dan afgesproken.',
      ] },
      { kop: 'Btw: inclusief of exclusief?', tekst: [
        'Zakelijke offertes staan vaak exclusief btw, offertes voor particulieren meestal inclusief. Voor eten, drank en zaalhuur kunnen verschillende btw-tarieven gelden: zo valt het verkopen van voedingsmiddelen in de horeca volgens de Belastingdienst onder het tarief van 9%, terwijl voor alcohol het algemene tarief geldt. Vraag de locatie daarom om een offerte waarin de btw per onderdeel zichtbaar is.',
      ] },
      { kop: 'Zo vergelijk je eerlijk', tekst: [
        'Vraag bij elke locatie een offerte op voor precies hetzelfde: datum, tijden, aantal gasten, opstelling, eten en drinken en techniek. Reken alles om naar een totaalprijs en een prijs per persoon. Hoe je dat aanpakt, lees je in [offertes van locaties vergelijken](gids/offerte-locatie-vergelijken/).',
        'Een pop-up winkel huren werkt weer anders; daarvoor is er [wat kost een pop-up winkel?](gids/pop-up-winkel-kosten/).',
      ] },
    ],
    faq: [
      ['Wat is een vergaderarrangement?', 'Een prijs per persoon voor een vergaderdag of dagdeel, waarin meestal de zaal, koffie en thee en vaak de lunch zitten. Wat er precies in zit, verschilt per locatie.'],
      ['Is zaalhuur inclusief btw?', 'Dat verschilt. Zakelijke offertes staan vaak exclusief btw, offertes voor particulieren meestal inclusief. Vraag het altijd na.'],
      ['Waarom vragen locaties een minimale besteding?', 'Omdat ze hun inkomsten vooral uit eten en drinken halen. Met een minimale besteding betaal je weinig of geen zaalhuur, zolang je genoeg besteedt.'],
    ],
    bronnen: [B.btw9],
    verwant: ['offerte-locatie-vergelijken', 'zaal-huren-voor-feest', 'vergaderlocatie-huren'],
  }),
  blog({
    slug: 'offerte-locatie-vergelijken', thema: 'praktisch', app: '#zoeken',
    titel: 'Offertes van locaties vergelijken: zo kies je eerlijk',
    kortetitel: 'Offertes van locaties vergelijken',
    seo: 'Offerte locatie aanvragen en vergelijken: wat vraag je, waar let je op | locaties.ai',
    omschrijving: 'Een offerte aanvragen bij een vergader-, feest- of eventlocatie? Welke gegevens je meestuurt, hoe je offertes eerlijk vergelijkt en waar je op let voor je tekent.',
    over: ['Offerte', 'Locatie huren'],
    kort: 'Vraag bij elke locatie een offerte op met precies dezelfde gegevens: datum en eventuele reservedatum, begin- en eindtijd, aantal gasten, opstelling, eten en drinken, techniek en budget. Zet de offertes daarna naast elkaar, reken alles om naar een totaalprijs inclusief btw en een prijs per persoon, en vergelijk ook wat erin zit, de annuleringsvoorwaarden en hoe lang een optie geldig is.',
    intro: 'Hoe beter je aanvraag, hoe beter de offerte. En hoe beter je offertes vergelijkt, hoe kleiner de kans op verrassingen achteraf. Zo pak je beide aan.',
    secties: [
      { kop: 'Wat zet je in je aanvraag?', punten: [
        'Soort bijeenkomst: meeting, congres, borrel, feest, diner.',
        'Datum, en of je flexibel bent.',
        'Begin- en eindtijd, inclusief opbouw en afbouw.',
        'Aantal gasten, en hoe zeker dat aantal is.',
        'Opstelling: zie [vergaderopstellingen](gids/vergaderopstellingen/).',
        'Eten en drinken, met dieetwensen.',
        'Techniek die je nodig hebt.',
        'Je budget, of een bandbreedte.',
      ], na: ['Op locaties.ai vraag je per locatie een offerte aan met deze gegevens, zodat elke locatie dezelfde informatie krijgt.'] },
      { kop: 'Offertes naast elkaar zetten', tekst: ['Maak een simpel overzicht met per locatie:'], punten: [
        'Totaalprijs inclusief btw.',
        'Prijs per persoon.',
        'Wat erin zit: zaal, eten, drinken, techniek, personeel, schoonmaak.',
        'Wat er nog bij kan komen: extra uren, kurkengeld, toeslagen.',
        'Annuleringsvoorwaarden en tot wanneer je het aantal gasten kunt aanpassen.',
        'Hoe lang de optie geldig is.',
      ], na: ['Lees [wat kost een locatie huren?](gids/wat-kost-een-locatie-huren/) als je wilt weten hoe locaties hun prijs opbouwen.'] },
      { kop: 'Opties: houd je kansen open', tekst: [
        'Veel locaties zetten een datum een tijd voor je vast zonder dat je meteen betaalt. Dat heet een optie. Vraag hoe lang de optie geldt en wat er gebeurt als iemand anders dezelfde datum wil. Laat een optie die je niet gebruikt op tijd vervallen: dat is netjes naar de locatie.',
      ] },
      { kop: 'Voor je tekent', punten: [
        'Bezoek de locatie als het kan, liefst op een vergelijkbaar tijdstip.',
        'Vraag of er op dezelfde dag andere groepen zijn.',
        'Laat afspraken die mondeling gemaakt zijn in de offerte of bevestiging zetten.',
        'Check tot wanneer je kunt annuleren of het aantal gasten kunt wijzigen zonder kosten.',
      ] },
    ],
    faq: [
      ['Hoeveel offertes vraag je op?', 'Meestal twee tot vier. Genoeg om te vergelijken, maar niet zo veel dat je overzicht verliest.'],
      ['Wat is een optie bij een locatie?', 'Een tijdelijke reservering van een datum zonder dat je meteen vastzit. De locatie houdt de datum een afgesproken tijd voor je vrij.'],
    ],
    verwant: ['wat-kost-een-locatie-huren', 'checklist-vergaderlocatie-kiezen', 'zaal-huren-voor-feest'],
  }),
];
