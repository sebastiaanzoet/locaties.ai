// Inhoud van de gidspagina's en blogs. Pas hier tekst aan en draai daarna: node scripts/build-gidsen.mjs
// Elke pagina: slug, titel (h1), seo (title-tag), omschrijving (meta description), intro, secties [{kop, tekst[]}], faq [[vraag, antwoord]], app (link in de app), soort.

export const STEDEN = [
  {
    slug: 'locatie-huren-amsterdam', soort: 'stad', app: '#gids-amsterdam', naam: 'Amsterdam',
    titel: 'Locatie huren in Amsterdam',
    seo: 'Locatie huren in Amsterdam: tips en plekken voor je event | locaties.ai',
    omschrijving: 'Een vergaderzaal, feestlocatie of pop-up in Amsterdam huren? Lees waar je op let, welke buurten bij je plan passen en vind direct een plek.',
    intro: 'In Amsterdam zit alles dicht op elkaar: grachtenpanden, oude fabriekshallen, studio’s met veel daglicht en zalen met uitzicht over het IJ. Dat maakt de stad heerlijk voor gasten, maar ook druk. Met een goed plan vind je een plek die past bij je groep én bij je budget.',
    secties: [
      { kop: 'Welke plek past bij jouw plan?', tekst: [
        'Voor een meeting of heidag werkt een kleinere zaal in een rustig deel van de stad vaak beter dan een plek midden in het centrum. Je groep is sneller binnen en er is minder afleiding.',
        'Organiseer je een event, lancering of feest? Kijk dan naar Amsterdam-Noord en de havengebieden. Daar vind je grote, rauwe ruimtes die je zelf kunt aankleden, vaak met een pont of metro om de hoek.',
        'Voor een pop-up shop draait alles om aanloop. Een plek in een winkelstraat met veel voetgangers levert meer op dan een grotere ruimte op een stille plek.' ] },
      { kop: 'Bereikbaarheid en parkeren', tekst: [
        'Parkeren in Amsterdam is duur en schaars. Kies daarom bij voorkeur een locatie dicht bij een trein-, metro- of tramhalte en zet de reisinformatie duidelijk in je uitnodiging.',
        'Komen er gasten met de auto? Vraag de locatie naar een parkeergarage in de buurt en of je vooraf plekken kunt reserveren.' ] },
      { kop: 'Praktische tips', tekst: [
        'Vraag naar geluidsregels en eindtijden: in woonbuurten moet het vaak vroeg stil zijn.',
        'Plan tijd voor laden en lossen. Smalle straten en venstertijden voor leveranciers maken opbouwen soms lastig.',
        'Boek op tijd. Populaire plekken zijn in het voorjaar en rond de feestdagen snel vol.' ] },
    ],
    faq: [
      ['Hoe ver van tevoren boek ik een locatie in Amsterdam?', 'Voor grote events en populaire data, zoals december, is een paar maanden vooruit verstandig. Voor een kleine meeting lukt het vaak binnen een paar weken.'],
      ['Waar vind ik een grote, industriële ruimte?', 'Kijk in Amsterdam-Noord en de oude havengebieden. Daar zitten veel voormalige fabrieks- en scheepshallen die als eventlocatie worden verhuurd.'],
    ],
  },
  {
    slug: 'locatie-huren-rotterdam', soort: 'stad', app: '#gids-rotterdam', naam: 'Rotterdam',
    titel: 'Locatie huren in Rotterdam',
    seo: 'Locatie huren in Rotterdam: loodsen, pakhuizen en zalen | locaties.ai',
    omschrijving: 'Op zoek naar een eventlocatie, vergaderruimte of pop-up in Rotterdam? Tips over havenloodsen, bereikbaarheid en wat je vraagt voordat je boekt.',
    intro: 'Rotterdam is ruim, modern en een beetje rauw. Je vindt er havenloodsen, pakhuizen en strakke zalen met uitzicht over de Maas. Ideaal als je event mag opvallen.',
    secties: [
      { kop: 'Grote ruimtes met karakter', tekst: [
        'Veel locaties in Rotterdam zijn voormalige haven- en bedrijfsgebouwen. Ze zijn groot en flexibel, dus je kunt er alles kwijt: van een congres met beursvloer tot een feest met podium.',
        'Let bij grote hallen op verwarming, akoestiek en verlichting. Wat overdag mooi industrieel oogt, kan ’s avonds koud en galmend zijn zonder goede aankleding.' ] },
      { kop: 'Aan het water', tekst: [
        'Een plek aan het water geeft je event meteen sfeer. Denk na over vervoer: sommige locaties zijn het makkelijkst bereikbaar met een watertaxi of pont, wat ook een leuk extraatje voor gasten is.' ] },
      { kop: 'Pop-up in Rotterdam', tekst: [
        'Voor een pop-up shop let je op zichtbaarheid vanaf de straat en het aantal voetgangers. Vraag of je de etalage mag bestickeren en of er een korte huurperiode mogelijk is.' ] },
    ],
    faq: [
      ['Is een havenloods geschikt voor een kleine groep?', 'Vaak wel, als de ruimte op te delen is of als de locatie een kleinere zaal heeft. Vraag naar de mogelijkheden voor een intiemere opstelling.'],
      ['Hoe komen gasten zonder auto bij locaties aan het water?', 'Met openbaar vervoer, de fiets of een watertaxi. Vraag de locatie om een routebeschrijving die je in je uitnodiging kunt zetten.'],
    ],
  },
  {
    slug: 'locatie-huren-utrecht', soort: 'stad', app: '#gids-utrecht', naam: 'Utrecht',
    titel: 'Locatie huren in Utrecht',
    seo: 'Locatie huren in Utrecht: centraal vergaderen en heidagen | locaties.ai',
    omschrijving: 'Een vergaderlocatie of heidag in of rond Utrecht? Centraal voor iedereen, met landgoederen en groene plekken vlakbij. Tips en locaties.',
    intro: 'Utrecht ligt midden in het land. Komt je team uit verschillende steden, dan is dit vaak de eerlijkste keuze. En rond de stad vind je landgoederen en bosrijke plekken voor een heidag of training.',
    secties: [
      { kop: 'Centraal en goed bereikbaar', tekst: [
        'Met de trein ben je vanuit grote delen van Nederland snel in Utrecht. Een locatie op loopafstand van een station maakt het je gasten makkelijk.',
        'Komen de meeste mensen met de auto? Dan is een plek aan de rand van de stad of net daarbuiten vaak handiger, met eigen parkeerplaatsen.' ] },
      { kop: 'Heidag in het groen', tekst: [
        'Voor een heidag of strategiesessie is een landgoed of villa buiten de stad vaak rustiger en betaalbaarder dan een zaal in het centrum. Even naar buiten tussen de sessies helpt om scherp te blijven.' ] },
      { kop: 'Waar let je op?', tekst: [
        'Vraag naar een dagarrangement met koffie, lunch en materialen.',
        'Check of er losse ruimtes zijn voor break-outs.',
        'Vraag naar daglicht: een zaal zonder ramen maakt een lange dag zwaar.' ] },
    ],
    faq: [
      ['Waarom vergaderen in Utrecht?', 'Omdat het voor de meeste mensen in Nederland goed bereikbaar is, met de trein en met de auto.'],
      ['Is een landgoed duur?', 'Niet per se. Buiten de stad zijn de prijzen vaak lager dan in het centrum, zeker doordeweeks. Vraag naar een dagarrangement.'],
    ],
  },
  {
    slug: 'locatie-huren-den-haag', soort: 'stad', app: '#gids-den-haag', naam: 'Den Haag',
    titel: 'Locatie huren in Den Haag',
    seo: 'Locatie huren in Den Haag: congres, zakelijk en aan zee | locaties.ai',
    omschrijving: 'Een congreslocatie, zakelijke bijeenkomst of diner in Den Haag? Tips over statige panden, locaties aan zee en wat je vraagt voordat je boekt.',
    intro: 'Den Haag combineert statige panden met strand en duinen. Een sterke stad voor congressen, zakelijke bijeenkomsten en etentjes met een chique randje.',
    secties: [
      { kop: 'Zakelijk en representatief', tekst: [
        'Veel locaties in Den Haag zijn ingericht op zakelijke bijeenkomsten, met vaste techniek en ervaring met internationale gasten. Vraag precies wat er bij de prijs zit, zoals een technicus of tolkapparatuur.' ] },
      { kop: 'Aan de kust', tekst: [
        'Een locatie bij de kust geeft je event een eigen sfeer: een meeting met zeezicht of een borrel bij zonsondergang. Houd wel rekening met het weer en zorg voor een plan voor binnen.' ] },
      { kop: 'Slim combineren', tekst: [
        'Combineer een meeting met een diner op dezelfde plek. Dat scheelt reistijd en houdt de energie erin.' ] },
    ],
    faq: [
      ['Kan ik in Den Haag een congres met internationale gasten organiseren?', 'Ja, veel locaties zijn daarop ingericht. Vraag naar tolkapparatuur, vertaalde bewegwijzering en hotels in de buurt.'],
      ['Wat als het slecht weer is bij een locatie aan zee?', 'Kies een plek met een binnenruimte die groot genoeg is voor je hele groep, zodat je altijd kunt uitwijken.'],
    ],
  },
  {
    slug: 'locatie-huren-eindhoven', soort: 'stad', app: '#gids-eindhoven', naam: 'Eindhoven',
    titel: 'Locatie huren in Eindhoven',
    seo: 'Locatie huren in Eindhoven: industrieel, creatief en tech | locaties.ai',
    omschrijving: 'Een productlancering, event of meeting in Eindhoven? Ontdek industriële en creatieve locaties en lees waar je op let bij techniek en stroom.',
    intro: 'Eindhoven draait om design en techniek. Je vindt er industriële gebouwen, creatieve studio’s en plekken die zich goed lenen voor lanceringen en demo’s.',
    secties: [
      { kop: 'Voor lanceringen en demo’s', tekst: [
        'Een industriële ruimte geeft je product een sterk decor. Vraag naar de mogelijkheden voor podium, licht en geluid, en of je zelf leveranciers mag meenemen.' ] },
      { kop: 'Techniek en stroom', tekst: [
        'Neem je veel apparatuur mee? Vraag hoeveel stroom er beschikbaar is en hoe sterk de wifi is als honderden mensen tegelijk online gaan.' ] },
      { kop: 'Overnachten', tekst: [
        'Rond grote evenementen in de stad zijn hotels snel vol. Komen er gasten van ver, regel overnachtingen dan op tijd.' ] },
    ],
    faq: [
      ['Welke locatie past bij een productlancering?', 'Een ruimte met hoge plafonds, goede verlichting en een plek voor een podium of demo-tafels. Industriële gebouwen zijn daar vaak ideaal voor.'],
      ['Waar let ik op bij techniek?', 'Stroomcapaciteit, wifi voor veel gebruikers, en of er een technicus aanwezig is tijdens je event.'],
    ],
  },
];

