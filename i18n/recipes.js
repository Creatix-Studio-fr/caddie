(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CADDIE_I18N_REC = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /* Complete translations of all 58 built-in Caddie recipes (title, steps, chef tip) into EN, DE, ES, NL, AR, IT.
     FR titles, steps, and tips remain in index.html as the canonical source. */
  const IDX = { en: 0, de: 1, es: 2, nl: 3, ar: 4, it: 5 };

  const REC_TR = {
    carbonara: {
      n: ['Pasta Carbonara', 'Pasta Carbonara', 'Pasta a la carbonara', 'Pasta carbonara', 'معكرونة كاربونارا', 'Pasta alla carbonara'],
      tip: [
        'Always remove the pan from the heat before adding the eggs so they form a silky sauce instead of scrambling.',
        'Den Topf unbedingt vom Herd nehmen, bevor die Eier dazukommen – sonst stocken sie statt cremig zu binden.',
        'Retira siempre la olla del fuego antes de añadir los huevos para lograr una salsa cremosa sin que cuajen.',
        'Haal de pan altijd van het vuur voordat je de eieren toevoegt, zodat ze een romige saus vormen en niet stollen.',
        'ارفع القدر عن النار تماماً قبل إضافة البيض حتى تحصل على صلصة كريمية ناعمة دون أن يتخثر البيض.',
        'Togli sempre la pentola dal fuoco prima di unire le uova, così formeranno una crema vellutata senza stracciarsi.'
      ],
      s: {
        en: ['Boil the pasta in salted water according to package directions.', 'Crisp the smoked bacon lardons in a dry skillet without oil.', 'Whisk the eggs in a bowl with shredded cheese and black pepper.', 'Drain the pasta, reserving a splash of cooking water, and toss off the heat with the lardons.', 'Pour in the egg mixture and toss quickly with a splash of pasta water until glossy. Serve immediately.'],
        de: ['Nudeln in reichlich Salzwasser nach Packungsangabe bissfest kochen.', 'Speckwürfel in einer Pfanne ohne Fett knusprig anbraten.', 'Eier in einer Schüssel mit geriebenem Käse und Pfeffer verquirlen.', 'Nudeln abgießen (etwas Kochwasser auffangen) und abseits vom Herd mit dem Speck mischen.', 'Ei-Käse-Mischung rasch unterheben und mit etwas Kochwasser cremig rühren. Sofort servieren.'],
        es: ['Cuece la pasta en abundante agua hirviendo con sal según el envase.', 'Dora los taquitos de bacon en una sartén sin aceite.', 'Bate los huevos en un bol con el queso rallado y pimienta negra.', 'Escurre la pasta reservando un poco de agua de cocción y mézclala fuera del fuego con el bacon.', 'Vierte la mezcla de huevo y remueve rápido con un chorrito del agua reservada hasta que quede cremosa.'],
        nl: ['Kook de pasta beetgaar in ruim gezouten water volgens de verpakking.', 'Bak de spekreepjes krokant in een droge koekenpan zonder olie.', 'Klop de eieren los met de geraspte kaas en zwarte peper.', 'Giet de pasta af (bewaar wat kookvocht) en meng van het vuur af met het spek.', 'Roer het eimengsel er snel door met een scheutje kookvocht tot een romige saus. Direct serveren.'],
        ar: ['اسلق المعكرونة في ماء مغلي مملح حسب المدة الموضحة على العبوة.', 'حمّر مكعبات اللحم المقدد في مقلاة جافة بدون دهون.', 'اخفق البيض في وعاء مع الجبن المبشور والفلفل الأسود.', 'صفِّ المعكرونة مع الاحتفاظ بقليل من ماء السلق، ثم اخلطها بعيداً عن النار مع اللحم المحمر.', 'أضف خليط البيض والجبن وقلّب بسرعة مع قليل من ماء السلق للحصول على صلصة كريمية، وقدّمها فوراً.'],
        it: ['Cuoci la pasta in abbondante acqua bollente salata secondo i tempi della confezione.', 'Rosola i cubetti di pancetta in una padella senza aggiungere grassi.', 'Sbatti le uova in una ciotola con il formaggio grattugiato e pepe nero.', 'Scola la pasta tenendo da parte un mestolino d’acqua di cottura e uniscila fuori dal fuoco alla pancetta.', 'Versa il composto di uova e mescola rapidamente con poca acqua di cottura fino a ottenere una crema.']
      }
    },
    currypoulet: {
      n: ['Coconut Curry Chicken & Rice', 'Hähnchen-Kokos-Curry mit Reis', 'Pollo al curry con leche de coco y arroz', 'Kip-kokoscurry met rijst', 'دجاج بالكاري وحليب جوز الهند مع الأرز', 'Pollo al curry e latte di cocco con riso'],
      s: {
        en: ['Dice the chicken and slice the onion. Cook the rice in boiling salted water.', 'Sauté the onion in a little oil for 3 min, add the chicken and brown for 5 min.', 'Stir in the curry powder for 1 min, then pour in the coconut milk.', 'Simmer gently for 12–15 min until the chicken is tender and the sauce thickens. Serve with drained rice.'],
        de: ['Hähnchen würfeln, Zwiebel fein schneiden. Reis in Salzwasser kochen.', 'Zwiebel 3 Min. in etwas Öl anschwitzen, Hähnchen zugeben und 5 Min. anbraten.', 'Currypulver darüberstreuen, 1 Min. rühren und mit Kokosmilch ablöschen.', '12–15 Min. sanft köcheln lassen, bis die Sauce sämig ist. Mit dem Reis servieren.'],
        es: ['Corta el pollo en dados y pica la cebolla. Pon a cocer el arroz en agua con sal.', 'Sofríe la cebolla 3 min con un poco de aceite, añade el pollo y dóralo 5 min.', 'Espolvorea el curry, remueve 1 min y vierte la leche de coco.', 'Cocina a fuego suave 12–15 min hasta que espese y sírvelo con el arroz escurrido.'],
        nl: ['Snijd de kip in blokjes en snipper de ui. Kook de rijst in gezouten water.', 'Fruit de ui 3 min in wat olie, voeg de kip toe en bak 5 min rondom bruin.', 'Bestrooi met kerriepoeder, bak 1 min mee en schenk de kokosmelk erbij.', 'Laat 12–15 min zachtjes sudderen tot de saus indikt en serveer met de rijst.'],
        ar: ['قطّع الدجاج إلى مكعبات وافرم البصل، واطهِ الأرز في ماء مغلي مملح.', 'شوّح البصل ٣ دقائق في قليل من الزيت، ثم أضف الدجاج وحمّره لمدة ٥ دقائق.', 'رش مسحوق الكاري وقلّب لدقيقة، ثم اسكب حليب جوز الهند.', 'اتركه يطهى على نار هادئة ١٢ إلى ١٥ دقيقة حتى ينضج الدجاج وتتكاثف الصلصة، وقدّمه مع الأرز.'],
        it: ['Taglia il pollo a bocconcini e affetta la cipolla. Cuoci il riso in acqua bollente salata.', 'Soffriggi la cipolla per 3 min con poco olio, unisci il pollo e rosolalo per 5 min.', 'Spolvera con il curry, mescola 1 min e versa il latte di cocco.', 'Lascia sobbollire a fuoco dolce per 12–15 min finché la salsa si addensa e servi con il riso.']
      }
    },
    bolo: {
      n: ['Spaghetti Bolognese', 'Spaghetti Bolognese', 'Espaguetis a la boloñesa', 'Spaghetti bolognese', 'سباغيتي بولونيز', 'Spaghetti alla bolognese'],
      s: {
        en: ['Finely chop the onion and grate the carrots.', 'Sauté onion and carrots for 5 min, add ground beef and brown while breaking it up.', 'Pour in the tomato passata, season, and simmer gently for 15 min.', 'Boil the pasta in salted water, drain, and top with the Bolognese sauce.'],
        de: ['Zwiebel fein hacken, Karotten schälen und raspeln.', 'Zwiebel und Karotten 5 Min. anschwitzen, Hackfleisch zugeben und krümelig anbraten.', 'Passierte Tomaten angießen, würzen und 15 Min. sanft köcheln lassen.', 'Nudeln in Salzwasser kochen, abgießen und mit der Sauce servieren.'],
        es: ['Pela y pica la cebolla; pela y ralla las zanahorias.', 'Sofríe cebolla y zanahoria 5 min, añade la carne picada y dórala desmenuzándola.', 'Vierte el tomate triturado, salpimienta y cocina a fuego lento 15 min.', 'Cuece la pasta en agua con sal, escúrrela y sírvela con la salsa.'],
        nl: ['Snipper de ui en rasp de geschilde wortelen.', 'Fruit ui en wortel 5 min, voeg het gehakt toe en bak rul en bruin.', 'Schenk de gezeefde tomaten erbij, breng op smaak en laat 15 min zachtjes pruttelen.', 'Kook de pasta in gezouten water, giet af en serveer met de saus.'],
        ar: ['اقشر البصل وافرمه ناعماً، واقشر الجزر وابشره.', 'شوّح البصل والجزر ٥ دقائق في قليل من الزيت، ثم أضف اللحم المفروم وقلّبه حتى يتحمر.', 'اسكب صلصة الطماطم، تبّل بالملح والفلفل واتركها تتسبك ١٥ دقيقة على نار هادئة.', 'اسلق المعكرونة في ماء مملح، صفّها وقدّمها مع الصلصة.'],
        it: ['Trita finemente la cipolla e grattugia le carote pelate.', 'Soffriggi cipolla e carote per 5 min, unisci il macinato di manzo e rosolalo sgranandolo.', 'Versa la passata di pomodoro, regola di sale e pepe e cuoci a fuoco dolce per 15 min.', 'Lessare la pasta in acqua salata, scolarla e condirla con il ragù.']
      }
    },
    gratinjambon: {
      n: ['Creamy Potato & Ham Gratin', 'Kartoffel-Schinken-Gratin', 'Gratinado de patatas con jamón', 'Aardappelgratin met ham', 'غراتان البطاطس بالكريمة والجبن', 'Gratin di patate e prosciutto'],
      s: {
        en: ['Preheat oven to 180 °C (350 °F). Peel and thinly slice the potatoes.', 'Rub a baking dish with garlic, then layer potatoes and diced ham.', 'Pour over the cream (thinned with a splash of water), season, and top with shredded Gruyère.', 'Bake for 40–45 min until golden and tender.'],
        de: ['Backofen auf 180 °C vorheizen. Kartoffeln schälen und in dünne Scheiben schneiden.', 'Auflaufform mit Knoblauch ausreiben, Kartoffeln und gewürfelten Schinken einschichten.', 'Mit Crème fraîche (etwas Wasser zugeben) übergießen, würzen und mit Käse bestreuen.', '40–45 Min. goldbraun und weich backen.'],
        es: ['Precalienta el horno a 180 °C. Pela las patatas y córtalas en rodajas finas.', 'Frota la fuente con el diente de ajo y alterna capas de patata y jamón troceado.', 'Vierte la nata (aligerada con un poco de agua), salpimienta y cubre con queso rallado.', 'Hornea 40–45 min hasta que esté dorado y tierno.'],
        nl: ['Verwarm de oven voor op 180 °C. Schil de aardappelen en snijd in dunne plakjes.', 'Wrijf een ovenschaal in met knoflook en leg laagjes aardappel en blokjes ham.', 'Schenk de room (iets verdund met water) erover, kruid en bestrooi met geraspte kaas.', 'Bak 40–45 min in de oven tot goudbruin en gaar.'],
        ar: ['سخّن الفرن على ١٨٠ درجة مئوية. قشّر البطاطس وقطّعها إلى شرائح رفيعة.', 'افرك صينية الفرن بفص الثوم، ثم رتّب طبقات البطاطس مع شرائح اللحم المقطعة.', 'اسكب الكريمة المخففة بقليل من الماء، تبّل بالملح والفلفل وغطِّ الوجه بالجبن المبشور.', 'اخبزها ٤٠ إلى ٤٥ دقيقة حتى تصبح ذهبية وطرية.'],
        it: ['Preriscalda il forno a 180 °C. Pela le patate e tagliale a fettine sottili.', 'Strofina la pirofila con l’aglio e disponi strati di patate e prosciutto a pezzetti.', 'Versa la panna allungata con poca acqua, sala, pepa e copri con il Gruyère grattugiato.', 'Inforna per 40–45 min finché la superficie è dorata e le patate fondenti.']
      }
    },
    chili: {
      n: ['Chili con Carne & Rice', 'Chili con Carne mit Reis', 'Chili con carne y arroz', 'Chili con carne met rijst', 'تشيلي كون كارني مع الأرز', 'Chili con carne e riso'],
      s: {
        en: ['Chop the onion and dice the bell pepper. Put the rice on to boil.', 'Sauté onion and pepper for 4 min, add ground beef and brown.', 'Add chopped tomatoes, drained kidney beans, salt, pepper, and spices.', 'Simmer gently for 20–25 min and serve over hot rice.'],
        de: ['Zwiebel hacken, Paprika würfeln. Reis kochen.', 'Zwiebel und Paprika 4 Min. anbraten, Hackfleisch zugeben und krümelig braten.', 'Gehackte Tomaten, abgetropfte Kidneybohnen und Gewürze unterrühren.', '20–25 Min. sanft schmoren und auf dem Reis anrichten.'],
        es: ['Pica la cebolla y corta el pimiento en dados. Pon a cocer el arroz.', 'Sofríe cebolla y pimiento 4 min, añade la carne picada y dórala.', 'Incorpora el tomate troceado, las alubias rojas escurridas, sal, pimienta y especias.', 'Cocina a fuego lento 20–25 min y sirve sobre el arroz.'],
        nl: ['Snipper de ui en snijd de paprika in blokjes. Kook de rijst.', 'Bak ui en paprika 4 min, voeg het gehakt toe en bak rul.', 'Voeg tomatenblokjes, uitgelekte kidneybonen, zout, peper en kruiden toe.', 'Laat 20–25 min zachtjes sudderen en serveer met de rijst.'],
        ar: ['افرم البصل وقطّع الفلفل الحلو إلى مكعبات، وضع الأرز ليُطهى.', 'شوّح البصل والفلفل ٤ دقائق، ثم أضف اللحم المفروم وحمّره.', 'أضف الطماطم المقطعة والفاصوليا الحمراء المصفاة والملح والفلفل والتوابل.', 'اتركه يطهى على نار هادئة ٢٠ إلى ٢٥ دقيقة وقدّمه فوق الأرز.'],
        it: ['Trita la cipolla e taglia il peperone a dadini. Metti a cuocere il riso.', 'Rosola cipolla e peperone per 4 min, unisci il macinato e fallo dorare.', 'Aggiungi polpa di pomodoro, fagioli rossi scolati, sale, pepe e spezie.', 'Fai sobbollire per 20–25 min e servi con il riso.']
      }
    },
    omelette: {
      n: ['Mushroom Cheese Omelette & Green Salad', 'Champignon-Käse-Omelett mit Salat', 'Tortilla de champiñones y queso con ensalada', 'Champignon-kaasomelet met groene salade', 'أومليت الفطر والجبن مع سلطة خضراء', 'Omelette ai funghi e formaggio con insalata'],
      s: {
        en: ['Clean and slice the mushrooms. Sauté for 5 min in an oiled skillet.', 'Beat the eggs with salt, pepper, and shredded cheese, then pour over the mushrooms.', 'Cook 3–4 min over medium heat, fold, and serve with dressed lettuce.'],
        de: ['Champignons putzen, in Scheiben schneiden und 5 Min. in der Pfanne anbraten.', 'Eier mit Salz, Pfeffer und geriebenem Käse verquirlen und über die Pilze gießen.', '3–4 Min. bei mittlerer Hitze stocken lassen, zusammenklappen und mit Salat servieren.'],
        es: ['Limpia y lamina los champiñones. Saltéalos 5 min en una sartén con aceite.', 'Bate los huevos con sal, pimienta y queso rallado, y viértelos sobre los champiñones.', 'Cuaja 3–4 min a fuego medio, dobla la tortilla y sirve con la ensalada aliñada.'],
        nl: ['Borstel de champignons schoon, snijd in plakjes en bak 5 min in een koekenpan.', 'Klop de eieren los met zout, peper en kaas en schenk over de champignons.', 'Bak 3–4 min op middelhoog vuur, klap dubbel en serveer met aangemaakte sla.'],
        ar: ['نظّف الفطر وقطّعه شرائح، ثم قلّبه ٥ دقائق في مقلاة مدهونة بالزيت.', 'اخفق البيض مع الملح والفلفل والجبن المبشور واسكبه فوق الفطر.', 'اطهِ لمدة ٣ إلى ٤ دقائق على نار متوسطة، اطوِ الأومليت وقدّمه مع السلطة المتبلة.'],
        it: ['Pulisci e affetta i funghi, poi saltali per 5 min in padella con poco olio.', 'Sbatti le uova con sale, pepe e formaggio grattugiato e versale sui funghi.', 'Cuoci 3–4 min a fuoco medio, ripiega l’omelette e servi con l’insalata condita.']
      }
    },
    lentilles: {
      n: ['Warm Lentil, Feta & Carrot Salad', 'Linsensalat mit Feta und Karotten', 'Ensalada de lentejas, feta y zanahoria', 'Linzensalade met feta en wortel', 'سلطة العدس والفيتا والجزر', 'Insalata di lenticchie, feta e carote'],
      s: {
        en: ['Rinse the green lentils, simmer 20 min in unsalted boiling water, then drain.', 'Grate the carrots, finely slice the onion, and crumble the feta.', 'Toss with olive oil, vinegar, salt, and pepper. Serve warm or chilled.'],
        de: ['Linsen abspülen, 20 Min. in ungesalzenem Wasser kochen und abgießen.', 'Karotten raspeln, Zwiebel fein schneiden und Feta zerbröseln.', 'Alles mit Öl, Essig, Salz und Pfeffer mischen und lauwarm oder kalt servieren.'],
        es: ['Enjuaga las lentejas, cuécelas 20 min en agua sin sal y escúrrelas.', 'Ralla las zanahorias, pica fina la cebolla y desmenuza el queso feta.', 'Aliña con aceite, vinagre, sal y pimienta. Sirve templada o fría.'],
        nl: ['Spoel de linzen af, kook 20 min in ongezouten water en giet af.', 'Rasp de wortelen, snipper de ui en verkruimel de feta.', 'Meng met olie, azijn, zout en peper. Serveer lauwwarm of koud.'],
        ar: ['اغسل العدس الأخضر واسلقه ٢٠ دقيقة في ماء غير مملح ثم صفّه.', 'ابشر الجزر، افرم البصل ناعماً وفتّت جبن الفيتا.', 'اخلط المكونات مع زيت الزيتون والخل والملح والفلفل، وقدّمها دافئة أو باردة.'],
        it: ['Sciacqua le lenticchie, lessale per 20 min in acqua non salata e scolale.', 'Grattugia le carote, affetta sottilmente la cipolla e sbriciola la feta.', 'Condisci con olio, aceto, sale e pepe e servi tiepida o fredda.']
      }
    },
    rizsaute: {
      n: ['Vegetable & Egg Fried Rice', 'Gebratener Reis mit Gemüse und Ei', 'Arroz salteado con verduras y huevo', 'Gebakken rijst met groenten en ei', 'أرز مقلي بالخضروات والبيض', 'Riso saltato con verdure e uovo'],
      s: {
        en: ['Cook the rice and drain well.', 'Dice the carrots and chop the onion. Stir-fry for 5 min with the green beans.', 'Push veggies aside, scramble the eggs in the skillet, then toss with the rice over high heat for 3 min.'],
        de: ['Reis kochen und gut abtropfen lassen.', 'Karotten würfeln, Zwiebel hacken und mit den grünen Bohnen 5 Min. anbraten.', 'Gemüse an den Rand schieben, Eier als Rührei stocken lassen und Reis 3 Min. kräftig mitbraten.'],
        es: ['Cuece el arroz y escúrrelo bien.', 'Corta las zanahorias en dados y pica la cebolla. Saltéalos 5 min con las judías verdes.', 'Aparta a un lado, cuaja los huevos revueltos y saltea todo con el arroz 3 min a fuego vivo.'],
        nl: ['Kook de rijst en laat goed uitlekken.', 'Snijd de wortel in blokjes en snipper de ui. Roerbak 5 min met de sperziebonen.', 'Schuif opzij, roerbak de eieren in de pan en bak de rijst 3 min op hoog vuur mee.'],
        ar: ['اسلق الأرز وصفّه جيداً.', 'قطّع الجزر مكعبات صغيرة وافرم البصل، ثم شوّحهما ٥ دقائق مع الفاصوليا الخضراء.', 'ادفع الخضار جانباً، اخفق البيض في المقلاة ثم أضف الأرز وقلّب على نار عالية لمدة ٣ دقائق.'],
        it: ['Lessare il riso e scolarlo bene.', 'Taglia le carote a dadini e trita la cipolla; salta in padella 5 min con i fagiolini.', 'Sposta le verdure a lato, strapazza le uova e salta il tutto con il riso a fiamma viva per 3 min.']
      }
    },
    fajitas: {
      n: ['Chicken & Bell Pepper Fajita Wraps', 'Hähnchen-Paprika-Tortillas', 'Fajitas de pollo y pimientos', 'Kip-paprika fajita’s', 'فاهيتا الدجاج والفلفل بخبز التورتيلا', 'Fajitas di pollo e peperoni'],
      s: {
        en: ['Slice chicken, bell pepper, and onion into strips.', 'Sear chicken 6–8 min in a skillet, then add pepper and onion for 5 min.', 'Warm the tortillas for 20 sec, fill, top with shredded cheese, and roll up.'],
        de: ['Hähnchen, Paprika und Zwiebel in Streifen schneiden.', 'Hähnchen 6–8 Min. goldbraun braten, Paprika und Zwiebel 5 Min. mitbraten.', 'Tortillas kurz erwärmen, füllen, mit Käse bestreuen und aufrollen.'],
        es: ['Corta el pollo, el pimiento y la cebolla en tiras.', 'Dora el pollo 6–8 min en la sartén y añade pimiento y cebolla 5 min más.', 'Calienta las tortillas 20 segundos, rellena, añade el queso y enrolla.'],
        nl: ['Snijd kip, paprika en ui in reepjes.', 'Bak de kip 6–8 min goudbruin en bak paprika en ui 5 min mee.', 'Verwarm de tortilla’s 20 sec, vul ze, bestrooi met kaas en rol op.'],
        ar: ['قطّع الدجاج والفلفل الحلو والبصل إلى شرائح طولية.', 'حمّر الدجاج ٦ إلى ٨ دقائق في المقلاة، ثم أضف الفلفل والبصل لمدة ٥ دقائق.', 'سخّن خبز التورتيلا ٢٠ ثانية، احشُه بالخليط والجبن المبشور ولفّه.'],
        it: ['Taglia pollo, peperone e cipolla a listarelle.', 'Rosola il pollo per 6–8 min in padella, poi unisci peperone e cipolla per altri 5 min.', 'Scalda le tortillas per 20 secondi, farcisci con pollo e formaggio e arrotola.']
      }
    },
    saucisses: {
      n: ['Pan-Roasted Sausages & Homemade Mash', 'Bratwürste mit hausgemachtem Kartoffelpüree', 'Salchichas con puré de patatas casero', 'Braadworst met huisgemaakte aardappelpuree', 'نقانق محمرة مع بيوريه البطاطس المنزلي', 'Salsicce con purè di patate fatto in casa'],
      s: {
        en: ['Peel and cube potatoes; boil 20 min in salted water.', 'Brown the sausages for 12–15 min in a skillet (or 15 min in an air fryer at 180 °C).', 'Mash the potatoes with warm milk, season, and serve together.'],
        de: ['Kartoffeln schälen, würfeln und 20 Min. in Salzwasser weich kochen.', 'Würste 12–15 Min. in der Pfanne braten (oder 15 Min. im Airfryer bei 180 °C).', 'Kartoffeln mit warmer Milch zerstampfen, abschmecken und zusammen anrichten.'],
        es: ['Pela y trocea las patatas; cuécelas 20 min en agua con sal.', 'Dora las salchichas 12–15 min en sartén (o 15 min en freidora de aire a 180 °C).', 'Machaca las patatas con la leche caliente, salpimienta y sirve.'],
        nl: ['Schil de aardappelen, snijd in stukken en kook 20 min in gezouten water.', 'Bak de worsten 12–15 min in de pan (of 15 min in de airfryer op 180 °C).', 'Stamp de aardappelen met warme melk tot puree, kruid en serveer samen.'],
        ar: ['قشّر البطاطس وقطّعها واسلقها ٢٠ دقيقة في ماء مملح.', 'حمّر النقانق ١٢ إلى ١٥ دقيقة في المقلاة (أو ١٥ دقيقة في القلاية الهوائية على ١٨٠°م).', 'اهرس البطاطس مع الحليب الدافئ والملح والفلفل وقدّمها مع النقانق.'],
        it: ['Pela e taglia le patate, poi lessale per 20 min in acqua salata.', 'Rosola le salsicce per 12–15 min in padella (o 15 min in friggitrice ad aria a 180 °C).', 'Schiaccia le patate con il latte caldo, regola di sale e pepe e servi con le salsicce.']
      }
    },
    cuisses: {
      n: ['Roast Chicken Legs with Potatoes & Carrots', 'Ofen-Hähnchenschenkel mit Kartoffeln', 'Muslos de pollo asados con patatas y zanahorias', 'Geroosterde kippenbouten met aardappelen', 'أفخاذ دجاج مشوية بالفرن مع البطاطس والجزر', 'Cosce di pollo arrosto con patate e carote'],
      s: {
        en: ['Preheat oven to 200 °C / 400 °F (or air fryer to 190 °C).', 'Cut potatoes and carrots into chunks and crush the garlic.', 'Toss everything with the chicken legs, oil, salt, and pepper; roast 45–50 min (35 min air fryer).'],
        de: ['Backofen auf 200 °C vorheizen (oder Airfryer auf 190 °C).', 'Kartoffeln und Karotten in grobe Stücke schneiden, Knoblauch andrücken.', 'Mit den Hähnchenschenkeln, Öl, Salz und Pfeffer mischen und 45–50 Min. rösten (35 Min. Airfryer).'],
        es: ['Precalienta el horno a 200 °C (o freidora de aire a 190 °C).', 'Corta patatas y zanahorias en trozos grandes y machaca el ajo.', 'Mezcla todo con los muslos, aceite, sal y pimienta, y asa 45–50 min (35 min en airfryer).'],
        nl: ['Verwarm de oven voor op 200 °C (of airfryer op 190 °C).', 'Snijd aardappelen en wortelen in grove stukken en plet de knoflook.', 'Meng met de kippenbouten, olie, zout en peper en rooster 45–50 min (35 min airfryer).'],
        ar: ['سخّن الفرن على ٢٠٠ درجة مئوية (أو القلاية الهوائية على ١٩٠°م).', 'قطّع البطاطس والجزر إلى قطع كبيرة واهرس الثوم.', 'اخلط الجميع مع أفخاذ الدجاج والزيت والملح والفلفل واشوِها ٤٥–٥٠ دقيقة بالفرن (٣٥ د في القلاية).'],
        it: ['Preriscalda il forno a 200 °C (o friggitrice ad aria a 190 °C).', 'Taglia patate e carote a pezzi grossi e schiaccia l’aglio.', 'Mescola tutto con le cosce di pollo, olio, sale e pepe e cuoci 45–50 min (35 min airfryer).']
      }
    },
    pastathon: {
      n: ['Tuna & Tomato Pasta', 'Thunfisch-Tomaten-Pasta', 'Pasta con atún y tomate', 'Pasta met tonijn en tomaat', 'معكرونة بالتونة وصلصة الطماطم', 'Pasta al tonno e pomodoro'],
      s: {
        en: ['Boil pasta in salted water.', 'Sauté chopped onion for 3 min, add tomato passata and simmer 10 min.', 'Flake in the drained tuna, toss with drained pasta, and serve.'],
        de: ['Nudeln in Salzwasser kochen.', 'Gehackte Zwiebel 3 Min. anschwitzen, passierte Tomaten zugeben und 10 Min. köcheln.', 'Abgetropften Thunfisch unterheben, mit den Nudeln mischen und servieren.'],
        es: ['Cuece la pasta en agua con sal.', 'Sofríe la cebolla picada 3 min, añade el tomate triturado y cocina 10 min.', 'Incorpora el atún desmenuzado, mezcla con la pasta escurrida y sirve.'],
        nl: ['Kook de pasta in gezouten water.', 'Fruit de gesnipperde ui 3 min, voeg gezeefde tomaten toe en laat 10 min sudderen.', 'Meng de uitgelekte tonijn en afgegoten pasta erdoor en serveer.'],
        ar: ['اسلق المعكرونة في ماء مملح.', 'شوّح البصل المفروم ٣ دقائق، ثم أضف صلصة الطماطم واتركها ١٠ دقائق على نار هادئة.', 'أضف التونة المصفاة واخلطها مع المعكرونة وقدّمها ساخنة.'],
        it: ['Cuoci la pasta in acqua bollente salata.', 'Soffriggi la cipolla tritata per 3 min, unisci la passata e cuoci 10 min.', 'Aggiungi il tonno sgocciolato, mescola con la pasta scolata e servi.']
      }
    },
    saumon: {
      n: ['Pan-Seared Salmon, Rice & Broccoli', 'Gebratener Lachs mit Reis und Brokkoli', 'Salmón a la plancha con arroz y brócoli', 'Gebakken zalm met rijst en broccoli', 'سلمون محمر مع الأرز والبروكلي', 'Salmone in padella con riso e broccoli'],
      s: {
        en: ['Cook the rice. Cut broccoli into florets and steam or boil for 7 min.', 'Sear salmon 4 min skin-side down, flip for 2–3 min, and serve together.'],
        de: ['Reis kochen. Brokkoli in Röschen teilen und 7 Min. dämpfen oder mitgaren.', 'Lachs 4 Min. auf der Hautseite braten, wenden und 2–3 Min. fertig garen.'],
        es: ['Cuece el arroz. Separa el brócoli en ramilletes y cuécelo 7 min al vapor o en agua.', 'Marca el salmón 4 min por el lado de la piel y 2–3 min por el otro lado.'],
        nl: ['Kook de rijst. Verdeel de broccoli in roosjes en stoom of kook 7 min.', 'Bak de zalm 4 min op de huidkant en nog 2–3 min aan de andere kant.'],
        ar: ['اطهِ الأرز. قطّع البروكلي إلى زهرات واطهه ٧ دقائق على البخار أو في ماء مغلي.', 'حمّر السلمون ٤ دقائق على جهة الجلد ثم دقيقتين إلى ٣ دقائق على الجهة الأخرى وقدّمهما معاً.'],
        it: ['Cuoci il riso. Dividi il broccolo in cimette e cuocilo 7 min a vapore o bollito.', ' Scotta il salmone 4 min dal lato della pelle e 2–3 min dall’altro lato, poi servi.']
      }
    },
    cabillaud: {
      n: ['Cod with Couscous, Zucchini & Tomatoes', 'Kabeljau auf Couscous mit Zucchini', 'Bacalao con cuscús y calabacín', 'Kabeljauw met couscous en courgette', 'سمك القد مع الكسكس والكوسا والطماطم', 'Merluzzo con couscous, zucchine e pomodori'],
      s: {
        en: ['Steep the couscous for 5 min in an equal volume of boiling salted water.', 'Sauté diced zucchini and tomatoes in a skillet for 10 min.', 'Lay the cod fillets on top, cover, and cook gently for 8–10 min.'],
        de: ['Couscous mit der gleichen Menge kochendem Salzwasser übergießen und 5 Min. quellen lassen.', 'Gewürfelte Zucchini und Tomaten 10 Min. in der Pfanne schmoren.', 'Kabeljau darauflegen, abdecken und 8–10 Min. bei schwacher Hitze garen.'],
        es: ['Hidrata la sémola 5 min en el mismo volumen de agua hirviendo con sal.', 'Rehoga el calabacín y los tomates en dados durante 10 min.', 'Coloca el bacalao encima, tapa y cocina 8–10 min a fuego suave.'],
        nl: ['Laat de couscous 5 min wellen in een gelijke hoeveelheid kokend gezouten water.', 'Bak blokjes courgette en tomaat 10 min in een koekenpan.', 'Leg de kabeljauw erop, dek af en gaar 8–10 min op laag vuur.'],
        ar: ['انقع الكسكس ٥ دقائق في كمية مساوية من الماء المغلي المملح.', 'شوّح مكعبات الكوسا والطماطم ١٠ دقائق في مقلاة.', 'ضع فيليه سمك القد فوق الخضار، غطِّ المقلاة واطهه ٨ إلى ١٠ دقائق على نار هادئة.'],
        it: ['Fai rinvenire il couscous per 5 min con pari volume di acqua bollente salata.', 'Rosola zucchine e pomodori a dadini in padella per 10 min.', 'Adagia sopra il merluzzo, copri e cuoci a fuoco dolce per 8–10 min.']
      }
    },
    currypois: {
      n: ['Chickpea & Spinach Coconut Curry', 'Kichererbsen-Spinat-Curry', 'Curry de garbanzos y espinacas', 'Kikkererwten-spinaziecurry met rijst', 'كاري الحمص والسبانخ بحليب جوز الهند', 'Curry di ceci e spinaci con riso'],
      s: {
        en: ['Cook the rice and drain the chickpeas.', 'Toast curry powder in oil for 30 sec, add frozen spinach and cook covered for 4 min.', 'Stir in chickpeas and coconut milk, simmer 10 min, and serve over rice.'],
        de: ['Reis kochen, Kichererbsen abgießen.', 'Currypulver 30 Sek. in Öl anrösten, Spinat zugeben und zugedeckt 4 Min. dünsten.', 'Kichererbsen und Kokosmilch einrühren, 10 Min. köcheln und mit Reis servieren.'],
        es: ['Cuece el arroz y escurre los garbanzos.', 'Tuesta el curry 30 s en aceite, añade las espinacas y cocina tapado 4 min.', 'Incorpora garbanzos y leche de coco, cocina 10 min y sirve con el arroz.'],
        nl: ['Kook de rijst en laat de kikkererwten uitlekken.', 'Fruit het kerriepoeder 30 sec in olie, voeg spinazie toe en smoor afgedekt 4 min.', 'Voeg kikkererwten en kokosmelk toe, laat 10 min sudderen en serveer met rijst.'],
        ar: ['اطهِ الأرز وصفِّ الحمص.', 'قلّب مسحوق الكاري ٣٠ ثانية في الزيت، أضف السبانخ المجمدة وغطّها لمدة ٤ دقائق.', 'أضف الحمص وحليب جوز الهند، واتركه يتسبك ١٠ دقائق وقدّمه مع الأرز.'],
        it: ['Cuoci il riso e scola i ceci.', 'Tosta il curry per 30 sec nell’olio, unisci gli spinaci e cuoci coperto per 4 min.', 'Aggiungi ceci e latte di cocco, sobbolli per 10 min e servi con il riso.']
      }
    },
    pestopates: {
      n: ['Pesto & Sautéed Zucchini Pasta', 'Pesto-Pasta mit Zucchini', 'Pasta al pesto con calabacín', 'Pestopasta met courgette', 'معكرونة بالبيستو والكوسا المحمرة', 'Pasta al pesto e zucchine'],
      s: {
        en: ['Boil the pasta. Dice the zucchini and brown in a skillet for 7 min.', 'Drain pasta and toss off the heat with zucchini and basil pesto.'],
        de: ['Nudeln kochen. Zucchini würfeln und 7 Min. in der Pfanne goldbraun braten.', 'Nudeln abgießen und abseits vom Herd mit Zucchini und Pesto mischen.'],
        es: ['Cuece la pasta. Corta el calabacín en dados y dóralo 7 min en sartén.', 'Escurre la pasta y mezcla fuera del fuego con el calabacín y el pesto.'],
        nl: ['Kook de pasta. Snijd de courgette in blokjes en bak 7 min goudbruin.', 'Giet de pasta af en meng van het vuur af met courgette en pesto.'],
        ar: ['اسلق المعكرونة. قطّع الكوسا مكعبات وحمّرها ٧ دقائق في المقلاة.', 'صفِّ المعكرونة واخلطها بعيداً عن النار مع الكوسا وصلصة البيستو.'],
        it: ['Cuoci la pasta. Taglia le zucchine a dadini e rosolale in padella per 7 min.', 'Scola la pasta e condiscila fuori dal fuoco con zucchine e pesto.']
      }
    },
    hachis: {
      n: ['French Shepherd’s Pie (Hachis Parmentier)', 'Kartoffel-Hackfleisch-Auflauf (Hachis Parmentier)', 'Pastel de carne y puré gratinado', 'Hachis parmentier (ovenschotel gehakt & puree)', 'صينية اللحم المفروم وبيوريه البطاطس بالفرن', 'Hachis Parmentier (sformato di carne e purè)'],
      s: {
        en: ['Boil peeled potatoes 20 min in salted water. Preheat oven to 200 °C (400 °F).', 'Brown chopped onion and ground beef for 8 min. Mash potatoes with warm milk.', 'Spread beef in a baking dish, top with mash and shredded cheese, and bake 20–25 min.'],
        de: ['Kartoffeln 20 Min. in Salzwasser kochen. Backofen auf 200 °C vorheizen.', 'Zwiebel und Hackfleisch 8 Min. anbraten. Kartoffeln mit warmer Milch stampfen.', 'Hackfleisch in eine Form geben, Püree und Käse darauf verteilen und 20–25 Min. überbacken.'],
        es: ['Cuece las patatas 20 min en agua con sal. Precalienta el horno a 200 °C.', 'Sofríe cebolla y carne picada 8 min. Haz un puré con las patatas y la leche caliente.', 'Extiende la carne en una fuente, cubre con puré y queso, y gratina 20–25 min.'],
        nl: ['Kook de aardappelen 20 min in gezouten water. Verwarm de oven voor op 200 °C.', 'Bak ui en gehakt 8 min rul. Stamp de aardappelen met warme melk tot puree.', 'Verdeel gehakt in een ovenschaal, dek af met puree en kaas en bak 20–25 min.'],
        ar: ['اسلق البطاطس ٢٠ دقيقة في ماء مملح، وسخّن الفرن على ٢٠٠ درجة مئوية.', 'حمّر البصل واللحم المفروم ٨ دقائق، واهرس البطاطس مع الحليب الدافئ.', 'افرد اللحم في صينية فرن، غطّه بالبيوريه والجبن المبشور وحمّره ٢٠ إلى ٢٥ دقيقة.'],
        it: ['Lessa le patate per 20 min in acqua salata. Preriscalda il forno a 200 °C.', 'Rosola cipolla e macinato per 8 min. Schiaccia le patate con il latte caldo.', 'Stendi la carne in pirofila, copri con purè e formaggio e gratina per 20–25 min.']
      }
    },
    soupe: {
      n: ['Velvety Carrot, Potato & Zucchini Soup', 'Cremige Karotten-Kartoffel-Suppe', 'Crema de zanahoria, patata y calabacín', 'Romige wortel-aardappelsoep', 'شوربة الجزر والبطاطس الكريمية', 'Vellutata di carote, patate e zucchine'],
      s: {
        en: ['Peel and chop carrots, potatoes, zucchini, and onion.', 'Cover just to the top with water and simmer 20 min.', 'Blend or mash smooth, stir in cream, season, and serve hot.'],
        de: ['Karotten, Kartoffeln, Zucchini und Zwiebel schälen und würfeln.', 'Knapp mit Wasser bedecken und ab dem Kochen 20 Min. garen.', 'Pürieren oder stampfen, Crème fraîche einrühren, abschmecken und heiß servieren.'],
        es: ['Pela y trocea zanahorias, patatas, calabacín y cebolla.', 'Cubre con agua a ras y cuece 20 min desde que hierva.', 'Tritura, añade la nata, rectifica de sal y pimienta y sirve caliente.'],
        nl: ['Schil en snijd wortelen, aardappelen, courgette en ui in stukken.', 'Zet net onder water en kook 20 min.', 'Pureer glad, roer de room erdoor, breng op smaak en serveer warm.'],
        ar: ['قشّر الجزر والبطاطس والكوسا والبصل وقطّعها.', 'اغمُرها بالماء واسلقها ٢٠ دقيقة بعد الغليان.', 'اطحن الحساء حتى يصبح ناعماً، أضف الكريمة وعدّل الملح والفلفل وقدّمه ساخناً.'],
        it: ['Pela e taglia a pezzi carote, patate, zucchine e cipolla.', 'Copri a filo d’acqua e cuoci per 20 min dal bollore.', 'Frulla, aggiungi la panna, regola di sale e pepe e servi ben calda.']
      }
    },
    shakshuka: {
      n: ['Shakshuka Skillet Eggs', 'Shakshuka (pochierte Eier in Tomaten-Paprika-Sauce)', 'Shakshuka de huevos con tomate y pimiento', 'Shakshuka', 'شكشوكة البيض بالطماطم والفلفل', 'Shakshuka di uova al pomodoro e peperoni'],
      s: {
        en: ['Sauté sliced onion and bell pepper for 5 min in a deep skillet.', 'Add chopped tomatoes, spices, salt, and pepper; simmer 10 min.', 'Crack eggs into small wells, cover, and cook 5–7 min until whites set.'],
        de: ['Zwiebel- und Paprikastreifen 5 Min. in einer tiefen Pfanne anbraten.', 'Gehackte Tomaten und Gewürze zugeben und 10 Min. einkochen.', 'Mulden formen, Eier hineinschlagen und zugedeckt 5–7 Min. stocken lassen.'],
        es: ['Sofríe cebolla y pimiento en tiras durante 5 min en una sartén honda.', 'Añade el tomate troceado, especias, sal y pimienta, y cocina 10 min.', 'Haz huecos, casca los huevos, tapa y cuaja 5–7 min.'],
        nl: ['Bak ui en paprikareepjes 5 min in een diepe koekenpan.', 'Voeg tomatenblokjes en kruiden toe en laat 10 min sudderen.', 'Maak kuiltjes, breek de eieren erin en gaar afgedekt 5–7 min.'],
        ar: ['شوّح شرائح البصل والفلفل الحلو ٥ دقائق في مقلاة عميقة.', 'أضف الطماطم المقطعة والتوابل والملح والفلفل واتركها تتسبك ١٠ دقائق.', 'اصنع فجوات صغيرة واكسر البيض فيها، ثم غطِّ المقلاة واطهِها ٥ إلى ٧ دقائق.'],
        it: ['Soffriggi cipolla e peperone a listarelle per 5 min in una padella capiente.', 'Unisci la polpa di pomodoro, spezie, sale e pepe e cuoci 10 min.', 'Crea degli incavi, sguscia le uova, copri e cuoci per 5–7 min.']
      }
    },
    ratatouille: {
      n: ['Provençal Ratatouille & Rice', 'Ratatouille mit Reis', 'Ratatouille provenzal con arroz', 'Ratatouille met rijst', 'راتاتوي الخضار مع الأرز', 'Ratatouille di verdure con riso'],
      s: {
        en: ['Dice zucchini, tomatoes, bell pepper, and onion.', 'Sauté onion 3 min, add pepper and zucchini 10 min, then tomatoes covered for 20 min.', 'Serve alongside freshly cooked rice.'],
        de: ['Zucchini, Tomaten, Paprika und Zwiebel würfeln.', 'Zwiebel 3 Min. dünsten, Paprika und Zucchini 10 Min. mitbraten, dann Tomaten zugedeckt 20 Min. schmoren.', 'Mit separat gekochtem Reis servieren.'],
        es: ['Corta calabacín, tomates, pimiento y cebolla en dados.', 'Sofríe la cebolla 3 min, añade pimiento y calabacín 10 min, y luego el tomate tapado 20 min.', 'Sirve acompañado del arroz cocido.'],
        nl: ['Snijd courgette, tomaten, paprika en ui in blokjes.', 'Fruit de ui 3 min, bak paprika en courgette 10 min mee en stoof met tomaat afgedekt 20 min.', 'Serveer met apart gekookte rijst.'],
        ar: ['قطّع الكوسا والطماطم والفلفل الحلو والبصل إلى مكعبات.', 'شوّح البصل ٣ دقائق، أضف الفلفل والكوسا ١٠ دقائق، ثم الطماطم واطهِها مغطاة ٢٠ دقيقة.', 'قدّمها مع الأرز المطبوخ.'],
        it: ['Taglia zucchine, pomodori, peperone e cipolla a dadini.', 'Soffriggi la cipolla 3 min, unisci peperone e zucchine 10 min, poi i pomodori coperti per 20 min.', 'Servi con il riso bollito a parte.']
      }
    },
    burrito: {
      n: ['Mexican Rice, Red Bean & Corn Bowl', 'Mexikanische Reis-Bowl mit Bohnen und Mais', 'Bol mexicano de arroz, alubias rojas y maíz', 'Mexicaanse rijstbowl met bonen en maïs', 'بول الأرز المكسيكي بالفاصوليا الحمراء والذرة', 'Bowl di riso, fagioli rossi e mais'],
      s: {
        en: ['Cook the rice. Drain beans and corn; dice bell pepper and tomatoes.', 'Warm beans, corn, and pepper for 5 min in a skillet with spices.', 'Assemble bowls with rice, warm bean mix, and fresh diced tomatoes.'],
        de: ['Reis kochen. Bohnen und Mais abgießen, Paprika und Tomaten würfeln.', 'Bohnen, Mais und Paprika 5 Min. mit Gewürzen in der Pfanne erhitzen.', 'Reis, warme Bohnenmischung und frische Tomaten in Schalen anrichten.'],
        es: ['Cuece el arroz. Escurre alubias y maíz; corta pimiento y tomates en dados.', 'Saltea alubias, maíz y pimiento 5 min con especias.', 'Monta el bol con arroz, la mezcla caliente y tomate fresco.'],
        nl: ['Kook de rijst. Laat bonen en maïs uitlekken; snijd paprika en tomaat in blokjes.', 'Verwarm bonen, maïs en paprika 5 min met kruiden in een koekenpan.', 'Verdeel rijst, warme bonenmix en verse tomaat over kommen.'],
        ar: ['اطهِ الأرز. صفِّ الفاصوليا الحمراء والذرة، وقطّع الفلفل والطماطم مكعبات.', 'سخّن الفاصوليا والذرة والفلفل ٥ دقائق في المقلاة مع التوابل.', 'رتّب الطبق: الأرز ثم الخليط الدافئ ومكعبات الطماطم الطازجة.'],
        it: ['Cuoci il riso. Scola fagioli e mais; taglia peperone e pomodori a dadini.', 'Scalda fagioli, mais e peperone in padella per 5 min con spezie.', 'Componi la ciotola con riso, mix caldo e pomodori freschi.']
      }
    },
    pastachamp: {
      n: ['Creamy Garlic Mushroom Pasta', 'Cremige Champignon-Pasta', 'Pasta cremosa con champiñones', 'Romige champignonpasta', 'معكرونة كريمية بالفطر والثوم', 'Pasta cremosa ai funghi'],
      s: {
        en: ['Boil the pasta. Sauté sliced mushrooms and minced garlic for 7 min.', 'Stir in cream for 3 min, toss with drained pasta, and serve.'],
        de: ['Nudeln kochen. Geschnittene Champignons und Knoblauch 7 Min. goldbraun braten.', 'Crème fraîche 3 Min. unterrühren, mit den Nudeln mischen und servieren.'],
        es: ['Cuece la pasta. Dora los champiñones laminados con el ajo 7 min.', 'Añade la nata 3 min, mezcla con la pasta escurrida y sirve.'],
        nl: ['Kook de pasta. Bak plakjes champignon en knoflook 7 min goudbruin.', 'Roer de room er 3 min door, meng met de pasta en serveer.'],
        ar: ['اسلق المعكرونة. حمّر شرائح الفطر والثوم ٧ دقائق في المقلاة.', 'أضف الكريمة لمدة ٣ دقائق، ثم اخلطها مع المعكرونة المصفاة وقدّمها.'],
        it: ['Cuoci la pasta. Rosola i funghi affettati con l’aglio per 7 min.', 'Unisci la panna per 3 min, salta con la pasta scolata e servi.']
      }
    },
    'poulet-creme': {
      n: ['Creamy Mushroom Chicken & Rice', 'Hähnchen in Champignon-Rahmsauce mit Reis', 'Pollo a la crema con champiñones y arroz', 'Romige kip met champignons en rijst', 'دجاج بالكريمة والفطر مع الأرز', 'Pollo alla crema e funghi con riso'],
      s: {
        en: ['Cook the rice. Brown chicken pieces for 6 min, then add sliced mushrooms for 4 min.', 'Pour in cream, season, simmer gently for 6 min, and serve over rice.'],
        de: ['Reis kochen. Hähnchenstücke 6 Min. anbraten, Champignons 4 Min. mitbraten.', 'Crème fraîche zugeben, würzen, 6 Min. sanft köcheln und zum Reis servieren.'],
        es: ['Cuece el arroz. Dora el pollo troceado 6 min y añade los champiñones 4 min.', 'Vierte la nata, salpimienta, cocina 6 min a fuego suave y sirve con arroz.'],
        nl: ['Kook de rijst. Bak stukjes kip 6 min goudbruin en bak champignons 4 min mee.', 'Voeg de room toe, kruid, laat 6 min zachtjes sudderen en serveer met rijst.'],
        ar: ['اطهِ الأرز. حمّر قطع الدجاج ٦ دقائق ثم أضف الفطر لمدة ٤ دقائق.', 'اسكب الكريمة وتبّل بالملح والفلفل واتركها ٦ دقائق على نار هادئة، وقدّمها مع الأرز.'],
        it: ['Cuoci il riso. Rosola i bocconcini di pollo per 6 min, poi unisci i funghi per 4 min.', 'Versa la panna, sala, pepa e sobbolli 6 min a fuoco dolce. Servi con il riso.']
      }
    },
    steakpdt: {
      n: ['Seared Beef Patties, Sautéed Potatoes & Green Beans', 'Hacksteak mit Bratkartoffeln und grünen Bohnen', 'Hamburguesa casera con patatas salteadas y judías verdes', 'Runderburger met gebakken aardappelen en sperziebonen', 'ستيك لحم مفروم مع البطاطس المحمرة والفاصوليا الخضراء', 'Hamburger di manzo con patate saltate e fagiolini'],
      s: {
        en: ['Parboil diced potatoes 8 min, then crisp in a skillet for 14 min.', 'Boil green beans 8 min in salted water and sear beef patties 3–4 min per side.'],
        de: ['Kartoffelwürfel 8 Min. vorkochen und anschließend 14 Min. knusprig braten.', 'Grüne Bohnen 8 Min. kochen und Hacksteaks 3–4 Min. pro Seite braten.'],
        es: ['Cuece las patatas en dados 8 min y dóralas 14 min en la sartén.', 'Cuece las judías verdes 8 min en agua con sal y marca la carne 3–4 min por lado.'],
        nl: ['Kook aardappelblokjes 8 min voor en bak ze daarna 14 min goudbruin.', 'Kook de sperziebonen 8 min en bak de burgers 3–4 min per kant.'],
        ar: ['اسلق مكعبات البطاطس ٨ دقائق ثم حمّرها ١٤ دقيقة في المقلاة.', 'اسلق الفاصوليا الخضراء ٨ دقائق في ماء مملح، واشوِ أقراص اللحم ٣ إلى ٤ دقائق لكل وجه.'],
        it: ['Sbollenta le patate a cubetti per 8 min, poi rosolale in padella per 14 min.', 'Lessa i fagiolini 8 min in acqua salata e cuoci gli hamburger 3–4 min per lato.']
      }
    },
    dahlcorail: {
      n: ['Coconut Red Lentil Dal & Rice', 'Rotes Linsen-Dal mit Kokosmilch', 'Dahl de lentejas rojas con leche de coco', 'Rode linzendahl met kokosmelk en rijst', 'دال العدس الأحمر بحليب جوز الهند مع الأرز', 'Dahl di lenticchie rosse al latte di cocco'],
      s: {
        en: ['Rinse red lentils. Sauté chopped onion 3 min with curry powder.', 'Add lentils, chopped tomatoes, coconut milk, and a cup of water.', 'Simmer gently 15 min, stirring occasionally, and serve with cooked rice.'],
        de: ['Rote Linsen abspülen. Zwiebel 3 Min. mit Currypulver anschwitzen.', 'Linsen, gehackte Tomaten, Kokosmilch und ein Glas Wasser zugeben.', '15 Min. unter Rühren sanft köcheln und mit gekochtem Reis servieren.'],
        es: ['Enjuaga las lentejas rojas. Sofríe la cebolla picada 3 min con el curry.', 'Añade lentejas, tomate troceado, leche de coco y un vaso de agua.', 'Cocina 15 min a fuego suave removiendo y sirve con el arroz.'],
        nl: ['Spoel de rode linzen af. Fruit de ui 3 min met kerriepoeder.', 'Voeg linzen, tomatenblokjes, kokosmelk en een glas water toe.', 'Laat 15 min zachtjes pruttelen onder af en toe roeren en serveer met rijst.'],
        ar: ['اغسل العدس الأحمر. شوّح البصل المفروم ٣ دقائق مع الكاري.', 'أضف العدس والطماطم المقطعة وحليب جوز الهند وكوب ماء.', 'اتركه يطهى ١٥ دقيقة على نار هادئة مع التقليب وقدّمه مع الأرز.'],
        it: ['Sciacqua le lenticchie rosse. Sofrigi la cipolla 3 min con il curry.', 'Unisci lenticchie, polpa di pomodoro, latte di cocco e un bicchiere d’acqua.', 'Sobbolli 15 min a fuoco dolce mescolando e servi con il riso.']
      }
    },
    choulardons: {
      n: ['Braised Cabbage, Potatoes & Smoked Bacon Skillet', 'Schmorkohl-Pfanne mit Kartoffeln und Speck', 'Salteado de col, patatas y bacon ahumado', 'Stoofpan van witte kool, aardappel en spekjes', 'مقلاة الملفوف والبطاطس واللحم المقدد المدخن', 'Padellata di cavolo, patate e pancetta affumicata'],
      s: {
        en: ['Shred cabbage and onion; cube potatoes and carrots.', 'Brown the bacon lardons in a large skillet, add vegetables and half a cup of water.', 'Cover and braise 20 min over medium heat, stirring until tender.'],
        de: ['Weißkohl und Zwiebel streifig schneiden, Kartoffeln und Karotten würfeln.', 'Speckwürfel in einer großen Pfanne auslassen, Gemüse und ein halbes Glas Wasser zugeben.', 'Zugedeckt 20 Min. bei mittlerer Hitze weich schmoren.'],
        es: ['Corta en tiras la col y la cebolla; trocea patatas y zanahorias.', 'Dora el bacon en una sartén amplia, añade las verduras y medio vaso de agua.', 'Tapa y cocina 20 min a fuego medio removiendo hasta que esté tierno.'],
        nl: ['Snijd witte kool en ui fijn, snijd aardappelen en wortel in blokjes.', 'Bak de spekreepjes in een ruime pan, voeg groenten en een half glas water toe.', 'Dek af en stoof 20 min op middelhoog vuur tot alles zacht is.'],
        ar: ['افرم الملفوف والبصل شرائح، وقطّع البطاطس والجزر مكعبات.', 'حمّر اللحم المقدد في مقلاة كبيرة، ثم أضف الخضار ونصف كوب ماء.', 'غطِّ المقلاة واطهِ لمدة ٢٠ دقيقة على نار متوسطة حتى تنضج الخضار تماماً.'],
        it: ['Affetta cavolo e cipolla, taglia patate e carote a cubetti.', 'Rosola la pancetta in un tegame capiente, unisci le verdure e mezzo bicchiere d’acqua.', 'Copri e stufa per 20 min a fuoco medio mescolando finché risultano tenere.']
      }
    },
    polentasard: {
      n: ['Creamy Polenta with Tomato Sauce & Sardines', 'Cremige Polenta mit Sardinen und Tomatensauce', 'Polenta cremosa con sardinas y salsa de tomate', 'Romige polenta met sardines en tomatensaus', 'بولينتا كريمية بصلصة الطماطم والسردين', 'Polenta cremosa con sardine e salsa di pomodoro'],
      s: {
        en: ['Simmer tomato passata with crushed garlic over low heat for 8 min.', 'Whisk polenta into 4 parts boiling salted water and stir for 5 min.', 'Serve piping hot topped with garlic tomato sauce and drained sardines.'],
        de: ['Passierte Tomaten mit zerdrücktem Knoblauch 8 Min. sanft köcheln.', 'Polenta in die vierfache Menge kochendes Salzwasser einrühren und 5 Min. quellen lassen.', 'Heiße Polenta mit Tomatensauce und abgetropften Sardinen anrichten.'],
        es: ['Calienta el tomate triturado con el ajo machacado 8 min a fuego suave.', 'Vierte la polenta en lluvia en 4 partes de agua hirviendo con sal y remueve 5 min.', 'Sirve la polenta caliente cubierta con la salsa de tomate y las sardinas escurridas.'],
        nl: ['Verwarm de gezeefde tomaten met geperste knoflook 8 min op laag vuur.', 'Strooi de polenta al roerend in 4 delen kokend gezouten water en roer 5 min.', 'Serveer warm met tomatensaus en uitgelekte sardines.'],
        ar: ['سخّن صلصة الطماطم مع الثوم المهروس ٨ دقائق على نار هادئة.', 'أضف البولينتا تدريجياً إلى ٤ أضعاف حجمها من الماء المغلي المملح وحرّك ٥ دقائق.', 'قدّم البولينتا ساخنة مغطاة بصلصة الطماطم وقطع السردين المصفاة.'],
        it: ['Scalda la passata di pomodoro con l’aglio schiacciato per 8 min a fuoco dolce.', 'Versa la polenta a pioggia in 4 volumi d’acqua bollente salata e mescola 5 min.', 'Servi la polenta ben calda con salsa di pomodoro e sardine sgocciolate.']
      }
    },
    magretmiel: {
      n: ['Honey-Glazed Roast Duck Breast & Sweet Potato Mash', 'Rosa Entenbrust mit Honig und Süßkartoffelstampf', 'Magret de pato a la miel con boniato', 'Eendenborst met honing en zoete-aardappelpuree', 'صدر بط محمر بالعسل مع البطاطا الحلوة المهروسة', 'Petto d’anatra al miele con schiacciata di patate dolci'],
      tip: [
        'Rest the duck breast for 5 minutes under foil before slicing so it stays rosy and juicy.',
        'Die Entenbrust vor dem Aufschneiden 5 Minuten unter Alufolie ruhen lassen, damit sie saftig bleibt.',
        'Deja reposar el magret 5 minutos bajo papel de aluminio antes de filetearlo para que quede jugoso.',
        'Laat de eendenborst 5 minuten rusten onder aluminiumfolie voor het aansnijden zodat het vlees sappig blijft.',
        'اترك صدر البط يرتاح ٥ دقائق تحت ورق القصدير قبل تقطيعه ليحافظ على عصارته.',
        'Lascia riposare il petto d’anatra 5 minuti sotto un foglio d’alluminio prima di affettarlo.'
      ],
      s: {
        en: ['Score the duck skin. Cube sweet potatoes and boil 15 min (or roast 25 min).', 'Sear duck skin-side down 8 min over medium heat, draining fat, then 4 min flesh-side.', 'Brush with honey off the heat, mash sweet potatoes with butter, and serve with salad.'],
        de: ['Haut der Entenbrust rautenförmig einschneiden. Süßkartoffel würfeln und 15 Min. kochen.', 'Entenbrust 8 Min. auf der Hautseite braten, Fett abgießen, dann 4 Min. wenden.', 'Mit Honig glasieren, Süßkartoffel mit Butter stampfen und mit Salat servieren.'],
        es: ['Marca la piel del magret en rombos. Cuece el boniato en dados 15 min.', 'Cocina el magret 8 min del lado de la piel retirando la grasa, y 4 min del otro lado.', 'Glasea con miel fuera del fuego, machaca el boniato con mantequilla y sirve con ensalada.'],
        nl: ['Snijd het vel van de eendenborst kruislings in. Kook blokjes zoete aardappel 15 min.', 'Bak de eend 8 min op de velkant (schenk vet af) en 4 min op de vleeskant.', 'Bestrijk met honing, stamp de zoete aardappel met boter en serveer met salade.'],
        ar: ['اصنع خطوطاً متقاطعة في جلد البط. اسلق مكعبات البطاطا الحلوة ١٥ دقيقة.', 'اطهِ صدر البط ٨ دقائق على جهة الجلد مع إزالة الدهن الزائد، ثم ٤ دقائق على الجهة الأخرى.', 'ادهنه بالعسل بعيداً عن النار، اهرس البطاطا الحلوة بالزبدة وقدّمه مع السلطة.'],
        it: ['Incidi la pelle dell’anatra a rombi. Lessa la patata dolce a cubetti per 15 min.', 'Rosola il petto 8 min dal lato della pelle eliminando il grasso, poi 4 min dall’altro lato.', 'Spennella di miele, schiaccia la patata dolce con il burro e servi con l’insalata.']
      }
    },
    bavettechamp: {
      n: ['Seared Flank Steak, Garlic Mushrooms & Sweet Potato Mash', 'Flanksteak mit Knoblauchpilzen und Süßkartoffelstampf', 'Vacío de ternera con champiñones y puré de boniato', 'Gebakken bavette met champignons en zoete aardappel', 'ستيك بقري محمر مع الفطر بالثوم وبيوريه البطاطا الحلوة', 'Bavetta di manzo con funghi e purè di patate dolci'],
      s: {
        en: ['Peel and boil cubed sweet potatoes 15 min in salted water, then mash with butter and cream.', 'Sauté sliced mushrooms with garlic over high heat for 7 min.', 'Sear flank steak 2–3 min per side in a hot skillet, pepper generously, and serve.'],
        de: ['Süßkartoffeln schälen, würfeln, 15 Min. kochen und mit Butter und Crème fraîche stampfen.', 'Champignons mit Knoblauch 7 Min. kräftig anbraten.', 'Steak in einer heißen Pfanne 2–3 Min. pro Seite braten, pfeffern und sofort servieren.'],
        es: ['Cuece el boniato pelado en cubos 15 min y machácalo con mantequilla y nata.', 'Saltea los champiñones con el ajo 7 min a fuego vivo.', 'Marca la carne 2–3 min por lado en sartén bien caliente, salpimienta y sirve.'],
        nl: ['Kook blokjes zoete aardappel 15 min gaar en stamp met boter en room.', 'Bak de champignons met knoflook 7 min op hoog vuur.', 'Schroei de bavette 2–3 min per kant dicht in een hete pan, peper en serveer.'],
        ar: ['قشّر البطاطا الحلوة واسلقها ١٥ دقيقة ثم اهرسها مع الزبدة والكريمة.', 'قلّب الفطر مع الثوم ٧ دقائق على نار عالية.', 'حمّر شريحة اللحم دقيقتين إلى ٣ دقائق لكل وجه في مقلاة ساخنة، تبّلها وقدّمها فوراً.'],
        it: ['Lessa la patata dolce a cubetti per 15 min, poi schiacciala con burro e panna.', 'Salta i funghi con l’aglio a fiamma viva per 7 min.', 'Scotta la bavetta 2–3 min per lato in padella rovente, pepa e servi subito.']
      }
    },
    risottocrev: {
      n: ['Creamy Shrimp, White Wine & Parmesan Risotto', 'Cremiges Garnelen-Risotto mit Weißwein und Parmesan', 'Risotto cremoso de langostinos y parmesano', 'Romige garnalenrisotto met witte wijn en Parmezaan', 'ريزوتو كريمي بالروبيان والبارميزان', 'Risotto cremoso ai gamberi e parmigiano'],
      tip: [
        'Add hot water or broth one ladleful at a time while stirring so the rice releases its creamy starch.',
        'Heißes Wasser oder Brühe Kelle für Kelle unterrühren, damit der Reis seine Stärke cremig abgibt.',
        'Añade el agua bien caliente cazo a cazo removiendo para que el arroz suelte su almidón cremoso.',
        'Voeg heet water lepel voor lepel toe zodat het zetmeel vrijkomt zonder de korrel te breken.',
        'أضف الماء الساخن مغرفة تلو الأخرى مع التقليب ليُطلق الأرز نشاه ويصبح كريمياً.',
        'Aggiungi acqua ben calda un mestolo alla volta per mantecare l’amido senza rompere il chicco.'
      ],
      s: {
        en: ['Soften chopped onion in butter 3 min, toast rice 2 min, and deglaze with white wine.', 'Add hot water ladle by ladle over 18 min, stirring regularly.', 'Sauté shrimp 3 min, fold Parmesan into the risotto, and top with shrimp.'],
        de: ['Gehackte Zwiebel 3 Min. in Butter dünsten, Reis 2 Min. glasig rühren und mit Weißwein ablöschen.', '18 Min. lang Kelle für Kelle heißes Wasser unterrühren.', 'Garnelen 3 Min. braten, Parmesan unter den Reis ziehen und Garnelen darauf anrichten.'],
        es: ['Pocha la cebolla en mantequilla 3 min, nacara el arroz 2 min y desglasa con vino blanco.', 'Añade agua caliente cazo a cazo durante 18 min sin dejar de remover.', 'Saltea los langostinos 3 min, mezcla el parmesano con el arroz y corona con los langostinos.'],
        nl: ['Fruit de ui 3 min in boter, bak de rijst 2 min mee en blus af met witte wijn.', 'Voeg gedurende 18 min lepel voor lepel heet water toe terwijl je roert.', 'Bak de garnalen 3 min, roer de Parmezaan door de risotto en leg de garnalen erop.'],
        ar: ['شوّح البصل المفروم في الزبدة ٣ دقائق، أضف الأرز دقيقتين ثم اسكب النبيذ الأبيض (أو المرق).', 'أضف الماء الساخن مغرفة تلو الأخرى لمدة ١٨ دقيقة مع التحريك.', 'شوّح الروبيان ٣ دقائق، اخلط البارميزان مع الأرز وضع الروبيان على الوجه.'],
        it: ['Appassisci la cipolla nel burro 3 min, tosta il riso 2 min e sfuma con il vino bianco.', 'Aggiungi acqua calda un mestolo alla volta per 18 min mescolando.', 'Salta i gamberi 3 min, manteca il riso con il parmigiano e guarnisci con i gamberi.']
      }
    },
    stjacquesriz: {
      n: ['Pan-Seared Scallops in White Wine Cream & Rice', 'Gebratene Jakobsmuscheln in Weißweinrahm mit Reis', 'Vieiras salteadas con crema al vino blanco y arroz', 'Gebakken sint-jakobsschelpen in wittewijnsaus met rijst', 'محار سان جاك محمر بصلصة الكريمة مع الأرز', 'Capesante scottate con crema al vino bianco e riso'],
      tip: [
        'Pat the scallops thoroughly dry on paper towels before searing so they develop a golden crust.',
        'Jakobsmuscheln vor dem Braten gründlich mit Küchenpapier trocken tupfen für eine schöne Kruste.',
        'Seca muy bien las vieiras con papel absorbente antes de dorarlas para lograr una costra dorada.',
        'Dep de sint-jakobsschelpen goed droog met keukenpapier voor een mooi goudbruin korstje.',
        'جفّف المحار جيداً بورق المطبخ قبل التحمير للحصول على طبقة ذهبية شهية.',
        'Tampona bene le capesante con carta assorbente prima di scottarle per una crosticina dorata.'
      ],
      s: {
        en: ['Cook the rice. Thaw and pat scallops thoroughly dry.', 'Sear scallops 90 sec per side in foaming butter and keep warm.', 'Deglaze skillet with white wine 2 min, stir in cream 3 min, and spoon over scallops and rice.'],
        de: ['Reis kochen. Jakobsmuscheln auftauen und sorgfältig trocken tupfen.', 'Je Seite 90 Sek. in heißer Butter braten und warm halten.', 'Pfanne mit Weißwein ablöschen, Crème fraîche 3 Min. einkochen und mit Reis anrichten.'],
        es: ['Cuece el arroz. Descongela y seca muy bien las vieiras.', 'Marca las vieiras 1 min 30 por lado en mantequilla caliente y reserva.', 'Desglasa con vino blanco 2 min, añade la nata 3 min y napa las vieiras sobre el arroz.'],
        nl: ['Kook de rijst. Ontdooi de sint-jakobsschelpen en dep ze goed droog.', 'Bak ze 1,5 min per kant in hete boter en houd warm.', 'Blus de pan af met witte wijn (2 min), voeg room toe (3 min) en serveer op de rijst.'],
        ar: ['اطهِ الأرز، وجفف محار سان جاك جيداً بورق المطبخ.', 'حمّر المحار دقيقة ونصف لكل وجه في الزبدة الساخنة واحتفظ به دافئاً.', 'أضف النبيذ الأبيض للمقلاة دقيقتين ثم الكريمة ٣ دقائق، واسكب الصلصة فوق المحار والأرز.'],
        it: ['Cuoci il riso. Scongela e asciuga bene le capesante.', 'Scotta le capesante 1 min e mezzo per lato nel burro caldo e tienile in caldo.', 'Sfuma il fondo con vino bianco 2 min, unisci la panna 3 min e nappa le capesante sul riso.']
      }
    },
    bolsaumonavo: {
      n: ['Gourmet Smoked Salmon, Avocado & Soft-Boiled Egg Bowl', 'Gourmet-Bowl mit Räucherlachs, Avocado und Reis', 'Bol gourmet de salmón ahumado, aguacate y arroz', 'Gourmetbowl met gerookte zalm, avocado en rijst', 'بول السلمون المدخن والأفوكادو والأرز', 'Bowl gourmet con salmone affumicato, avocado e riso'],
      s: {
        en: ['Cook rice and let cool slightly. Boil eggs 6 min for jammy yolks.', 'Slice avocado and cut smoked salmon into strips.', 'Assemble bowls with rice, salad greens, avocado, smoked salmon, and halved soft-boiled egg.'],
        de: ['Reis kochen und leicht abkühlen lassen. Eier 6 Min. wachsweich kochen.', 'Avocado und Räucherlachs in Streifen schneiden.', 'Reis, Salat, Avocado, Lachs und halbiertes Ei in einer Bowl anrichten.'],
        es: ['Cuece el arroz y deja templar. Cuece los huevos 6 min en agua hirviendo.', 'Lamina el aguacate y corta el salmón ahumado en tiras.', 'Monta el bol con arroz, lechuga, aguacate, salmón y el huevo partido por la mitad.'],
        nl: ['Kook de rijst en laat iets afkoelen. Kook de eieren 6 min zacht.', 'Snijd de avocado in plakjes en de gerookte zalm in reepjes.', 'Vul een kom met rijst, sla, avocado, zalm en het gehalveerde eitje.'],
        ar: ['اطهِ الأرز واتركه يدفأ قليلاً، واسلق البيض ٦ دقائق ليبقى الصفار طرياً.', 'قطّع الأفوكادو والسلمون المدخن إلى شرائح.', 'رتّب الطبق: الأرز والسلطة والأفوكادو والسلمون والبيضة مقسومة نصفين.'],
        it: ['Cuoci il riso e lascialo intiepidire. Cuoci le uova per 6 min (barzotte).', 'Affetta l’avocado e taglia il salmone affumicato a striscioline.', 'Componi la bowl con riso, insalata, avocado, salmone e l’uovo diviso a metà.']
      }
    },
    pateschevre: {
      n: ['Warm Goat Cheese, Honey & Toasted Walnut Pasta', 'Pasta mit warmem Ziegenkäse, Honig und Walnüssen', 'Pasta con queso de cabra fundido, miel y nueces', 'Pasta met warme geitenkaas, honing en walnoten', 'معكرونة بجبن الماعز الدافئ والعسل والجوز', 'Pasta con caprino caldo, miele e noci'],
      s: {
        en: ['Boil the pasta. Roughly chop walnuts and dry-toast 2 min in a skillet.', 'Melt goat cheese with cream over low heat for 3 min, add honey and black pepper.', 'Toss with pasta, scatter toasted walnuts, and serve with green salad.'],
        de: ['Nudeln kochen. Walnüsse grob hacken und 2 Min. ohne Fett rösten.', 'Ziegenkäse mit Crème fraîche 3 Min. sanft schmelzen, Honig und Pfeffer einrühren.', 'Mit den Nudeln mischen, Nüsse darüberstreuen und mit Salat servieren.'],
        es: ['Cuece la pasta. Trocea las nueces y tuéstalas 2 min en seco.', 'Funde el queso de cabra con la nata a fuego suave 3 min, añade miel y pimienta.', 'Mezcla con la pasta, espolvorea las nueces y acompaña con ensalada.'],
        nl: ['Kook de pasta. Hak de walnoten grof en rooster ze 2 min in een droge pan.', 'Smelt de geitenkaas 3 min zachtjes met de room, voeg honing en peper toe.', 'Meng door de pasta, bestrooi met walnoten en serveer met groene salade.'],
        ar: ['اسلق المعكرونة، وافرم الجوز خشناً وحمّصه دقيقتين في مقلاة جافة.', 'أذب جبن الماعز مع الكريمة على نار هادئة ٣ دقائق، وأضف العسل والفلفل الأسود.', 'اخلط مع المعكرونة، زيّن بالجوز المحمص وقدّمها مع السلطة الخضراء.'],
        it: ['Cuoci la pasta. Spezzetta le noci e tostale 2 min a secco.', 'Fondi il caprino con la panna a fuoco dolce per 3 min, unisci miele e pepe.', 'Condisci la pasta, completa con le noci e servi con insalata verde.']
      }
    },
    veloutebutternut: {
      n: ['Creamy Butternut Squash Soup & Toasted Pumpkin Seeds', 'Cremige Butternut-Kürbissuppe mit Kürbiskernen', 'Crema de calabaza con queso cremoso y pipas', 'Romige flespompoensoep met pompoenpitten', 'شوربة قرع الباترنات الكريمية ببذور اليقطين', 'Vellutata di zucca butternut e semi di zucca'],
      s: {
        en: ['Peel and cube the butternut squash; chop the onion.', 'Sweat onion 3 min in a pot, add squash, cover just with water, and simmer 22 min.', 'Blend smooth with cream cheese, season, and top with toasted pumpkin seeds.'],
        de: ['Butternut-Kürbis schälen und würfeln, Zwiebel hacken.', 'Zwiebel 3 Min. anschwitzen, Kürbis zugeben, knapp mit Wasser bedecken und 22 Min. kochen.', 'Mit Frischkäse fein pürieren, abschmecken und mit gerösteten Kürbiskernen bestreuen.'],
        es: ['Pela y corta la calabaza en cubos; pica la cebolla.', 'Rehoga la cebolla 3 min, añade la calabaza, cubre con agua a ras y cuece 22 min.', 'Tritura con el queso crema, salpimienta y decora con pipas de calabaza tostadas.'],
        nl: ['Schil en snijd de flespompoen in blokjes; snipper de ui.', 'Fruit de ui 3 min, voeg pompoen toe, zet net onder water en kook 22 min.', 'Pureer glad met roomkaas, kruid en bestrooi met geroosterde pompoenpitten.'],
        ar: ['قشّر قرع الباترنات وقطّعه مكعبات، وافرم البصل.', 'شوّح البصل ٣ دقائق في قدر، أضف القرع واغمره بالماء واطهه ٢٢ دقيقة.', 'اطحن الحساء مع الجبن الكريمي، تبّله وزيّنه ببذور اليقطين المحمصة.'],
        it: ['Pela e taglia la zucca a cubetti; trita la cipolla.', 'Rosola la cipolla 3 min, unisci la zucca, copri a filo d’acqua e cuoci 22 min.', 'Frulla con il formaggio spalmabile, regola di sale e pepe e completa con semi di zucca.']
      }
    },
    wokudon: {
      n: ['Smoked Tofu, Napa Cabbage & Sesame Udon Stir-Fry', 'Udon-Wok mit Räuchertofu, Chinakohl und Sesam', 'Wok de fideos udon con tofu ahumado y sésamo', 'Udon-wok met gerookte tofu, Chinese kool en sesam', 'ووك نودلز أودون بالتوفو المدخن والسمسم', 'Wok di udon con tofu affumicato, cavolo cinese e sesamo'],
      s: {
        en: ['Shred Napa cabbage, julienne carrots, and dice smoked tofu.', 'Stir-fry smoked tofu 4 min over high heat, then add vegetables for 5 min.', 'Toss in drained udon noodles and soy sauce for 3 min; sprinkle with sesame seeds.'],
        de: ['Chinakohl streifig schneiden, Karotten stiften, Räuchertofu würfeln.', 'Tofu 4 Min. im Wok scharf anbraten, Gemüse 5 Min. mitbraten.', 'Abgetropfte Udon-Nudeln und Sojasauce 3 Min. schwenken und mit Sesam bestreuen.'],
        es: ['Corta la col china en tiras, las zanahorias en bastones y el tofu en dados.', 'Saltea el tofu a fuego fuerte 4 min y añade las verduras 5 min.', 'Incorpora los fideos udon y la salsa de soja 3 min, y espolvorea con sésamo.'],
        nl: ['Snijd Chinese kool in reepjes, wortel in lucifers en gerookte tofu in blokjes.', 'Roerbak de tofu 4 min op hoog vuur en bak de groenten 5 min mee.', 'Meng de udon en sojasaus er 3 min door en bestrooi met sesamzaad.'],
        ar: ['قطّع الملفوف الصيني شرائح والجزر عيداناً والتوفو المدخن مكعبات.', 'شوّح التوفو ٤ دقائق على نار عالية في الووك، ثم أضف الخضار لمدة ٥ دقائق.', 'أضف نودلز الأودون وصلصة الصويا ٣ دقائق، وزيّن ببذور السمسم.'],
        it: ['Affetta il cavolo cinese, taglia le carote a julienne e il tofu a cubetti.', 'Salta il tofu a fiamma viva per 4 min, poi unisci le verdure per 5 min.', 'Aggiungi gli udon scolati e la salsa di soia per 3 min, poi spolvera di sesamo.']
      }
    },
    patesthonolives: {
      n: ['Tagliatelle with Tuna, Cherry Tomatoes, Black Olives & Basil', 'Tagliatelle mit Thunfisch, Kirschtomaten und Oliven', 'Tagliatelle con atún, tomates cherry, aceitunas y albahaca', 'Tagliatelle met tonijn, cherrytomaten en olijven', 'معكرونة تالياتيلي بالتونة والطماطم الكرزية والزيتون', 'Tagliatelle con tonno, pomodorini, olive nere e basilico'],
      s: {
        en: ['Cook tagliatelle al dente in boiling salted water.', 'Sauté minced garlic and halved cherry tomatoes in olive oil for 6 min.', 'Fold in flaked tuna and black olives, toss with pasta, and finish with fresh basil.'],
        de: ['Tagliatelle in Salzwasser bissfest kochen.', 'Gehackten Knoblauch und halbierte Kirschtomaten 6 Min. in Öl schwenken.', 'Thunfisch und Oliven zugeben, mit den Nudeln mischen und mit Basilikum garnieren.'],
        es: ['Cuece los tagliatelle al dente en agua con sal.', 'Saltea el ajo picado y los tomates cherry partidos por la mitad durante 6 min.', 'Añade el atún, las aceitunas negras, mezcla con la pasta y termina con albahaca fresca.'],
        nl: ['Kook de tagliatelle beetgaar in gezouten water.', 'Bak gehakte knoflook en gehalveerde cherrytomaten 6 min in wat olie.', 'Voeg tonijn en zwarte olijven toe, meng met de pasta en garneer met verse basilicum.'],
        ar: ['اسلق التالياتيلي في ماء مملح حتى تنضج.', 'شوّح الثوم المفروم والطماطم الكرزية المقسومة ٦ دقائق في زيت الزيتون.', 'أضف التونة والزيتون الأسود، اخلطها مع المعكرونة وزيّن بالريحان الطازج.'],
        it: ['Cuoci le tagliatelle al dente in acqua bollente salata.', 'Rosola l’aglio tritato e i pomodorini tagliati a metà per 6 min in olio.', 'Unisci tonno e olive nere, salta con le tagliatelle e profuma con basilico fresco.']
      }
    },
    gnocchisburrata: {
      n: ['Crispy Skillet Gnocchi with Cherry Tomatoes, Burrata & Arugula', 'Gebratene Gnocchi mit Kirschtomaten, Burrata und Rucola', 'Ñoquis salteados con tomates cherry, burrata y rúcula', 'Gebakken gnocchi met cherrytomaten, burrata en rucola', 'نيوكي محمر بالطماطم الكرزية والبوراتا والجرجير', 'Gnocchi dorati con pomodorini, burrata e rucola'],
      s: {
        en: ['Pan-fry gnocchi 6–8 min in a hot skillet with a drizzle of oil until golden.', 'Add halved cherry tomatoes for 3 min, then toss off the heat with pesto.', 'Plate over arugula and crown with torn fresh burrata and black pepper.'],
        de: ['Gnocchi 6–8 Min. in einer heißen Pfanne mit etwas Öl goldbraun braten.', 'Halbierte Kirschtomaten 3 Min. mitbraten, dann abseits vom Herd Pesto unterheben.', 'Auf Rucola anrichten und die gezupfte Burrata mit frischem Pfeffer daraufsetzen.'],
        es: ['Dora los ñoquis 6–8 min en una sartén caliente con un hilo de aceite.', 'Añade los tomates cherry cortados 3 min y mezcla fuera del fuego con el pesto.', 'Sirve sobre rúcula y coloca la burrata abierta en el centro con pimienta negra.'],
        nl: ['Bak de gnocchi 6–8 min goudbruin in een hete koekenpan met wat olie.', 'Bak gehalveerde cherrytomaten 3 min mee en meng van het vuur af met pesto.', 'Verdeel over de rucola en leg de gescheurde burrata in het midden.'],
        ar: ['حمّر النيوكي ٦ إلى ٨ دقائق في مقلاة ساخنة مع قليل من الزيت حتى يصبح ذهبياً.', 'أضف أنصاف الطماطم الكرزية ٣ دقائق، ثم اخلط بعيداً عن النار مع البيستو.', 'قدّمه فوق أوراق الجرجير وضع جبن البوراتا في المنتصف مع رشة فلفل أسود.'],
        it: ['Rosola gli gnocchi per 6–8 min in padella calda con un filo d’olio.', 'Unisci i pomodorini a metà per 3 min e condisci fuori dal fuoco con il pesto.', 'Impiatta sulla rucola e adagia al centro la burrata stracciata con pepe nero.']
      }
    },
    saladehalloumi: {
      n: ['Quinoa, Grilled Halloumi, Avocado, Pomegranate & Mint Bowl', 'Quinoa-Bowl mit Grill-Halloumi, Avocado und Granatapfel', 'Bol de quinoa, halloumi a la plancha, aguacate y granada', 'Quinoabowl met gegrilde halloumi, avocado en granaatappel', 'بول الكينوا مع جبن الحلوم المشوي والأفوكادو والرمان', 'Bowl di quinoa, halloumi grigliato, avocado e melagrana'],
      s: {
        en: ['Rinse and simmer quinoa 12 min in 2 parts salted water, then cool slightly.', 'Slice halloumi and sear 2 min per side in a hot skillet until golden.', 'Toss quinoa with diced avocado, warm halloumi, pomegranate seeds, mint, and lemon juice.'],
        de: ['Quinoa abspülen, 12 Min. in der doppelten Menge Salzwasser kochen und abkühlen lassen.', 'Halloumi in Scheiben schneiden und je Seite 2 Min. goldbraun braten.', 'Quinoa, gewürfelte Avocado, Halloumi, Granatapfelkerne, Minze und Zitronensaft anrichten.'],
        es: ['Enjuaga y cuece la quinoa 12 min en el doble de agua con sal; deja templar.', 'Corta el halloumi en lonchas y dóralo 2 min por lado en sartén caliente.', 'Combina quinoa, aguacate en dados, halloumi, granada, menta picada y zumo de limón.'],
        nl: ['Spoel de quinoa af, kook 12 min in twee delen gezouten water en laat afkoelen.', 'Snijd de halloumi in plakken en bak 2 min per kant goudbruin.', 'Meng quinoa, blokjes avocado, halloumi, granaatappelpitjes, munt en citroensap.'],
        ar: ['اغسل الكينوا واسلقها ١٢ دقيقة في ضعف حجمها من الماء المملح ثم اتركها تفتر.', 'قطّع جبن الحلوم شرائح واشوِه دقيقتين لكل وجه في مقلاة ساخنة حتى يتحمر.', 'اخلط الكينوا مع الأفوكادو والحلوم الدافئ وحبوب الرمان والنعناع وعصير الليمون.'],
        it: ['Sciacqua e cuoci la quinoa per 12 min nel doppio del volume d’acqua salata.', 'Affetta l’halloumi e griglialo 2 min per lato in padella ben calda.', 'Unisci quinoa, avocado a cubetti, halloumi caldo, chicchi di melagrana, menta e limone.']
      }
    },
    curryvertcrev: {
      n: ['Thai Green Shrimp Curry with Red Pepper & Basmati Rice', 'Grünes Thai-Garnelencurry mit Paprika und Basmatireis', 'Curry verde de langostinos con pimiento rojo y arroz basmati', 'Groene Thaise garnalencurry met paprika en basmatirijst', 'كاري الروبيان الأخضر مع الفلفل الأحمر وأرز البسمتي', 'Curry verde di gamberi con peperone rosso e riso basmati'],
      s: {
        en: ['Cook basmati rice. Thinly slice the red bell pepper.', 'Fry green curry paste 1 min in oil, add red pepper 4 min, then pour in coconut milk.', 'Add shrimp, simmer gently 4 min, and serve over basmati rice with fresh cilantro.'],
        de: ['Basmatireis kochen. Rote Paprika in feine Streifen schneiden.', 'Grüne Currypaste 1 Min. in Öl anrösten, Paprika 4 Min. mitbraten und Kokosmilch angießen.', 'Garnelen 4 Min. sanft ziehen lassen und mit frischem Koriander auf dem Reis servieren.'],
        es: ['Cuece el arroz basmati. Corta el pimiento rojo en tiras finas.', 'Sofríe la pasta de curry verde 1 min, añade el pimiento 4 min y vierte la leche de coco.', 'Incorpora los langostinos 4 min a fuego suave y sirve con arroz basmati y cilantro fresco.'],
        nl: ['Kook de basmatirijst. Snijd de rode paprika in dunne reepjes.', 'Fruit de groene currypasta 1 min, bak de paprika 4 min mee en schenk kokosmelk erbij.', 'Voeg garnalen toe, laat 4 min zachtjes garen en serveer met rijst en verse koriander.'],
        ar: ['اطهِ أرز البسمتي، وقطّع الفلفل الأحمر إلى شرائح رفيعة.', 'قلّب معجون الكاري الأخضر دقيقة في الزيت، أضف الفلفل ٤ دقائق ثم حليب جوز الهند.', 'أضف الروبيان واتركه ٤ دقائق على نار هادئة، وقدّمه مع أرز البسمتي والكزبرة الطازجة.'],
        it: ['Cuoci il riso basmati e taglia il peperone rosso a listarelle.', 'Rosola la pasta di curry verde 1 min, unisci il peperone 4 min e versa il latte di cocco.', 'Aggiungi i gamberi per 4 min a fuoco dolce e servi sul riso con coriandolo fresco.']
      }
    },
    filetmignoncidre: {
      n: ['Pork Tenderloin in Cider Cream Sauce with Apples & Potatoes', 'Schweinefilet in Cidre-Rahmsauce mit Äpfeln und Kartoffeln', 'Solomillo de cerdo a la sidra con manzanas y patatas', 'Varkenshaas in cider-roomsaus met appel en aardappelen', 'فيليه اللحم بصلصة التفاح والكريمة مع البطاطس', 'Filetto di maiale al sidro, mele e crema con patate'],
      s: {
        en: ['Slice pork tenderloin into medallions, chop shallot, wedge apples, and boil potatoes.', 'Brown medallions 4 min per side in a pot, then add shallot and apples for 3 min.', 'Pour in cider, cover and simmer 18 min, then stir in crème fraîche for 3 min.'],
        de: ['Schweinefilet in Medaillons schneiden, Schalotte hacken, Äpfelachteln schneiden. Kartoffeln kochen.', 'Fleisch je Seite 4 Min. anbraten, Schalotte und Äpfel 3 Min. mitdünsten.', 'Mit Cidre ablöschen, zugedeckt 18 Min. schmoren und die Sauce 3 Min. mit Crème fraîche binden.'],
        es: ['Corta el solomillo en medallones, pica la chalota y corta las manzanas en gajos. Cuece las patatas.', 'Dora la carne 4 min por lado, añade chalota y manzana 3 min.', 'Vierte la sidra, tapa 18 min a fuego suave y liga la salsa con la nata 3 min.'],
        nl: ['Snijd de varkenshaas in medaillons, snipper de sjalot en snijd appels in partjes. Kook de aardappelen.', 'Bak het vlees 4 min per kant bruin, bak sjalot en appel 3 min mee.', 'Schenk cider erbij, stoof afgedekt 18 min en roer er 3 min crème fraîche door.'],
        ar: ['قطّع اللحم شرائح، افرم الشالوت وقطّع التفاح، واسلق البطاطس.', 'حمّر شرائح اللحم ٤ دقائق لكل وجه، ثم أضف الشالوت والتفاح لمدة ٣ دقائق.', 'اسكب عصير السيدر، غطِّ القدر ١٨ دقيقة، ثم أضف الكريمة لمدة ٣ دقائق لتتكاثف الصلصة.'],
        it: ['Taglia il filetto a medaglioni, trita lo scalogno, taglia le mele a spicchi e lessa le patate.', 'Rosola la carne 4 min per lato, unisci scalogno e mele per 3 min.', 'Sfuma con il sidro, cuoci coperto 18 min e lega il fondo con la panna per 3 min.']
      }
    },
    doradefenouil: {
      n: ['Roasted Sea Bream with Braised Fennel, Lemon & Basmati Rice', 'Ofen-Dorade auf geschmortem Fenchel mit Zitrone und Reis', 'Filetes de dorada al horno con hinojo, limón y arroz basmati', 'Geroosterde dorade met venkel, citroen en basmatirijst', 'فيليه سمك الدنيس المشوي مع الشمر والليمون وأرز البسمتي', 'Filetti di orata al forno con finocchi, limone e riso basmati'],
      s: {
        en: ['Preheat oven to 190 °C / 375 °F (or air fryer 180 °C). Thinly slice fennel and cook basmati rice.', 'Toss fennel and cherry tomatoes in a baking dish with oil and salt; roast 12 min.', 'Lay sea bream fillets on top with lemon slices and roast 10–12 min more. Serve with rice.'],
        de: ['Ofen auf 190 °C vorheizen (Airfryer 180 °C). Fenchel fein hobeln und Basmatireis kochen.', 'Fenchel und Kirschtomaten mit etwas Öl und Salz in einer Form 12 Min. vorbacken.', 'Doradenfilets mit Zitronenscheiben darauflegen und weitere 10–12 Min. garen. Mit Reis servieren.'],
        es: ['Precalienta el horno a 190 °C. Lamina fino el hinojo y cuece el arroz basmati.', 'Hornea el hinojo y los tomates cherry con un hilo de aceite y sal durante 12 min.', 'Coloca encima la dorada con rodajas de limón y hornea 10–12 min más. Sirve con el arroz.'],
        nl: ['Verwarm de oven voor op 190 °C. Snijd de venkel dun en kook de basmatirijst.', 'Rooster venkel en cherrytomaten met wat olie en zout 12 min in een ovenschaal.', 'Leg de doradefilets met schijfjes citroen erop en bak nog 10–12 min. Serveer met rijst.'],
        ar: ['سخّن الفرن على ١٩٠ درجة مئوية. قطّع الشمر شرائح رفيعة واطهِ أرز البسمتي.', 'ضع الشمر والطماطم الكرزية في صينية مع زيت وملح واشوِها ١٢ دقيقة.', 'ضع فيليه سمك الدنيس فوقها مع شرائح الليمون واشوِها ١٠–١٢ دقيقة إضافية، وقدّمها مع الأرز.'],
        it: ['Preriscalda il forno a 190 °C. Affetta finemente il finocchio e cuoci il riso basmati.', 'Inforna finocchio e pomodorini con olio e sale per 12 min.', 'Adagia sopra i filetti di orata con fettine di limone e cuoci altri 10–12 min. Servi col riso.']
      }
    },
    blanquetteveau: {
      n: ['Classic Veal Blanquette with Carrots, Leeks & Basmati Rice', 'Kalbsblanquette mit Karotten, Lauch, Pilzen und Reis', 'Blanquette de ternera con zanahorias, puerros y champiñones', 'Kalfsblanquette met wortel, prei, champignons en rijst', 'يخنة لحم العجل الكريمية بالجزر والكراث والفطر مع الأرز', 'Blanquette di vitello con carote, porri, funghi e riso'],
      s: {
        en: ['Slice carrots and leeks into rounds; slice mushrooms.', 'Lightly sear veal in a pot, cover with water, add carrots and leeks, and simmer 40 min (20 min pressure cooker).', 'Add mushrooms for 8 min, stir in cream for 4 min, and serve with basmati rice.'],
        de: ['Karotten und Lauch in Stücke, Champignons in Scheiben schneiden.', 'Kalbfleisch kurz anschwitzen, mit Wasser, Karotten und Lauch bedecken und 40 Min. sanft garen (20 Min. Schnellkochtopf).', 'Champignons 8 Min. mitgaren, Crème fraîche 4 Min. einrühren und mit Basmatireis servieren.'],
        es: ['Corta zanahorias y puerros en rodajas y lamina los champiñones.', 'Sella la ternera en una cazuela, cubre con agua con zanahorias y puerros y cuece 40 min (20 min en olla exprés).', 'Añade champiñones 8 min y la nata 4 min para ligar la salsa. Sirve con arroz basmati.'],
        nl: ['Snijd wortelen en prei in stukken en champignons in plakjes.', 'Braad het kalfsvlees licht aan, zet onder water met wortel en prei en stoof 40 min (20 min snelkookpan).', 'Kook champignons 8 min mee, roer er 4 min room door en serveer met basmatirijst.'],
        ar: ['قطّع الجزر والكراث إلى حلقات، وقطّع الفطر شرائح.', 'شوّح لحم العجل قليلاً، اغمُره بالماء مع الجزر والكراث واطهه ٤٠ دقيقة على نار هادئة (٢٠ د في قدر الضغط).', 'أضف الفطر ٨ دقائق ثم الكريمة ٤ دقائق لتغليف الصلصة، وقدّمه مع أرز البسمتي.'],
        it: ['Taglia carote e porri a rondelle e affetta i funghi.', 'Rosola dolcemente il vitello, copri d’acqua con carote e porri e sobbolli 40 min (20 min in pentola a pressione).', 'Unisci i funghi per 8 min, lega con la panna per 4 min e servi con riso basmati.']
      }
    },
    risottopotimarron: {
      n: ['Creamy Pumpkin, Parmesan & Toasted Hazelnut Risotto', 'Cremiges Kürbis-Risotto mit Parmesan und Haselnüssen', 'Risotto cremoso de calabaza, parmesano y avellanas', 'Romige pompoenrisotto met Parmezaan en hazelnoten', 'ريزوتو اليقطين الكريمي بالبارميزان والبندق المحمص', 'Risotto cremoso alla zucca, parmigiano e nocciole'],
      s: {
        en: ['Finely dice squash and chop shallot; sauté 5 min in oil.', 'Toast Arborio rice 2 min, deglaze with white wine, then add hot water ladle by ladle for 18–20 min.', 'Off the heat, fold in grated Parmesan and scatter chopped toasted hazelnuts.'],
        de: ['Kürbis klein würfeln, Schalotte fein hacken und 5 Min. anschwitzen.', 'Arborio-Reis 2 Min. glasig rühren, mit Weißwein ablöschen und 18–20 Min. mit heißem Wasser rühren.', 'Vom Herd nehmen, Parmesan unterheben und mit gerösteten Haselnüssen bestreuen.'],
        es: ['Corta la calabaza en dados pequeños y pica la chalota; sofríe 5 min.', 'Nacara el arroz Arborio 2 min, desglasa con vino blanco y añade agua caliente durante 18–20 min.', 'Fuera del fuego, manteca con parmesano y espolvorea avellanas tostadas picadas.'],
        nl: ['Snijd de pompoen in kleine blokjes en snipper de sjalot; bak 5 min.', 'Bak de risottorijst 2 min mee, blus met witte wijn en voeg 18–20 min heet water toe.', 'Roer van het vuur af Parmezaan erdoor en bestrooi met geroosterde hazelnoten.'],
        ar: ['قطّع اليقطين مكعبات صغيرة وافرم الشالوت وشوّحهما ٥ دقائق.', 'أضف أرز أربوريو دقيقتين ثم الماء الساخن تدريجياً مع التحريك لمدة ١٨ إلى ٢٠ دقيقة.', 'بعيداً عن النار، أضف البارميزان المبشور وزيّن بالبندق المحمص المجروش.'],
        it: ['Taglia la zucca a dadini piccoli e trita lo scalogno; rosola per 5 min.', 'Tosta il riso Arborio 2 min, sfuma col vino bianco e porta a cottura per 18–20 min con acqua calda.', 'Fuori dal fuoco manteca col parmigiano e completa con nocciole tostate tritate.']
      }
    },
    'noel-veloute': {
      n: ['Chestnut Velouté with Cream & Toasted Walnuts', 'Cremige Maronensuppe mit Walnuss-Crunch', 'Crema aterciopelada de castañas y nueces', 'Romige kastanjesoep met geroosterde walnoten', 'شوربة الكستناء المخملية بالكريمة والجوز', 'Vellutata di castagne con panna e noci'],
      tip: [
        'Make this velouté the day before — its roasted chestnut flavor deepens overnight.',
        'Bereite die Suppe ruhig am Vortag zu: Aufgewärmt schmeckt sie noch aromatischer.',
        'Puedes preparar esta crema la víspera: recalentada suavemente estará aún más sabrosa.',
        'Maak deze soep gerust een dag van tevoren; zacht opgewarmd is hij nóg smaakvoller.',
        'يمكنك تحضير هذا الحساء في اليوم السابق؛ تزداد نكهته غنىً عند إعادة تسخينه بهدوء.',
        'Puoi preparare la vellutata il giorno prima: riscaldata dolcemente sarà ancora più profumata.'
      ],
      s: {
        en: ['Sweat sliced onion 4 min in a pot, then add diced potatoes and cooked chestnuts.', 'Cover just with water, season, and simmer 18 min.', 'Blend silky smooth with cream and serve hot topped with crushed walnuts.'],
        de: ['Zwiebel 4 Min. im Topf dünsten, gewürfelte Kartoffeln und Maronen zugeben.', 'Knapp mit Wasser bedecken, würzen und 18 Min. köcheln.', 'Mit Crème fraîche fein pürieren und heiß mit gehackten Walnüssen servieren.'],
        es: ['Pocha la cebolla 4 min en una olla, añade las patatas en dados y las castañas.', 'Cubre con agua a ras, salpimienta y cocina 18 min.', 'Tritura muy fino con la nata y sirve caliente con nueces picadas.'],
        nl: ['Fruit de ui 4 min in een pan en voeg aardappelblokjes en kastanjes toe.', 'Zet net onder water, kruid en laat 18 min zachtjes koken.', 'Pureer fluweelzacht met room en garneer met gehakte walnoten.'],
        ar: ['شوّح البصل المفروم ٤ دقائق في قدر، ثم أضف مكعبات البطاطس والكستناء المطهوة.', 'اغمُرها بالماء، تبّل بالملح والفلفل واتركها تغلي بهدوء ١٨ دقيقة.', 'اطحن الحساء مع الكريمة حتى يصبح ناعماً، وقدّمه ساخناً مزيناً بالجوز المجروش.'],
        it: ['Appassisci la cipolla 4 min in pentola, unisci patate a dadini e castagne.', 'Copri a filo d’acqua, sala, pepa e sobbolli per 18 min.', 'Frulla finemente con la panna e servi ben calda con granella di noci.']
      }
    },
    'noel-feuillete': {
      n: ['Crispy Goat Cheese, Honey & Walnut Puff Pastries', 'Knusprige Blätterteigtaschen mit Ziegenkäse, Honig und Walnüssen', 'Hojaldres crujientes de queso de cabra, miel y nueces', 'Krokante bladerdeeghapjes met geitenkaas, honing en walnoot', 'فطائر البف باستري المقرمشة بجبن الماعز والعسل والجوز', 'Sfogliatine croccanti con caprino, miele e noci'],
      tip: [
        'Brush the pastry tops with a little milk or egg yolk before baking for a glossy golden finish.',
        'Vor dem Backen mit etwas Milch bestreichen für einen goldglänzenden Blätterteig.',
        'Pinta el hojaldre con un poco de leche antes de hornear para un acabado brillante.',
        'Bestrijk het bladerdeeg met een beetje melk voor een mooie goudbruine glans.',
        'ادهن وجه العجينة بقليل من الحليب قبل الخبز للحصول على لمعة ذهبية شهية.',
        'Spennella la sfoglia con poco latte prima di infornare per una doratura brillante.'
      ],
      s: {
        en: ['Preheat oven to 200 °C / 400 °F (or air fryer 190 °C). Cut puff pastry into squares.', 'Top each center with a slice of goat cheese, a drizzle of honey, and crushed walnuts; fold corners.', 'Bake 15–18 min until puffed and golden. Serve with green salad.'],
        de: ['Ofen auf 200 °C vorheizen (Airfryer 190 °C). Blätterteig in Quadrate schneiden.', 'Ziegenkäse, etwas Honig und Walnüsse in die Mitte geben und die Ecken einschlagen.', '15–18 Min. goldbraun backen und mit Salat servieren.'],
        es: ['Precalienta el horno a 200 °C. Corta el hojaldre en cuadrados.', 'Pon una rodaja de queso de cabra, miel y nueces en el centro, y pliega las esquinas.', 'Hornea 15–18 min hasta que estén bien dorados. Sirve con ensalada.'],
        nl: ['Verwarm de oven voor op 200 °C. Snijd het bladerdeeg in vierkanten.', 'Leg geitenkaas, wat honing en walnoot in het midden en vouw de punten naar binnen.', 'Bak 15–18 min goudbruin en serveer met groene salade.'],
        ar: ['سخّن الفرن على ٢٠٠ درجة مئوية، وقطّع عجينة البف باستري إلى مربعات.', 'ضع شريحة جبن ماعز وقليلاً من العسل والجوز في الوسط واطوِ الزوايا.', 'اخبزها ١٥ إلى ١٨ دقيقة حتى تنتفخ وتصبح ذهبية، وقدّمها مع السلطة.'],
        it: ['Preriscalda il forno a 200 °C e taglia la pasta sfoglia a quadrati.', 'Metti al centro una rondella di caprino, un filo di miele e noci, poi ripiega gli angoli.', 'Inforna per 15–18 min finché dorate e servi con insalatina.']
      }
    },
    'noel-tartare': {
      n: ['Smoked Salmon & Avocado Tartare with Spiced Toast', 'Räucherlachs-Avocado-Tatar auf Gewürzbrot-Toast', 'Tartar de salmón ahumado y aguacate con pan de especias', 'Tartaar van gerookte zalm en avocado met kruidkoektoast', 'تارتار السلمون المدخن والأفوكادو مع التوست المتبل', 'Tartare di salmone affumicato e avocado con pan di spezie'],
      tip: [
        'Assemble just before serving and keep the spiced toast warm for a great warm-cold contrast.',
        'Erst kurz vor dem Servieren schichten und den Toast lauwarm dazu reichen.',
        'Monta el tartar en el último momento y sirve el pan templado para un contraste delicioso.',
        'Bouw de tartaar vlak voor het serveren op met lauwwarme toast.',
        'رتّب التارتار قبيل التقديم مباشرة وقدّم الخبز دافئاً لتباين رائع في القوام والحرارة.',
        'Componi la tartare all’ultimo momento servendo il pan di spezie tiepido.'
      ],
      s: {
        en: ['Finely dice smoked salmon and avocado; season lightly with pepper.', 'Lightly toast slices of spiced gingerbread loaf and cut into fingers or rounds.', 'Layer avocado and smoked salmon with a touch of cream, and serve with warm toast.'],
        de: ['Räucherlachs und Avocado fein würfeln und leicht pfeffern.', 'Gewürzkuchen leicht rösten und in Streifen oder Taler schneiden.', 'Avocado und Lachs mit einem Tupfer Crème fraîche schichten und mit Toast servieren.'],
        es: ['Corta el salmón ahumado y el aguacate en dados pequeños; salpimienta ligeramente.', 'Tuesta ligeramente el pan de especias y córtalo en bastones.', 'Emplata el aguacate y el salmón con un toque de nata y acompaña con las tostadas.'],
        nl: ['Snijd gerookte zalm en avocado in fijne blokjes en breng op smaak met peper.', 'Rooster plakjes kruidkoek licht en snijd in reepjes.', 'Stapel avocado en zalm met een toefje crème fraîche en serveer met de toast.'],
        ar: ['قطّع السلمون المدخن والأفوكادو إلى مكعبات صغيرة وتبّلها بقليل من الفلفل.', 'حمّص شرائح الخبز المتبل قليلاً وقطّعها أصابع أنيقة.', 'رتّب طبقة الأفوكادو ثم السلمون مع لمسة كريمة طازجة وقدّمها مع التوست.'],
        it: ['Taglia salmone affumicato e avocado a dadini regolari, pepando leggermente.', 'Tosta leggermente le fette di pan di spezie e tagliale a bastoncini.', 'Impiatta avocado e salmone con un tocco di panna fresca e il pan di spezie.']
      }
    },
    'noel-stjacques': {
      n: ['Golden Seared Scallops in White Wine Cream Sauce', 'Gebratene Jakobsmuscheln an Weißwein-Rahmsauce', 'Vieiras doradas con salsa cremosa al vino blanco', 'Goudbruine sint-jakobsschelpen in wittewijnroomsaus', 'محار سان جاك الذهبي بصلصة الكريمة الفاخرة', 'Capesante dorate in salsa alla crema e vino bianco'],
      tip: [
        'Sear scallops over high heat for no more than 90 seconds per side to keep the center tender.',
        'Maximal 90 Sekunden pro Seite bei starker Hitze braten, damit der Kern zart und glasig bleibt.',
        'Dora las vieiras a fuego fuerte máximo 1 min 30 por lado para que queden tiernas.',
        'Bak de coquilles maximaal 1,5 minuut per kant op hoog vuur zodat ze mals blijven.',
        'حمّر المحار على نار عالية لمدة لا تتجاوز دقيقة ونصف لكل وجه ليبقى طرياً.',
        'Scotta le capesante a fuoco vivo per massimo 90 secondi per lato per mantenerle tenere.'
      ],
      s: {
        en: ['Pat scallops dry. Sweat finely minced onion in butter for 4 min.', 'Deglaze with white wine, reduce by half, add cream, and simmer 3 min.', 'Sear scallops 90 sec per side in hot butter and spoon the velvety sauce around them.'],
        de: ['Jakobsmuscheln trocken tupfen. Fein gehackte Zwiebel 4 Min. in Butter anschwitzen.', 'Mit Weißwein ablöschen, zur Hälfte einkochen, Crème fraîche zugeben und 3 Min. sämig kochen.', 'Muscheln je Seite 90 Sek. in heißer Butter braten und mit der Sauce servieren.'],
        es: ['Seca bien las vieiras. Pocha la cebolla picada muy fina en mantequilla 4 min.', 'Desglasa con vino blanco, reduce a la mitad, añade la nata y espesa 3 min.', 'Marca las vieiras 1 min 30 por lado en sartén con mantequilla y napa con la salsa.'],
        nl: ['Dep de sint-jakobsschelpen droog. Fruit fijngesnipperde ui 4 min in boter.', 'Blus met witte wijn, kook tot de helft in, voeg room toe en laat 3 min indikken.', 'Bak de coquilles 1,5 min per kant in hete boter en lepel de saus eromheen.'],
        ar: ['جفف المحار جيداً، وشوّح البصل المفروم ناعماً في الزبدة ٤ دقائق.', 'أضف النبيذ الأبيض (أو المرق) واتركه يتركز، ثم أضف الكريمة لمدة ٣ دقائق.', 'حمّر المحار دقيقة ونصف لكل وجه في مقلاة مدهونة بالزبدة وقدّمه مع الصلصة.'],
        it: ['Asciuga le capesante. Appassisci la cipolla tritata finissima nel burro per 4 min.', 'Sfuma col vino bianco, riduci della metà, unisci la panna e addensa 3 min.', 'Scotta le capesante 1 min e 30 per lato nel burro caldo e nappale con la salsa.']
      }
    },
    'noel-poulet': {
      n: ['Forest Chicken Supreme with Chestnuts, Mushrooms & Crispy Potatoes', 'Hähnchenbrust „Forestière“ mit Maronen, Pilzen und Bratkartoffeln', 'Suprema de pollo con setas, castañas y patatas doradas', 'Kipfilet forestière met kastanjes, champignons en gebakken aardappelen', 'صدور دجاج بصلصة الفطر والكستناء مع البطاطس المحمرة', 'Suprema di pollo ai funghi, castagne e patate dorate'],
      tip: [
        'Simmer the cream sauce uncovered for the last 2 minutes so it coats the chicken glossy and thick.',
        'Die Sauce am Ende 2 Minuten offen einkochen lassen, damit sie schön sämig haftet.',
        'Reduce la salsa destapada 2 minutos al final para que nape bien el pollo.',
        'Laat de saus op het laatst 2 minuten zonder deksel inkoken zodat hij mooi bindt.',
        'اترك الصلصة تتكثف دقيقتين بدون غطاء في نهاية الطهي لتغلف الدجاج بشكل شهي.',
        'Fai ridurre la salsa scoperta per 2 minuti a fine cottura perché avvolga bene il pollo.'
      ],
      s: {
        en: ['Peel and dice potatoes; pan-roast until golden for 20 min.', 'Sear chicken breasts 6 min per side, then add sliced mushrooms for 5 min.', 'Stir in chestnuts and cream, simmer gently 8 min, and serve with golden potatoes.'],
        de: ['Kartoffeln schälen, würfeln und 20 Min. knusprig braten.', 'Hähnchenfilets je Seite 6 Min. anbraten, geschnittene Champignons 5 Min. mitbraten.', 'Maronen und Crème fraîche zugeben, 8 Min. sanft schmoren und mit den Kartoffeln anrichten.'],
        es: ['Pela y corta las patatas en dados; dóralas 20 min en sartén.', 'Marca las pechugas 6 min por lado y añade los champiñones laminados 5 min.', 'Incorpora castañas y nata, cocina 8 min a fuego suave y sirve con las patatas.'],
        nl: ['Schil en snijd de aardappelen in blokjes en bak 20 min goudbruin.', 'Bak de kipfilets 6 min per kant en bak plakjes champignon 5 min mee.', 'Voeg kastanjes en room toe, laat 8 min zachtjes sudderen en serveer met de aardappelen.'],
        ar: ['قشّر البطاطس وقطّعها مكعبات وحمّرها ٢٠ دقيقة في المقلاة.', 'حمّر صدور الدجاج ٦ دقائق لكل وجه، ثم أضف شرائح الفطر لمدة ٥ دقائق.', 'أضف الكستناء والكريمة الطازجة، واتركها ٨ دقائق على نار هادئة وقدّمها مع البطاطس.'],
        it: ['Pela e taglia le patate a cubetti, rosolandole in padella per 20 min.', 'Rosola i petti di pollo 6 min per lato, poi unisci i funghi affettati per 5 min.', 'Aggiungi castagne e panna, cuoci a fuoco dolce 8 min e servi con le patate.']
      }
    },
    'noel-cabillaud': {
      n: ['White-Wine Roasted Cod & Velvety Sweet Potato Mash', 'Kabeljau in Weißweinrahm auf Süßkartoffelstampf', 'Bacalao al vino blanco con cremoso de boniato', 'Kabeljauw in wittewijnsaus met zoete-aardappelpuree', 'فيليه سمك القد المحمر بالصلصة الكريمية وبيوريه البطاطا الحلوة', 'Merluzzo arrosto al vino bianco e purè di patate dolci'],
      tip: [
        'Stop cooking as soon as the fish flakes easily with a knife tip so it stays moist.',
        'Garzeit beenden, sobald sich der Fisch leicht in Lamellen teilen lässt.',
        'Retira el pescado en cuanto se separe en lascas para que quede jugoso.',
        'Stop met garen zodra de vis makkelijk uit elkaar valt voor een sappig resultaat.',
        'أوقف الطهي فور أن تتفكك رقائق السمك بسهولة بطرف السكين ليبقى طرياً.',
        'Ferma la cottura appena il pesce si sfoglia facilmente per mantenerlo morbidissimo.'
      ],
      s: {
        en: ['Peel and boil cubed sweet potato 15 min in salted water, then mash with butter.', 'Poach or bake cod fillets with white wine, salt, and pepper covered for 10–12 min.', 'Swirl cream into the cooking juices for 2 min and spoon over cod on sweet potato mash.'],
        de: ['Süßkartoffel schälen, würfeln, 15 Min. kochen und mit Butter stampfen.', 'Kabeljau mit Weißwein, Salz und Pfeffer zugedeckt 10–12 Min. sanft garen.', 'Crème fraîche 2 Min. in den Sud rühren und den Fisch auf dem Stampf anrichten.'],
        es: ['Cuece el boniato en cubos 15 min en agua con sal y machácalo con mantequilla.', 'Cocina el bacalao con el vino blanco, sal y pimienta tapado durante 10–12 min.', 'Liga el jugo con la nata 2 min y sirve el pescado sobre el puré de boniato.'],
        nl: ['Kook blokjes zoete aardappel 15 min in gezouten water en stamp met boter.', 'Gaar de kabeljauw met witte wijn, zout en peper afgedekt in 10–12 min.', 'Roer de room 2 min door het kookvocht en serveer de vis op de puree.'],
        ar: ['اسلق مكعبات البطاطا الحلوة ١٥ دقيقة في ماء مملح ثم اهرسها مع الزبدة.', 'اطهِ سمك القد مغطىً لمدة ١٠ إلى ١٢ دقيقة مع الملح والفلفل.', 'أضف الكريمة لعصارة الطهي دقيقتين واسكبها فوق السمك المقدم على البطاطا الحلوة.'],
        it: ['Lessa la patata dolce a cubetti per 15 min in acqua salata e schiacciala col burro.', 'Cuoci il merluzzo con vino bianco, sale e pepe coperto per 10–12 min.', 'Unisci la panna al fondo di cottura per 2 min e nappa il pesce sulla purea.']
      }
    },
    'noel-vege': {
      n: ['Festive Mushroom, Chestnut, Brie & Walnut Wellington', 'Festlicher Blätterteigstrudel mit Pilzen, Maronen und Brie', 'Hojaldre festivo de setas, castañas, brie y nueces', 'Feestelijke bladerdeegpastei met champignons, kastanjes en brie', 'فطيرة ويلينغتون الاحتفالية بالفطر والكستناء وجبن البري والجوز', 'Sfogliata delle feste ai funghi, castagne, brie e noci'],
      tip: [
        'Prick two tiny steam vents on top of the pastry so moisture escapes and the crust stays crisp.',
        'Die Oberseite leicht einstechen, damit Dampf entweichen kann und der Teig knusprig bleibt.',
        'Pincha ligeramente la parte superior para que salga el vapor y quede bien crujiente.',
        'Prik bovenin een klein gaatje zodat stoom ontsnapt en de korst krokant blijft.',
        'اصنع ثقوباً صغيرة أعلى العجينة لخروج البخار والحصول على قوام مقرمش.',
        'Bucherella leggermente la superficie per far uscire il vapore e mantenere la sfoglia friabile.'
      ],
      s: {
        en: ['Preheat oven to 190 °C / 375 °F. Sauté sliced mushrooms 6 min, then fold in chestnuts and walnuts.', 'Place filling and Brie slices down the center of puff pastry, fold over, and seal edges.', 'Bake 22–25 min until deeply golden and serve with crisp dressed salad.'],
        de: ['Ofen auf 190 °C vorheizen. Geschnittene Champignons 6 Min. braten, Maronen und Walnüsse unterheben.', 'Füllung und Brie-Scheiben mittig auf den Blätterteig geben, einschlagen und Ränder andrücken.', '22–25 Min. goldbraun backen und mit Salat servieren.'],
        es: ['Precalienta el horno a 190 °C. Saltea los champiñones 6 min y añade castañas y nueces.', 'Coloca el relleno y lonchas de brie sobre el hojaldre, cierra y sella los bordes.', 'Hornea 22–25 min hasta que esté dorado y sirve con ensalada aliñada.'],
        nl: ['Verwarm de oven voor op 190 °C. Bak champignons 6 min en meng met kastanjes en walnoten.', 'Verdeel vulling en plakjes brie over het bladerdeeg, vouw dicht en druk de randen aan.', 'Bak 22–25 min goudbruin en serveer met aangemaakte salade.'],
        ar: ['سخّن الفرن على ١٩٠ درجة مئوية. شوّح الفطر ٦ دقائق ثم أضف الكستناء والجوز.', 'ضع الحشوة وشرائح جبن البري وسط عجينة البف باستري، أغلقها وأحكم الأطراف.', 'اخبزها ٢٢ إلى ٢٥ دقيقة حتى تكتسب لوناً ذهبياً وقدّمها مع السلطة.'],
        it: ['Preriscalda il forno a 190 °C. Salta i funghi 6 min, poi unisci castagne e noci.', 'Disponi ripieno e fette di Brie al centro della sfoglia, richiudi e sigilla i bordi.', 'Cuoci 22–25 min finché ben dorata e servi con l’insalata condita.']
      }
    },
    'noel-magret': {
      n: ['Festive Duck Breast with Honey-Wine Sauce, Chestnuts & Sweet Potato', 'Entenbrust mit Honig-Weißwein-Jus, Maronen und Süßkartoffel', 'Magret de pato con salsa de miel, castañas y boniato', 'Feestelijke eendenborst met honingsaus, kastanjes en zoete aardappel', 'صدر بط احتفالي بصلصة العسل مع الكستناء والبطاطا الحلوة', 'Petto d’anatra in salsa al miele, castagne e patate dolci'],
      tip: [
        'Save the rendered duck fat in a jar — it roasts the crispiest potatoes the next day.',
        'Das ausgelassene Entenfett aufbewahren: perfekt für knusprige Bratkartoffeln am nächsten Tag.',
        'Guarda la grasa fundida del pato: es ideal para dorar unas patatas al día siguiente.',
        'Bewaar het uitgebakken eendenvet: heerlijk om de volgende dag aardappeltjes in te bakken.',
        'احتفظ بدهن البط المذاب لتحمير أطيب بطاطس مقرمشة في اليوم التالي.',
        'Conserva il grasso d’anatra fuso: perfetto per arrostire le patate il giorno dopo.'
      ],
      s: {
        en: ['Score duck skin. Boil cubed sweet potato 15 min and mash smooth with butter.', 'Sear duck skin-side down 8 min over medium heat, pour off fat, sear 4 min flesh-side, and rest under foil.', 'Deglaze skillet with white wine and honey 3 min, warm chestnuts in the glaze, and serve sliced duck.'],
        de: ['Entenhaut einschneiden. Süßkartoffeln 15 Min. kochen und mit Butter stampfen.', 'Entenbrust 8 Min. auf der Hautseite braten, Fett abgießen, 4 Min. wenden und unter Folie ruhen lassen.', 'Pfanne mit Weißwein und Honig 3 Min. ablöschen, Maronen darin erwärmen und zur aufgeschnittenen Ente reichen.'],
        es: ['Marca la piel del magret. Cuece el boniato 15 min y machácalo con mantequilla.', 'Dora el magret 8 min del lado de la piel, retira la grasa, cocina 4 min más y reposa.', 'Desglasa con vino blanco y miel 3 min, calienta ahí las castañas y sirve el magret fileteado.'],
        nl: ['Snijd het vel van de eend in. Kook zoete aardappel 15 min en stamp met boter.', 'Bak de eend 8 min op het vel, giet vet af, bak 4 min aan de andere kant en laat rusten.', 'Blus af met witte wijn en honing (3 min), verwarm de kastanjes mee en serveer in plakjes.'],
        ar: ['شطّب جلد البط، واسلق البطاطا الحلوة ١٥ دقيقة واهرسها بالزبدة.', 'حمّر البط ٨ دقائق على جهة الجلد، صفِّ الدهن واطهه ٤ دقائق على الوجه الآخر واتركه يرتاح.', 'اصنع صلصة العسل في نفس المقلاة ٣ دقائق وسخّن فيها الكستناء وقدّمها مع شرائح البط.'],
        it: ['Incidi la pelle del petto. Lessa la patata dolce 15 min e schiacciala col burro.', 'Cuoci l’anatra 8 min lato pelle, elimina il grasso, cuoci 4 min lato carne e fai riposare.', 'Sfuma con vino bianco e miele 3 min, scalda le castagne nel fondo e servi a fette.']
      }
    },
    'noel-poires': {
      n: ['Tender Poached Pears with Warm Dark Chocolate Sauce', 'Zarte Birnen mit warmer Zartbitter-Schokoladensauce', 'Peras pochadas con salsa caliente de chocolate negro', 'Zachte gepocheerde peren met warme pure chocoladesaus', 'إجاص مسلوق طري مغطى بصلصة الشوكولاتة الداكنة الدافئة', 'Pere morbide con salsa calda al cioccolato fondente'],
      tip: [
        'Pour the hot chocolate sauce right at the table in front of your guests for a bistro flourish.',
        'Die heiße Schokosauce erst direkt am Tisch über die Birnen gießen – ein toller Effekt!',
        'Vierte el chocolate caliente en la mesa frente a tus invitados para un efecto espectacular.',
        'Schenk de warme chocoladesaus pas aan tafel over de peren voor een feestelijk effect.',
        'اسكب صلصة الشوكولاتة الساخنة أمام ضيوفك على المائدة لإطلالة احتفالية رائعة.',
        'Versa la salsa al cioccolato calda direttamente a tavola davanti agli ospiti.'
      ],
      s: {
        en: ['Peel, halve, and core the pears. Simmer gently in water for 12 min (with a pinch of sugar if desired).', 'Melt dark chocolate over very low heat with cream until glossy and smooth.', 'Drain the warm pears and drape generously with hot dark chocolate.'],
        de: ['Birnen schälen, halbieren, entkernen und 12 Min. in leicht siedendem Wasser pochieren.', 'Zartbitterschokolade bei milder Hitze mit Crème fraîche glatt schmelzen.', 'Lauwarme Birnen abtropfen lassen und großzügig mit heißer Schokolade überziehen.'],
        es: ['Pela las peras, córtalas por la mitad, retira el corazón y cuécelas 12 min en agua suave.', 'Funde el chocolate negro a fuego muy lento con la nata hasta lograr una crema brillante.', 'Escurre las peras templadas y báñalas con el chocolate caliente.'],
        nl: ['Schil de peren, halveer, verwijder het klokhuis en pocheer 12 min in zacht kokend water.', 'Smelt de pure chocolade op heel laag vuur met de room tot een gladde saus.', 'Laat de warme peren uitlekken en overgiet royaal met de chocoladesaus.'],
        ar: ['قشّر الإجاص واقسمه نصفين وأزل اللب، ثم اسلقه ١٢ دقيقة في ماء يغلي بهدوء.', 'أذب الشوكولاتة الداكنة على نار هادئة جداً مع الكريمة حتى تصبح لامعة وناعمة.', 'صفِّ الإجاص الدافئ واسكب فوقه صلصة الشوكولاتة بسخاء.'],
        it: ['Sbuccia le pere, dividile a metà, elimina il torsolo e sobbollile per 12 min in acqua.', 'Fondi il cioccolato fondente a fuoco dolcissimo con la panna fino a ottenere una salsa liscia.', 'Scola le pere tiepide e nappale generosamente con il cioccolato caldo.']
      }
    },
    'noel-verrine': {
      n: ['Festive Spiced Gingerbread, Honey Pear & Cream Verrines', 'Festliche Schicht-Desserts mit Gewürzkuchen, Birne und Rahm', 'Vasitos festivos de pan de especias, pera a la miel y crema', 'Feestelijke glaasjes met kruidkoek, honingpeer en room', 'كؤوس الحلوى الاحتفالية بالإجاص والعسل والكريمة', 'Bicchierini festivi con pan di spezie, pere al miele e crema'],
      tip: [
        'Assemble 2–3 hours ahead and chill so the spiced cake softens slightly into the cream.',
        '2–3 Stunden vorher zubereiten und kühlen, damit die Aromen schön durchziehen.',
        'Prepáralos 2 o 3 horas antes en la nevera para que los sabores se integren.',
        'Maak de glaasjes 2 à 3 uur vooraf zodat de smaken heerlijk intrekken.',
        'حضّر الكؤوس قبل ساعتين إلى ٣ ساعات وضعها في الثلاجة لتتجانس النكهات.',
        'Prepara i bicchierini 2–3 ore prima e conservali in frigo per far amalgamare i sapori.'
      ],
      s: {
        en: ['Peel and finely dice pears; toss gently with honey.', 'Crumble spiced gingerbread into the bottom of dessert glasses.', 'Whip cold cream lightly, layer cake crumbs, honeyed pears, and cream, and chill.'],
        de: ['Birnen schälen, fein würfeln und mit Honig mischen.', 'Gewürzkuchen zerbröseln und auf Dessertgläser verteilen.', 'Kalte Crème aufschlagen, abwechselnd einschichten und kalt stellen.'],
        es: ['Pela las peras, córtalas en daditos y mézclalas con la miel.', 'Desmenuza el pan de especias en el fondo de los vasos.', 'Bate la crema bien fría, alterna capas y refrigera hasta servir.'],
        nl: ['Schil de peren, snijd in fijne blokjes en meng met honing.', 'Verkruimel de kruidkoek onderin dessertglaasjes.', 'Klop de koude room luchtig, maak laagjes en zet koel weg.'],
        ar: ['قشّر الإجاص وقطّعه مكعبات صغيرة واخلطه بالعسل.', 'فتّت الخبز المتبل في قاع كؤوس التقديم.', 'اخفق الكريمة الباردة ورتّب طبقات متناوبة من الكيك والإجاص بالعسل والكريمة، ثم برّدها.'],
        it: ['Sbuccia le pere, tagliale a dadini e mescolale con il miele.', 'Sbriciola il pan di spezie sul fondo dei bicchierini.', 'Monta leggermente la panna fredda, alterna gli strati e riponi in frigorifero.']
      }
    },
    'noel-tarte': {
      n: ['Thin Puff Pastry Pear, Honey & Toasted Walnut Tart', 'Feine Blätterteig-Birnentarte mit Honig und Walnüssen', 'Tarta fina de hojaldre con peras, miel y nueces', 'Fijne bladerdeegtaart met peer, honing en walnoten', 'تارت الإجاص الرقيق بالعسل والجوز المحمص', 'Torta sottile di sfoglia alle pere, miele e noci'],
      tip: [
        'Serve warm straight from the oven scattered with dry-toasted walnut pieces.',
        'Noch lauwarm aus dem Ofen mit frisch gerösteten Walnüssen servieren.',
        'Sírvela templada recién salida del horno con las nueces tostadas.',
        'Serveer lauwwarm uit de oven met licht geroosterde stukjes walnoot.',
        'قدّمها دافئة فور خروجها من الفرن مع قطع الجوز المحمص.',
        'Servila tiepida appena sfornata con gherigli di noce tostati.'
      ],
      s: {
        en: ['Preheat oven to 190 °C / 375 °F. Unroll puff pastry and prick all over with a fork.', 'Fan thin slices of peeled pear on top, dot with butter, drizzle honey, and scatter walnuts.', 'Bake 20–22 min until golden and caramelized.'],
        de: ['Ofen auf 190 °C vorheizen. Blätterteig ausrollen und mit einer Gabel einstechen.', 'Geschälte Birnen in feinen Spalten darauflegen, Butterflöckchen, Honig und Walnüsse verteilen.', '20–22 Min. goldbraun und karamellisiert backen.'],
        es: ['Precalienta el horno a 190 °C. Desenrolla el hojaldre y pínchalo con un tenedor.', 'Coloca láminas finas de pera pelada, trocitos de mantequilla, miel y nueces.', 'Hornea 20–22 min hasta que esté dorada y caramelizada.'],
        nl: ['Verwarm de oven voor op 190 °C. Rol het bladerdeeg uit en prik in met een vork.', 'Verdeel dunne plakjes peer erover met klontjes boter, honing en walnoten.', 'Bak 20–22 min tot goudbruin en gekaramelliseerd.'],
        ar: ['سخّن الفرن على ١٩٠ درجة مئوية، افرد عجينة البف باستري واثقبها بالشوكة.', 'رتّب شرائح الإجاص المقشرة، أضف قطع زبدة صغيرة وخيط عسل والجوز.', 'اخبزها ٢٠ إلى ٢٢ دقيقة حتى تتحمر وتتكرمل.'],
        it: ['Preriscalda il forno a 190 °C. Srotola la pasta sfoglia e bucherellala con una forchetta.', 'Disponi fettine sottili di pera, fiocchetti di burro, miele e noci.', 'Inforna per 20–22 min finché dorata e caramellata.']
      }
    },
    'noel-fondant': {
      n: ['Molten Dark Chocolate & Walnut Lava Cakes', 'Schokoladen-Fondant mit flüssigem Kern und Walnüssen', 'Coulant / Fondant de chocolate negro y nueces', 'Chocoladefondant met vloeibare kern en walnoten', 'فوندان الشوكولاتة الداكنة الذائبة بالجوز', 'Tortino fondant al cioccolato fondente e noci'],
      tip: [
        'Stick strictly to 10–12 minutes of baking: the center should still jiggle slightly when pulled out.',
        'Genau 10–12 Minuten backen: Die Mitte muss beim Herausnehmen noch leicht wackeln.',
        'Respeta los 10–12 min de horneado: el centro debe quedar ligeramente tembloroso.',
        'Houd precies 10–12 min baktijd aan: het midden mag nog licht wiebelen.',
        'التزم بمدة ١٠ إلى ١٢ دقيقة في الفرن فقط ليبقى القلب سائلاً وغنياً.',
        'Rispetta i 10–12 min di cottura: il cuore deve restare morbido e fondente.'
      ],
      s: {
        en: ['Preheat oven to 180 °C (350 °F). Gently melt dark chocolate and butter together.', 'Whisk eggs off the heat into the chocolate (add 2 tbsp sugar & 1 tbsp flour from pantry if desired) plus walnuts.', 'Divide into buttered ramekins and bake 10–12 min for a molten center. Serve with cream.'],
        de: ['Ofen auf 180 °C vorheizen. Zartbitterschokolade und Butter sanft zusammen schmelzen.', 'Eier (nach Wunsch mit 2 EL Zucker und 1 EL Mehl) sowie gehackte Walnüsse unterrühren.', 'In gefettete Förmchen füllen und 10–12 Min. mit flüssigem Kern backen. Mit etwas Crème servieren.'],
        es: ['Precalienta el horno a 180 °C. Funde suavemente el chocolate negro con la mantequilla.', 'Bate los huevos con el chocolate (puedes añadir 2 cdas de azúcar y 1 de harina) y las nueces picadas.', 'Reparte en moldes engrasados y hornea 10–12 min para un corazón fundente.'],
        nl: ['Verwarm de oven voor op 180 °C. Smelt pure chocolade en boter rustig samen.', 'Klop de eieren (eventueel met 2 el suiker en 1 el bloem) en gehakte walnoten erdoor.', 'Verdeel over ingevette vormpjes en bak 10–12 min voor een lopend hart.'],
        ar: ['سخّن الفرن على ١٨٠ درجة مئوية، وأذب الشوكولاتة الداكنة مع الزبدة على نار هادئة.', 'اخفق البيض مع الشوكولاتة المذابة (مع ملعقتي سكر وملعقة دقيق من المطبخ) والجوز المجروش.', 'اسكب الخليط في قوالب صغيرة مدهونة بالزبدة واخبزها ١٠–١٢ دقيقة ليبقى قلبها ذائباً.'],
        it: ['Preriscalda il forno a 180 °C. Fondi dolcemente cioccolato fondente e burro.', 'Incorpora le uova (con 2 cucchiai di zucchero e 1 di farina dalla dispensa) e le noci tritate.', 'Versa in stampini imburrati e cuoci 10–12 min per un cuore caldo e fondente.']
      }
    },
    'noel-foiegras': {
      n: ['Foie Gras on Toasted Spiced Bread with Fig Chutney & Greens', 'Foie gras auf geröstetem Gewürzbrot mit Feigenconfit', 'Foie gras sobre pan de especias tostado con confitura de higos', 'Foie gras op geroosterde kruidkoek met vijgenconfituur', 'فوا غرا على التوست المتبل مع مربى التين وأوراق السلطة', 'Foie gras su pan di spezie tostato e composta di fichi'],
      tip: [
        'Take the foie gras out 10 minutes before serving and dip your knife in hot water between slices.',
        'Foie gras 10 Minuten vorab aus dem Kühlschrank nehmen und das Messer in heißes Wasser tauchen.',
        'Saca el foie gras 10 minutos antes y pasa el cuchillo por agua caliente entre cada corte.',
        'Haal 10 minuten vooraf uit de koelkast en snijd met een in heet water gedoopt mes.',
        'أخرجه قبل التقديم بـ ١٠ دقائق ومرّر نصل السكين في ماء ساخن بين كل شريحة وأخرى.',
        'Togli dal frigo 10 minuti prima e scalda la lama del coltello in acqua calda per fette perfette.'
      ],
      s: {
        en: ['Lightly toast slices of spiced bread in a toaster or dry skillet.', 'Cut neat slices of chilled foie gras using a hot-water-warmed knife blade.', 'Plate with fig chutney and a small handful of dressed lamb’s lettuce.'],
        de: ['Gewürzkuchenscheiben im Toaster oder in einer Pfanne ohne Fett leicht rösten.', 'Gut gekühlte Foie gras mit einem heiß abgespülten Messer sauber in Scheiben schneiden.', 'Mit Feigenconfit und etwas angemachtem Feldsalat anrichten.'],
        es: ['Tuesta ligeramente las rebanadas de pan de especias.', 'Corta lonchas limpias de foie gras frío con un cuchillo pasado por agua caliente.', 'Emplata con la confitura de higos y un bouquet de canónigos aliñados.'],
        nl: ['Rooster de plakjes kruidkoek licht.', 'Snijd mooie plakjes gekoelde foie gras met een warm mes.', 'Serveer met vijgenconfituur en een plukje aangemaakte veldsla.'],
        ar: ['حمّص شرائح الخبز المتبل قليلاً في المحمصة أو مقلاة جافة.', 'قطّع شرائح متناسقة بسكين دافئ.', 'قدّمها مع مربى التين وقليل من أوراق السلطة المتبلة.'],
        it: ['Tosta leggermente le fette di pan di spezie.', 'Taglia fette nette di foie gras ben freddo usando una lama bagnata in acqua calda.', 'Impiatta con composta di fichi e un ciuffetto di songino condito.']
      }
    },
    'noel-pintade': {
      n: ['Roast Guinea Fowl Supreme with Wild Mushrooms & Potato Noisettes', 'Perlhuhnbrust mit Waldpilzrahm und Kartoffelbällchen', 'Supremas de pintada con salsa de setas silvestres y patatas noisette', 'Parelhoenfilet met bospaddenstoelenroomsaus en aardappelbolletjes', 'صدور دجاج غينيا المحمرة بصلصة الفطر البري وكرات البطاطس', 'Petto di faraona ai funghi di bosco e patate noisette'],
      tip: [
        'Spoon the wild mushroom cream around the poultry right before serving to keep the skin crisp.',
        'Die Waldpilzsauce erst kurz vor dem Servieren angießen, damit die Haut knusprig bleibt.',
        'Salsea justo al servir para conservar todo el crujiente de la piel dorada.',
        'Schenk de saus pas vlak voor het opdienen erbij zodat het vel krokant blijft.',
        'اسكب صلصة الفطر قبيل التقديم مباشرة للحفاظ على قرمشة الجلد الذهبي.',
        'Nappa con la salsa ai funghi solo al momento di servire per preservare la pelle croccante.'
      ],
      s: {
        en: ['Bake potato noisettes at 200 °C / 400 °F (or 14 min in an air fryer).', 'Sear guinea fowl breasts 6 min skin-side down, then 4 min flesh-side; keep warm.', 'Sauté minced shallot and wild mushrooms 6 min, deglaze with white wine, add cream 4 min, and serve.'],
        de: ['Kartoffelbällchen bei 200 °C im Ofen (oder 14 Min. im Airfryer) knusprig backen.', 'Perlhuhnbrust 6 Min. auf der Hautseite und 4 Min. auf der Fleischseite braten; warm halten.', 'Schalotte und Waldpilze 6 Min. braten, mit Weißwein ablöschen, Crème fraîche 4 Min. einkochen und servieren.'],
        es: ['Hornea las patatas noisette a 200 °C (o 14 min en freidora de aire).', 'Dora las supremas 6 min por la piel y 4 min del otro lado; reserva al calor.', 'Saltea chalota y setas 6 min, desglasa con vino blanco, añade la nata 4 min y sirve.'],
        nl: ['Bak de aardappelbolletjes op 200 °C in de oven (of 14 min in de airfryer).', 'Bak de parelhoenfilets 6 min op de huid en 4 min aan de andere kant; houd warm.', 'Bak sjalot en bospaddenstoelen 6 min, blus met witte wijn, kook 4 min in met room en serveer.'],
        ar: ['اخبز كرات البطاطس في الفرن على ٢٠٠ درجة مئوية (أو ١٤ دقيقة في القلاية الهوائية).', 'حمّر الصدور ٦ دقائق على جهة الجلد و٤ دقائق على الجهة الأخرى واحتفظ بها دافئة.', 'شوّح الشالوت والفطر البري ٦ دقائق، أضف الكريمة ٤ دقائق وقدّمها مع البطاطس.'],
        it: ['Cuoci le patate noisette in forno a 200 °C (o 14 min in friggitrice ad aria).', 'Rosola i petti di faraona 6 min lato pelle e 4 min lato carne; tieni in caldo.', 'Salta scalogno e funghi di bosco 6 min, sfuma col vino bianco, unisci la panna 4 min e servi.']
      }
    },
    'noel-tiramisu': {
      n: ['Festive Speculoos, Mascarpone & Mixed Berry Tiramisu Cups', 'Festliches Spekulatius-Beeren-Tiramisu im Glas', 'Vasitos de tiramisú festivo con speculoos, mascarpone y frutos rojos', 'Feestelijke tiramisu in een glas met speculoos en rood fruit', 'كؤوس تيراميسو السبيكولوس والماسكاربوني والتوت الأحمر', 'Tiramisù delle feste in coppa con speculoos e frutti di bosco'],
      tip: [
        'Prepare in the morning: 4 hours in the fridge sets the mascarpone cream to velvety perfection.',
        'Am besten morgens zubereiten: Nach 4 Stunden Kühlzeit ist die Mascarponecreme perfekt.',
        'Ideal prepararlo por la mañana: 4 horas de frío dejan la crema firme y sedosa.',
        'Maak dit ’s ochtends al klaar: na 4 uur koelen is de mascarponecrème heerlijk stevig.',
        'يُفضّل تحضيره صباحاً: ٤ ساعات في الثلاجة تمنح كريمة الماسكاربوني قواماً مثالياً.',
        'Ideale prepararlo al mattino: 4 ore di riposo in frigo rendono la crema perfetta.'
      ],
      s: {
        en: ['Whisk eggs with mascarpone (plus a spoonful of pantry sugar if desired) until velvety smooth.', 'Crush speculoos biscuits into the bottom of glasses and top with thawed mixed berries.', 'Spoon mascarpone cream generously on top, finish with biscuit crumbs, and chill before serving.'],
        de: ['Eier mit Mascarpone (und nach Wunsch etwas Zucker) cremig aufschlagen.', 'Spekulatius grob zerbröseln, in Gläser füllen und aufgetaute Beeren darauf verteilen.', 'Mascarponecreme darübergeben, mit Keksbröseln bestreuen und vor dem Servieren kalt stellen.'],
        es: ['Bate los huevos con el mascarpone (y un poco de azúcar si quieres) hasta obtener una crema lisa.', 'Trocea las galletas speculoos en el fondo de los vasos y añade los frutos rojos descongelados.', 'Cubre con la crema de mascarpone, decora con migas de speculoos y refrigera.'],
        nl: ['Klop de eieren met de mascarpone (en eventueel wat suiker) tot een gladde crème.', 'Verkruimel speculoos onderin glaasjes en verdeel het ontdooide rode fruit erover.', 'Schep de mascarponecrème erop, bestrooi met speculooskruim en zet koud weg.'],
        ar: ['اخفق البيض مع جبن الماسكاربوني (وملعقة سكر حسب الرغبة) حتى تتكون كريمة ناعمة.', 'كسّر بسكويت السبيكولوس في قاع الكؤوس وضع طبقة من التوت الأحمر.', 'غطِّ الوجه بكريمة الماسكاربوني بسخاء، زيّن بفتات البسكويت وبرّدها قبل التقديم.'],
        it: ['Monta le uova con il mascarpone (e un cucchiaio di zucchero a piacere) fino a ottenere una crema liscia.', 'Sbriciola gli speculoos sul fondo delle coppe e aggiungi i frutti di bosco scongelati.', 'Copri con la crema al mascarpone, completa con briciole di biscotto e fai riposare in frigo.']
      }
    },
    couscouspoulet: {
      n: ['Chicken Couscous with Chickpeas & Tender Vegetables', 'Hähnchen-Couscous mit Kichererbsen und zartem Gemüse', 'Cuscús de pollo con garbanzos y verduras tiernas', 'Kipcouscous met kikkererwten en zachte groenten', 'كسكس بالدجاج والحمص والخضار المشكّلة', 'Couscous di pollo con ceci e verdure morbide'],
      tip: [
        'Fluff the warm semolina with a drizzle of olive oil or a knob of butter using a fork for airy grains.',
        'Den warmen Couscous mit etwas Olivenöl oder Butter und einer Gabel locker auflockern.',
        'Suelta la sémola caliente con un hilo de aceite de oliva o mantequilla usando un tenedor.',
        'Maak de warme couscous luchtig los met een vork en een scheutje olijfolie of klontje boter.',
        'افرك السميد الدافئ بقليل من زيت الزيتون أو الزبدة بواسطة شوكة للحصول على حبات خفيفة ومتفرقة.',
        'Sgrana la semola calda con una forchetta e un filo d’olio d’oliva o una noce di burro.'
      ],
      s: {
        en: ['Brown chicken legs 6 min in a pot with sliced onion and spices from your pantry, then cover with water.', 'Add peeled carrots and turnips cut into chunks; simmer covered for 20 min.', 'Add zucchini chunks and drained chickpeas and cook 12–15 min more. Fluff couscous with equal boiling broth/water for 5 min and serve together.'],
        de: ['Hähnchenschenkel mit Zwiebeln und Gewürzen 6 Min. im Topf anbraten, dann mit Wasser bedecken.', 'Geschälte Karotten und Rüben in Stücken zugeben und 20 Min. zugedeckt schmoren.', 'Zucchini und abgetropfte Kichererbsen zugeben und weitere 12–15 Min. garen. Couscous 5 Min. in kochendem Wasser/Brühe quellen lassen und anrichten.'],
        es: ['Dora los muslos de pollo 6 min en una olla con cebolla y especias, y cubre con agua.', 'Añade zanahorias y nabos pelados en trozos; cuece tapado 20 min.', 'Incorpora calabacín y garbanzos escurridos 12–15 min más. Hidrata la sémola 5 min con caldo o agua hirviendo y sirve.'],
        nl: ['Braad de kippenbouten 6 min aan met ui en specerijen in een pan en schenk er water bij.', 'Voeg stukken wortel en raap toe en laat 20 min afgedekt sudderen.', 'Voeg courgette en kikkererwten toe en kook nog 12–15 min. Wel de couscous 5 min in kokend water of bouillon en serveer.'],
        ar: ['حمّر أفخاذ الدجاج مع البصل المفروم والتوابل لمدة ٦ دقائق في قدر، ثم اغمُرها بالماء.', 'أضف الجزر واللفت المقطعين واترك المرق يطهى مغطى لمدة ٢٠ دقيقة.', 'أضف الكوسا والحمص واتركها ١٢ إلى ١٥ دقيقة إضافية. حضّر الكسكس بالماء الساخن أو المرق ٥ دقائق وقدّمه ساخناً.'],
        it: ['Rosola le cosce di pollo per 6 min in pentola con cipolla e spezie, poi copri con acqua.', 'Aggiungi carote e rape a pezzi e cuoci coperto per 20 min.', 'Unisci zucchine e ceci scolati per altri 12–15 min. Fai rinvenire il couscous 5 min con acqua o brodo bollente e servi.']
      }
    },
    tajineolives: {
      n: ['Chicken Tagine with Green Olives, Lemon & Potatoes (Tajine Zitoune)', 'Hähnchen-Tajine mit grünen Oliven, Zitrone und Kartoffeln', 'Tajín de pollo con aceitunas verdes, limón y patatas', 'Kiptajine met groene olijven, citroen en aardappelen', 'طاجين الزيتون بالدجاج والبطاطس والليمون', 'Tajine di pollo alle olive verdi, limone e patate'],
      tip: [
        'Blanch green olives 5 minutes in boiling water first to soften excess salt while keeping all their aroma.',
        'Grüne Oliven vorab 5 Minuten in kochendem Wasser blanchieren, um überschüssiges Salz zu mildern.',
        'Escalda las aceitunas verdes 5 minutos en agua hirviendo para suavizar el exceso de sal.',
        'Kook de groene olijven eerst 5 minuten in water om overtollig zout te verzachten.',
        'اسلق الزيتون الأخضر ٥ دقائق في ماء مغلي أولاً للتخلص من الملوحة الزائدة مع الحفاظ على نكهته.',
        'Sbollenta le olive verdi 5 minuti in acqua bollente per attenuare il sale in eccesso.'
      ],
      s: {
        en: ['Blanch green olives 5 min in boiling water and drain. Slice onion, carrots, and potatoes.', 'Golden the chicken pieces with onion 5 min in a pot, add carrots, potatoes, and a glass of water; simmer covered 20 min.', 'Add blanched olives and lemon juice for 8 min until the sauce is glossy, then finish with fresh parsley.'],
        de: ['Grüne Oliven 5 Min. in kochendem Wasser blanchieren und abgießen. Zwiebel, Karotten und Kartoffeln schneiden.', 'Hähnchenstücke mit Zwiebel 5 Min. anbraten, Karotten, Kartoffeln und ein Glas Wasser zugeben und 20 Min. schmoren.', 'Oliven und Zitronensaft 8 Min. mitköcheln lassen und mit frischer Petersilie bestreuen.'],
        es: ['Escalda las aceitunas 5 min y escurre. Corta cebolla, zanahorias y patatas.', 'Dora el pollo con la cebolla 5 min, añade zanahorias, patatas y un vaso de agua; cuece tapado 20 min.', 'Añade las aceitunas y zumo de limón 8 min más y termina con perejil fresco.'],
        nl: ['Blancheer de groene olijven 5 min en giet af. Snijd ui, wortels en aardappelen.', 'Bak de kip met ui 5 min goudbruin, voeg wortel, aardappel en een glas water toe en stoof 20 min.', 'Voeg olijven en citroensap toe, laat nog 8 min sudderen en werk af met verse peterselie.'],
        ar: ['اسلق الزيتون الأخضر ٥ دقائق في ماء مغلي ثم صفّه. قطّع البصل والجزر والبطاطس.', 'قلّب قطع الدجاج مع البصل ٥ دقائق، أضف الجزر والبطاطس وكوب ماء واتركها تطهى ٢٠ دقيقة على نار هادئة.', 'أضف الزيتون وعصير الليمون لمدة ٨ دقائق حتى يتخثر المرق، وزيّن بالبقدونس الطازج.'],
        it: ['Sbollenta le olive verdi per 5 min e scolale. Taglia cipolla, carote e patate.', 'Rosola il pollo con la cipolla 5 min, unisci carote, patate e un bicchiere d’acqua; cuoci coperto 20 min.', 'Aggiungi olive e succo di limone per altri 8 min e completa con prezzemolo fresco.']
      }
    },
    chorbalentilles: {
      n: ['Velvety Red Lentil, Tomato & Cilantro Chorba Soup', 'Samtige Rote-Linsen-Chorba mit Tomate und Koriander', 'Chorba cremosa de lentejas rojas, tomate y cilantro', 'Fluweelzachte rode-linzenchorba met tomaat en koriander', 'شوربة العدس الأحمر بالطماطم والكزبرة والليمون', 'Chorba vellutata di lenticchie rosse, pomodoro e coriandolo'],
      tip: [
        'Squeeze fresh lemon juice right into each bowl at the table to brighten the warm spices.',
        'Einen Spritzer frischen Zitronensaft erst direkt am Tisch in die Schale geben.',
        'Añade unas gotas de limón fresco justo al servir para realzar todos los aromas.',
        'Knijp pas aan tafel wat vers citroensap boven de kom voor extra frisheid.',
        'أضف عصرة ليمون طازج في كل صحن عند التقديم مباشرة لإبراز النكهة الدافئة.',
        'Aggiungi qualche goccia di limone fresco direttamente nel piatto a tavola.'
      ],
      s: {
        en: ['Rinse red lentils. Sauté diced onion, carrots, and potatoes 4 min in a pot with a drizzle of oil and pantry spices.', 'Add crushed tomatoes, red lentils, and cover generously with water; simmer 18 min until tender.', 'Blend lightly or leave rustic, then serve piping hot topped with chopped cilantro and lemon wedges.'],
        de: ['Rote Linsen abspülen. Gewürfelte Zwiebel, Karotten und Kartoffeln 4 Min. mit etwas Öl und Gewürzen anschwitzen.', 'Gehackte Tomaten und Linsen zugeben, reichlich mit Wasser bedecken und 18 Min. weich kochen.', 'Nach Wunsch kurz anpürieren und heiß mit frischem Koriander und Zitrone servieren.'],
        es: ['Lava las lentejas rojas. Rehoga cebolla, zanahoria y patata en dados 4 min con aceite y especias.', 'Añade el tomate triturado, las lentejas y cubre con agua; cuece 18 min a fuego suave.', 'Tritura ligeramente si prefieres textura cremosa y sirve con cilantro fresco y limón.'],
        nl: ['Spoel de rode linzen af. Fruit ui, wortel en aardappel in blokjes 4 min met olie en kruiden.', 'Voeg tomatenblokjes en linzen toe, schenk er ruim water bij en kook 18 min zachtjes gaar.', 'Pureer kort of laat rustiek en serveer warm met verse koriander en citroen.'],
        ar: ['اغسل العدس الأحمر جيداً. شوّح البصل والجزر والبطاطس المقطعة ٤ دقائق مع قليل من الزيت والتوابل.', 'أضف الطماطم والعدس الأحمر واغمُر المكونات بالماء، واتركها تطهى ١٨ دقيقة على نار هادئة.', 'اطحن الشوربة خفيفاً أو اتركها بقوامها، وقدّمها ساخنة مع الكزبرة الطازجة وعصرة ليمون.'],
        it: ['Sciacqua le lenticchie rosse. Rosola cipolla, carote e patate a dadini per 4 min con olio e spezie.', 'Unisci la polpa di pomodoro, le lenticchie e copri con acqua; cuoci 18 min a fuoco dolce.', 'Frulla leggermente per una consistenza vellutata e servi con coriandolo fresco e limone.']
      }
    },
    gratinpoulet: {
      n: ['Golden Chicken, Potato & Melting Cheese Gratin', 'Goldbrauner Hähnchen-Kartoffel-Käse-Auflauf', 'Gratinado fundente de patatas, pollo y queso', 'Romige aardappel-kipgratin met gesmolten kaas', 'غراتان الدجاج والبطاطس بالجبن الذائب في الفرن', 'Gratin filante di patate, pollo e formaggio'],
      tip: [
        'Dice the potatoes fairly small so they cook evenly and soak up the creamy chicken juices.',
        'Die Kartoffeln in eher kleine Würfel schneiden, damit sie gleichmäßig garen und saftig werden.',
        'Corta las patatas en dados medianos para que queden tiernas y absorban toda la salsa.',
        'Snijd de aardappelen in niet te grote blokjes zodat ze gelijkmatig garen.',
        'قطّع البطاطس إلى مكعبات متوسطة حتى تنضج سريعاً وتتشرب الصلصة الكريمية اللذيذة.',
        'Taglia le patate a dadini regolari così cuoceranno in modo uniforme restando morbidissime.'
      ],
      s: {
        en: ['Boil or steam diced potatoes 12 min in salted water, then drain. Preheat oven to 190 °C (375 °F).', 'Sauté sliced chicken with onion and minced garlic 6–7 min in a skillet; season well.', 'Toss potatoes and chicken in a baking dish, pour whisked egg and cream on top, scatter grated cheese, and bake 18–20 min until bubbling golden.'],
        de: ['Kartoffelwürfel 12 Min. in Salzwasser vorkochen und abgießen. Ofen auf 190 °C vorheizen.', 'Geschnittenes Hähnchen mit Zwiebel und Knoblauch 6–7 Min. in der Pfanne braten und würzen.', 'Alles in eine Auflaufform geben, verquirltes Ei mit Rahm darüberießen, mit Reibkäse bestreuen und 18–20 Min. goldbraun überbacken.'],
        es: ['Cuece las patatas en dados 12 min en agua con sal y escurre. Precalienta el horno a 190 °C.', 'Saltea el pollo troceado con cebolla y ajo 6–7 min en la sartén y salpimienta.', 'Mezcla patatas y pollo en una fuente, vierte el huevo batido con la nata, cubre con queso rallado y gratina 18–20 min.'],
        nl: ['Kook de aardappelblokjes 12 min voor in gezouten water en giet af. Verwarm de oven op 190 °C.', 'Bak de kipreepjes met ui en knoflook 6–7 min in een pan en breng op smaak.', 'Verdeel aardappel en kip in een ovenschaal, schenk geklopt ei met room erover, bestrooi met geraspte kaas en bak 18–20 min goudbruin.'],
        ar: ['اسلق مكعبات البطاطس ١٢ دقيقة في ماء مملح ثم صفّها. سخّن الفرن على ١٩٠ درجة مئوية.', 'شوّح شرائح الدجاج مع البصل والثوم المفروم ٦–٧ دقائق في مقلاة وتبّلها جيداً.', 'اخلط البطاطس والدجاج في صينية فرن، اسكب خليط البيض والكريمة، غطِّ الوجه بالجبن المبشور وحمّرها ١٨–٢٠ دقيقة حتى تكتسب لوناً ذهبياً.'],
        it: ['Lessa le patate a dadini per 12 min in acqua salata e scolale. Preriscalda il forno a 190 °C.', 'Rosola il pollo a bocconcini con cipolla e aglio per 6–7 min in padella.', 'Riunisci patate e pollo in una pirofila, versa uovo sbattuto e panna, copri di formaggio grattugiato e gratina 18–20 min.']
      }
    }
  };

  function getRecipeText(id, lang, frName, frSteps, frTip) {
    if (!lang || lang === 'fr' || !REC_TR[id]) {
      return { n: frName, s: frSteps || [], tip: frTip || '' };
    }
    const tr = REC_TR[id];
    const idx = IDX[lang];
    const n = (tr.n && idx !== undefined && tr.n[idx]) ? tr.n[idx] : frName;
    const s = (tr.s && tr.s[lang] && tr.s[lang].length) ? tr.s[lang] : (frSteps || []);
    const tip = (tr.tip && idx !== undefined && tr.tip[idx]) ? tr.tip[idx] : (frTip || '');
    return { n, s, tip };
  }

  return { REC_TR, IDX, getRecipeText };
});