export const SOORTEN = [
  {
    slug: 'vergaderlocatie-huren', soort: 'ruimte', app: '#gids-vergaderlocatie', naam: 'Vergaderlocatie',
    titel: 'Vergaderlocatie huren',
    seo: 'Vergaderlocatie huren: zo kies je de juiste ruimte | locaties.ai',
    omschrijving: 'Een vergaderlocatie huren voor een meeting, training of heidag? Lees welke opstelling past, wat je vraagt over faciliteiten en vind direct een ruimte.',
    intro: 'Een goede vergaderlocatie is rustig, licht en heeft alles klaarstaan: scherm, wifi en koffie. Dan begin je meteen, in plaats van eerst kabels te zoeken.',
    secties: [
      { kop: 'Kies de juiste opstelling', tekst: [
        'Carré of U-vorm: fijn als iedereen met elkaar praat, tot ongeveer 25 personen.',
        'Theater: rijen stoelen voor presentaties aan een grotere groep.',
        'Schoolopstelling: tafels in rijen, handig als mensen moeten schrijven of op een laptop werken.',
        'Cabaret: ronde tafels, ideaal voor workshops waarin je in groepjes werkt.' ] },
      { kop: 'Wat moet er klaarstaan?', tekst: [
        'Een scherm of beamer met de juiste aansluitingen, snelle wifi, een whiteboard of flip-over en genoeg stopcontacten. Vraag ook of er een plek is om even apart te bellen.' ] },
      { kop: 'Daglicht en pauzes', tekst: [
        'Daglicht en frisse lucht houden mensen scherper dan een zaal zonder ramen. Plan korte pauzes en kies een plek waar je even naar buiten kunt.' ] },
    ],
    faq: [
      ['Wat is een dagarrangement?', 'Een vaste prijs per persoon met zaalhuur, koffie, thee, lunch en vaak materialen. Meestal voordeliger dan alles los.'],
      ['Hoeveel ruimte heb ik nodig?', 'Dat hangt af van de opstelling. Kijk bij elke locatie naar de capaciteit per opstelling, niet alleen naar het maximum.'],
    ],
  },
  {
    slug: 'congreslocatie-huren', soort: 'ruimte', app: '#gids-congreslocatie', naam: 'Congreslocatie',
    titel: 'Congreslocatie huren',
    seo: 'Congreslocatie huren: checklist voor een soepel congres | locaties.ai',
    omschrijving: 'Een congres organiseren? Zo kies je een congreslocatie met plenaire zaal, break-outs, catering en goede bereikbaarheid. Met handige checklist.',
    intro: 'Bij een congres draait alles om logistiek: één grote zaal, ruimte voor break-outs en een plek voor lunch en netwerkborrel. Als dat klopt, kunnen je gasten zich op de inhoud richten.',
    secties: [
      { kop: 'De ruimtes die je nodig hebt', tekst: [
        'Een plenaire zaal in theateropstelling voor de opening en keynotes.',
        'Losse zalen voor workshops of parallelle sessies.',
        'Een foyer of open ruimte voor registratie, pauzes en de borrel.' ] },
      { kop: 'Techniek', tekst: [
        'Vraag of geluid, licht, schermen en een technicus bij de prijs zitten. Wil je sessies streamen of opnemen, vraag dan naar de mogelijkheden en de internetverbinding.' ] },
      { kop: 'Bereikbaarheid', tekst: [
        'Een goede verbinding met het openbaar vervoer is belangrijk bij grote groepen. Check ook het aantal parkeerplaatsen en hotels in de buurt.' ] },
    ],
    faq: [
      ['Hoe groot moet de plenaire zaal zijn?', 'Reken met theateropstelling voor het aantal deelnemers, plus wat ruimte voor sprekers, techniek en een paar extra stoelen.'],
      ['Moet ik de catering via de locatie regelen?', 'Vaak wel, veel congreslocaties werken met een vaste cateraar. Vraag naar dieetwensen en de mogelijkheden voor een staande lunch.'],
    ],
  },
  {
    slug: 'eventlocatie-huren', soort: 'ruimte', app: '#gids-eventlocatie', naam: 'Eventlocatie',
    titel: 'Eventlocatie huren',
    seo: 'Eventlocatie huren: plekken met karakter voor je event | locaties.ai',
    omschrijving: 'Een eventlocatie huren voor een lancering, klantendag of netwerkborrel? Zo kies je een plek die blijft hangen en weet je wat je vooraf vraagt.',
    intro: 'Een event moet blijven hangen. Kies een plek met karakter die je zelf kunt aankleden, van een industriële loods tot een kas vol groen.',
    secties: [
      { kop: 'Leeg of compleet?', tekst: [
        'Een lege ruimte geeft vrijheid, maar betekent ook meer zelf regelen: meubels, licht, geluid en catering. Een complete locatie is makkelijker, maar biedt minder ruimte voor je eigen stijl.' ] },
      { kop: 'Capaciteit', tekst: [
        'Kijk naar de capaciteit staand én zittend. Een ruimte voor 300 mensen bij een staande borrel past vaak maar de helft bij een zittend diner.' ] },
      { kop: 'Vergunningen en regels', tekst: [
        'Vraag naar eindtijden, geluidsregels en wat er nodig is aan vergunningen. Bij bijzondere locaties regelt de verhuurder dat soms voor je.' ] },
    ],
    faq: [
      ['Wanneer kies ik een lege ruimte?', 'Als je event een sterke eigen uitstraling moet krijgen en je een eventbureau of eigen leveranciers hebt die de inrichting regelen.'],
      ['Wat vraag ik bij de eerste bezichtiging?', 'Stroom, laad- en losmogelijkheden, op- en afbouwtijden, geluidsregels en wat er al aanwezig is.'],
    ],
  },
  {
    slug: 'feestlocatie-huren', soort: 'ruimte', app: '#gids-feestlocatie', naam: 'Feestlocatie',
    titel: 'Feestlocatie huren',
    seo: 'Feestlocatie huren: voor een bedrijfsfeest of privéfeest | locaties.ai',
    omschrijving: 'Een feestlocatie huren voor een bedrijfsfeest, jubileum of privéfeest? Tips over dansvloer, bar, catering, eindtijden en wat je vooraf vraagt.',
    intro: 'Een goede feestlocatie heeft ruimte om te dansen, een bar waar je niet lang hoeft te wachten en buren die er niet van wakker liggen.',
    secties: [
      { kop: 'Zaalhuur of minimale besteding?', tekst: [
        'Sommige locaties rekenen zaalhuur, andere vragen een minimale besteding aan eten en drinken. Bij een grote groep is een minimale besteding vaak voordeliger.' ] },
      { kop: 'Catering en drankjes', tekst: [
        'Vraag of er een vaste cateraar is of dat je zelf mag kiezen. Kies voor een drankarrangement per uur als je vooraf wilt weten wat het kost.' ] },
      { kop: 'Het praktische', tekst: [
        'Check of er een garderobe is, genoeg toiletten en een plek voor de dj of band. En vraag hoe laat de muziek uit moet.' ] },
    ],
    faq: [
      ['Hoe laat moet een feest stoppen?', 'Dat verschilt per locatie en gemeente. Vraag het altijd vooraf, zeker bij locaties in een woonwijk.'],
      ['Mag ik een eigen dj meenemen?', 'Meestal wel. Vraag naar de geluidsinstallatie en of er een geluidsbegrenzer is.'],
    ],
  },
  {
    slug: 'verjaardagslocatie-huren', soort: 'ruimte', app: '#gids-verjaardagslocatie', naam: 'Verjaardagslocatie',
    titel: 'Verjaardagslocatie huren',
    seo: 'Verjaardagslocatie huren: een plek voor je feest of diner | locaties.ai',
    omschrijving: 'Een locatie voor je verjaardag huren? Van bovenzaal tot boerderij: zo kies je een plek die voelt als thuis, maar dan groter. Met tips.',
    intro: 'Voor een verjaardag wil je een plek die voelt als thuis, maar dan groter. Denk aan een bovenzaal, een boerderij of een huiskamerachtige ruimte.',
    secties: [
      { kop: 'Diner of borrel?', tekst: [
        'Bij een diner heb je tafels en stoelen voor iedereen nodig; bij een borrel juist ruimte om rond te lopen. Dat bepaalt welke ruimte past en hoeveel mensen er in kunnen.' ] },
      { kop: 'Buitenruimte', tekst: [
        'Een tuin of terras is fijn in de zomer en voor gasten die even naar buiten willen. Vraag wat er gebeurt als het regent.' ] },
      { kop: 'Je eigen sfeer', tekst: [
        'Vraag of je zelf muziek, decoratie of een taart mag meenemen, en of er kosten aan verbonden zijn.' ] },
    ],
    faq: [
      ['Hoeveel ruimte heb ik nodig voor 60 gasten?', 'Voor een zittend diner een zaal met een dinercapaciteit van minstens 60. Voor een borrel kan een kleinere ruimte genoeg zijn.'],
      ['Kan ik een locatie voor een paar uur huren?', 'Vaak wel, bijvoorbeeld per dagdeel of per avond. Vraag naar de minimale huurtijd.'],
    ],
  },
  {
    slug: 'pop-up-locatie-huren', soort: 'ruimte', app: '#gids-pop-up-locatie', naam: 'Pop-up locatie',
    titel: 'Pop-up locatie huren',
    seo: 'Pop-up locatie huren: winkelruimte voor kort | locaties.ai',
    omschrijving: 'Een pop-up shop openen? Zo vind je een winkelruimte voor korte tijd met zichtbaarheid en aanloop. Tips over huurperiode, inrichting en etalage.',
    intro: 'Een pop-up werkt als mensen je zien. Kies een ruimte met een etalage, veel aanloop en een huurperiode die past bij je plan.',
    secties: [
      { kop: 'Zichtbaarheid eerst', tekst: [
        'Een kleine ruimte in een drukke straat levert vaak meer op dan een grote ruimte om de hoek. Kijk op verschillende momenten hoeveel mensen er langslopen.' ] },
      { kop: 'Huurperiode', tekst: [
        'Pop-ups worden verhuurd per dag, week of maand. Vraag naar de kortste periode en of je kunt verlengen als het goed loopt.' ] },
      { kop: 'Inrichting en regels', tekst: [
        'Is er al verlichting, een kassa-plek, rekken of een paskamer? En mag je de etalage bestickeren of iets op de stoep zetten?' ] },
    ],
    faq: [
      ['Hoe kort kan ik een pop-up huren?', 'Dat verschilt per locatie: soms al vanaf één dag, soms vanaf een week. Vraag het bij je aanvraag.'],
      ['Wat heb ik nodig om te openen?', 'Een ruimte, een manier om af te rekenen, inrichting en promotie. Check ook of je een vergunning nodig hebt voor reclame buiten.'],
    ],
  },
];

export const BLOGS = [
  {
    slug: 'checklist-vergaderlocatie-kiezen', soort: 'blog', app: '#gids-vergaderlocatie',
    titel: 'Checklist: zo kies je de juiste vergaderlocatie',
    seo: 'Checklist vergaderlocatie kiezen: 10 vragen voor je boekt | locaties.ai',
    omschrijving: 'Tien vragen die je stelt voordat je een vergaderlocatie boekt. Van opstelling en techniek tot daglicht, lunch en annuleren.',
    intro: 'Een vergaderlocatie kiezen lijkt simpel, tot je op de dag zelf merkt dat de beamer niet werkt of de lunch te laat komt. Met deze tien vragen voorkom je dat.',
    secties: [
      { kop: 'Tien vragen voor je boekt', tekst: [
        '1. Hoeveel mensen komen er, en in welke opstelling?',
        '2. Is er daglicht en kun je de ruimte verduisteren voor presentaties?',
        '3. Welke techniek staat klaar, en is er iemand die helpt als het misgaat?',
        '4. Hoe snel is de wifi met de hele groep tegelijk online?',
        '5. Wat zit er in het dagarrangement?',
        '6. Is er rekening gehouden met dieetwensen?',
        '7. Zijn er ruimtes voor break-outs of om even te bellen?',
        '8. Hoe is de bereikbaarheid met OV en auto?',
        '9. Hoe laat kun je erin en hoe laat moet je eruit?',
        '10. Wat zijn de annuleringsvoorwaarden?' ] },
      { kop: 'Tip', tekst: [
        'Beschrijf je meeting in één zin in de zoekbalk van locaties.ai, bijvoorbeeld “heidag met 25 mensen in het groen bij Utrecht”, en je ziet meteen welke plekken passen.' ] },
    ],
    faq: [['Wanneer boek ik een vergaderlocatie?', 'Voor een kleine meeting een paar weken vooruit, voor een grote groep of populaire datum liefst een paar maanden.']],
  },
  {
    slug: 'pop-up-shop-openen-stappenplan', soort: 'blog', app: '#gids-pop-up-locatie',
    titel: 'Pop-up shop openen: een stappenplan',
    seo: 'Pop-up shop openen: stappenplan van idee tot opening | locaties.ai',
    omschrijving: 'Een pop-up shop openen in vijf stappen: doel, locatie, inrichting, promotie en afrekenen. Praktisch en zonder gedoe.',
    intro: 'Een pop-up shop is een slimme manier om je merk te laten zien, een product te testen of voorraad te verkopen. Zo pak je het aan.',
    secties: [
      { kop: '1. Bepaal je doel', tekst: ['Wil je verkopen, nieuwe klanten bereiken of een product testen? Je doel bepaalt welke plek en hoe lang je huurt.'] },
      { kop: '2. Kies de locatie', tekst: ['Zoek een plek met aanloop en een etalage. Kijk op verschillende momenten van de dag hoe druk het is.'] },
      { kop: '3. Richt slim in', tekst: ['Houd het simpel: goede verlichting, een duidelijke etalage en een plek om af te rekenen. Huur of leen rekken en meubels in plaats van te kopen.'] },
      { kop: '4. Maak het bekend', tekst: ['Begin een paar weken vooraf met promotie via social media en je nieuwsbrief. Een openingsavond trekt mensen naar binnen.'] },
      { kop: '5. Afrekenen en evalueren', tekst: ['Zorg voor een pinautomaat of mobiele kassa. Houd bij wat werkt, zodat je volgende pop-up nog beter wordt.'] },
    ],
    faq: [['Hoe lang duurt een pop-up meestal?', 'Van één dag tot een paar maanden. Veel pop-ups lopen een paar weken.']],
  },
  {
    slug: 'bedrijfsfeest-organiseren-tips', soort: 'blog', app: '#gids-feestlocatie',
    titel: 'Bedrijfsfeest organiseren: tips voor een avond die blijft hangen',
    seo: 'Bedrijfsfeest organiseren: tips voor locatie, eten en muziek | locaties.ai',
    omschrijving: 'Een bedrijfsfeest organiseren? Praktische tips over datum, locatie, eten, muziek en vervoer, zodat iedereen het naar zijn zin heeft.',
    intro: 'Een bedrijfsfeest is hét moment om collega’s te bedanken en samen iets te vieren. Met deze tips wordt het een avond waar iedereen nog lang over praat.',
    secties: [
      { kop: 'Prik een datum', tekst: ['Rond de feestdagen is het druk bij locaties en zijn veel collega’s al bezet. Een feest in januari of in de zomer is vaak makkelijker te plannen.'] },
      { kop: 'Kies een locatie die past', tekst: ['Past je groep in één ruimte, met plek om te eten, te praten en te dansen? Kijk naar de capaciteit voor een staande receptie én een diner.'] },
      { kop: 'Eten en drinken', tekst: ['Een walking dinner houdt de avond in beweging. Vraag naar vegetarische en alcoholvrije opties.'] },
      { kop: 'Vervoer', tekst: ['Kies een plek dicht bij het openbaar vervoer of regel een bus, zodat iedereen veilig thuiskomt.'] },
    ],
    faq: [['Hoe ver van tevoren regel ik een bedrijfsfeest?', 'Voor december liefst een paar maanden vooruit. In rustigere periodes kan het sneller.']],
  },
];
