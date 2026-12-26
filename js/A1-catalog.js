/* Produkt-Katalog
   CATRAW (Rohdaten), CAT/CATBY, Icon-Zuordnung (RICON/RNEW), Gruppen.
   Teil von Ilarias Zuhause. Alle js/*-Dateien teilen sich EINEN globalen Scope und werden
   in index.html in dieser Reihenfolge geladen (siehe docs/ARCHITECTURE.md). */
'use strict';
var catCur=0,SP=function(a,b){return [a,b]};
var CATRAW=`#Obst
Äpfel|e:🍎|st|6|red|apfel|1
Grüne Äpfel|e:🍏|st|6|lgreen|granny smith apfel|1
Birnen|e:🍐|st|4|lgreen|birne|1
Bananen|e:🍌|st|5|yellow|banane|1
Orangen|e:🍊|st|4|orange|orange|1
Mandarinen|v:mandarin|st|6|orange|clementinen|1
Zitronen|e:🍋|st|3|yellow|zitrone|1
Limetten|v:lime|st|3|dgreen|limette|1
Grapefruit|v:grapefruit|st|2|pink||1
Trauben|e:🍇|g|500|purple|weintrauben|100
Weisse Trauben|v:grapes_g|g|500|lgreen|weintrauben|100
Erdbeeren|e:🍓|g|250|red|erdbeere|100
Himbeeren|v:raspberry|g|250|dred|himbeere|100
Heidelbeeren|e:🫐|g|250|purple|blaubeeren|100
Brombeeren|v:blackberry|g|250|dbrown|brombeere|100
Kirschen|e:🍒|g|500|dred|kirsche|100
Pfirsiche|e:🍑|st|4|peach|pfirsich|1
Nektarinen|v:nectarine|st|4|peach|nektarine|1
Aprikosen|v:apricot|st|6|orange|marillen|1
Pflaumen|v:plum|st|6|purple|zwetschgen|1
Kiwi|e:🥝|st|4|kiwi||1
Mango|e:🥭|st|1|orange||1
Ananas|e:🍍|st|1|gold||1
Melone|e:🍉|st|1|lgreen|wassermelone honigmelone|1
Avocado|e:🥑|st|2|avo||1
Feigen|v:fig|st|4|purple||1
Granatapfel|v:pomegranate|st|1|dred||1
Datteln|v:dates|g|200|dbrown||50
Kokosnuss|e:🥥|st|1|brown||1
Rosinen|v:raisins|g|200|dbrown||50
Trockenfrüchte|v:driedfruit|g|200|orange|dörrobst|50
#Gemüse
Tomaten|e:🍅|g|500|red||100
Cherrytomaten|v:cherrytom|g|250|red|cherry|50
Gurken|e:🥒|st|2|dgreen|gurke|1
Zucchini|v:zucchini|st|2|dgreen||1
Aubergine|e:🍆|st|1|purple||1
Peperoni|e:🫑|st|3|red|paprika|1
Gelbe Peperoni|v:pepper_y|st|2|yellow|paprika|1
Karotten|e:🥕|g|500|orange|rüebli möhren|100
Radiesli|v:radish|pk|1|pink|radieschen|1
Kartoffeln|e:🥔|kg|2|tan|erdäpfel|0.5
Süsskartoffeln|e:🍠|kg|1|orange|süßkartoffel|0.25
Zwiebeln|e:🧅|kg|1|tan|zwiebel|0.25
Rote Zwiebeln|v:onion_red|g|500|purple|zwiebel|100
Knoblauch|e:🧄|st|1|cream||1
Lauch|v:leek|st|2|lgreen|porree|1
Frühlingszwiebeln|v:scallion|pk|1|lgreen||1
Ingwer|e:🫚|st|1|beige||1
Brokkoli|e:🥦|st|1|dgreen|broccoli|1
Blumenkohl|v:cauliflower|st|1|white||1
Kohlrabi|v:kohlrabi|st|2|lgreen||1
Rotkohl|v:cabbage_r|st|1|purple|rotkraut|1
Weisskohl|v:cabbage_w|st|1|lgreen||1
Spinat|v:spinach|g|200|dgreen||100
Salat|v:lettuce|st|1|lgreen|kopfsalat|1
Eisbergsalat|v:iceberg|st|1|lgreen|salat|1
Rucola|v:rocket|g|100|dgreen||50
Nüsslisalat|v:lambs|g|100|dgreen|feldsalat|50
Mischsalat|e:🥗|g|200|lgreen|salat|100
Pilze|e:🍄|g|250|beige|champignons|125
Steinpilze|v:porcini|g|250|brown||125
Fenchel|v:fennel|st|1|lgreen||1
Sellerie|v:celery|st|1|beige||1
Maiskolben|e:🌽|st|2|yellow|mais|1
Zuckerschoten|e:🫛|g|200|dgreen||100
Kürbis|v:pumpkin|st|1|orange||1
Randen|v:beet|st|3|dred|rote bete|1
Spargel|v:asparagus|pk|1|lgreen||1
Frische Kräuter|v:herbs|pk|1|dgreen|petersilie basilikum|1
Basilikum|v:basil|pk|1|dgreen||1
Petersilie|v:parsley|pk|1|dgreen||1
Schnittlauch|v:chives|pk|1|dgreen||1
Koriander|v:cilantro|pk|1|dgreen||1
Minze|v:mint|pk|1|dgreen||1
#Brot & Backwaren
Brot|e:🍞|st|1|tan||1
Ruchbrot|v:bread_ruch|st|1|dbrown||1
Zopf|v:zopf|st|1|gold||1
Toastbrot|v:toast|st|12|cream|toast|1
Vollkornbrot|v:bread_dark|st|1|brown||1
Baguette|e:🥖|st|1|tan||1
Brötchen|v:roll|pk|1|tan|semmel|1
Gipfeli|e:🥐|st|4|gold|croissant|1
Laugenbrezel|e:🥨|st|2|brown|brezel|1
Wraps|v:wrap|st|6|cream|tortilla|1
Pitabrot|v:pita|st|6|cream|pita|1
Knäckebrot|v:crisp|g|250|beige||50
Zwieback|v:rusk|g|250|beige||50
Biskuits|v:biscuit|g|200|tan|kekse|50
Guetzli|v:guetzli|g|200|brown|kekse plätzchen|50
Kuchen|e:🍰|st|1|pink||1
Pizzateig|v:dough|st|1|cream||1
Blätterteig|v:puff|st|1|cream||1
Mürbeteig|v:shortcrust|st|1|tan||1
Paniermehl|v:crumbs|g|250|cream|semmelbrösel|50
#Milch & Eier
Milch|v:milk_w|l|1|||0.25
Vollmilch|v:milk_f|l|1|blue||0.25
Magermilch|v:milk_m|l|1|lgreen||0.25
Haferdrink|v:carton_oat|l|1|cream|hafermilch|0.25
Sojadrink|v:carton_soy|l|1|cream|sojamilch|0.25
Mandeldrink|v:carton_alm|l|1|cream|mandelmilch|0.25
Rahm|v:carton_cream|ml|250|white|sahne|50
Halbrahm|v:carton_cream2|ml|250|white||50
Kaffeerahm|v:creamer|ml|200|white||20
Saurer Halbrahm|v:yog|ml|250|white|sauerrahm|50
Butter|v:butterblock|g|250|||50
Margarine|v:margarine|g|250|yellow||50
Eier|v:eggs6|st|6|||1
Bio-Eier|v:eggs_bio|st|6|cream|eier|1
Joghurt|v:yog|st|4|||1
Griechischer Joghurt|v:yog_gr|g|500|white||125
Fruchtjoghurt|v:yog_fr|st|4|pink||1
Quark|v:quark|g|500|white||125
Skyr|v:skyr|g|500|white||125
Hüttenkäse|v:cottage|g|200|white|cottage cheese|50
Frischkäse|v:c_cream|g|200|white|philadelphia|50
Käse|e:🧀|g|300|||50
Emmentaler|v:c_emmental|g|300|gold||50
Gruyère|v:c_gruyere|g|300|gold|gruyere|50
Appenzeller|v:c_appenzeller|g|300|gold||50
Raclettekäse|v:c_raclette|g|300|gold|raclette|50
Mozzarella|v:c_mozz|st|1|white||1
Parmesan|v:c_parmesan|g|150|gold||20
Feta|v:c_feta|g|200|white||50
Halloumi|v:c_halloumi|g|200|white||50
Mascarpone|v:mascarpone|g|250|white||60
Ricotta|v:ricotta|g|250|white||60
Reibkäse|v:c_grated|g|150|gold||30
Pudding|v:pudding|pk|4|brown|dessert|1
Dessert|v:dessert|pk|4|pink|pudding|1
#Fleisch & Fisch
Pouletbrust|v:m_chicken|g|500|pink|huhn hähnchen|125
Pouletschenkel|e:🍗|g|500|brown|huhn|125
Hackfleisch|v:m_mince|g|500|dred|gehacktes|125
Rindfleisch|v:m_beef|g|500|dred||125
Rindsfilet|v:m_fillet|g|400|dred||100
Schweinefleisch|v:m_pork|g|500|pink||125
Schweinssteak|v:m_porkchop|st|2|pink|steak|1
Fleisch|e:🥩|g|500|||125
Schnitzel|v:m_schnitzel|g|400|pink||100
Geschnetzeltes|v:m_strips|g|500|pink||125
Bratwurst|v:m_bratwurst|st|4|brown|wurst|1
Cervelat|v:m_cervelat|st|4|dred|wurst|1
Wienerli|v:m_wienerli|st|6|pink|würstchen|1
Speck|e:🥓|g|150|pink|bacon|30
Schinken|v:m_ham|g|150|pink||30
Salami|v:m_salami|g|150|dred||30
Aufschnitt|v:m_coldcuts|g|150|pink||30
Lachs|v:f_salmon|g|250|orange||125
Lachsfilet|v:f_salmonfil|g|250|orange||125
Räucherlachs|v:f_smoked|g|250|orange||125
Forelle|v:f_trout|g|250|blue||125
Fisch|e:🐟|g|250|||125
Thunfisch|v:f_tunacan|st|3|blue|dose|1
Sardinen|v:f_sardines|st|2|blue||1
Fischstäbchen|v:f_sticks|st|10|blue||1
Crevetten|e:🦐|g|250|pink|garnelen shrimps|125
Tofu|v:f_tofu|g|200|cream||100
Tempeh|v:f_tempeh|g|200|beige||100
Vegi Burger|v:f_veggieburger|g|200|brown|veggie|100
#Pasta, Reis & Vorrat
Nudeln|v:p_pasta|g|500|gold||125
Spaghetti|v:p_spag|g|500|||125
Penne|v:p_penne|g|500|||125
Fusilli|v:p_fusilli|g|500|||125
Hörnli|v:p_hoernli|g|500|gold|makkaroni|125
Lasagneplatten|v:p_lasagne|g|250|gold|lasagne|125
Gnocchi|v:p_gnocchi|g|500|cream||125
Reis|v:g_rice|g|500|||100
Basmatireis|v:g_rice_b|g|500|cream|reis|100
Risottoreis|v:g_rice_r|g|500|cream|reis|100
Vollkornreis|v:g_rice_w|g|500|brown|reis|100
Couscous|v:g_couscous|g|500|beige||100
Bulgur|v:g_bulgur|g|500|beige||100
Quinoa|v:g_quinoa|g|500|tan||100
Linsen|v:g_lentils|g|500|brown||100
Polenta|v:g_polenta|g|500|gold||125
Haferflocken|v:g_oats|g|500|beige||50
Mehl|v:g_flourbag|kg|1|||0.25
Weissmehl|v:g_flour|kg|1|white|mehl|0.25
Zopfmehl|v:g_flour_z|kg|1|white|mehl|0.25
Vollkornmehl|v:g_flour_w|kg|1|brown|mehl|0.25
Maisstärke|v:g_corn|g|250|white||25
Zucker|v:g_sugar|kg|1|||0.25
Puderzucker|v:g_sugar_p|g|250|white|staubzucker|50
Brauner Zucker|v:g_sugar_b|g|500|brown|zucker|100
Backpulver|v:baking_powder|st|6|white||1
Hefe|v:yeast|st|2|cream||1
Vanillezucker|v:vanilla_sugar|st|5|cream||1
Nüsse|v:n_nuts|g|200|brown|nussmischung|50
Mandeln|v:n_almond|g|200|beige||50
Baumnüsse|v:n_walnut|g|200|brown|walnüsse|50
Haselnüsse|v:n_hazel|g|200|brown||50
Erdnüsse|v:n_peanut|g|200|tan||50
Cashewnüsse|v:n_cashew|g|200|beige|cashew|50
Pistazien|v:n_pista|g|200|lgreen||50
Sonnenblumenkerne|v:s_sun|g|250|gold||50
Kürbiskerne|v:s_pump|g|250|dgreen||50
Chiasamen|v:s_chia|g|200|gray||20
Leinsamen|v:s_lin|g|200|brown||20
Sesam|v:s_sesam|g|200|cream||20
#Konserven & Saucen
Konserven|v:c_gen|st|3|||1
Gehackte Tomaten|v:c_tom|st|3|red|dosentomaten pelati|1
Tomatensauce|v:c_sauce|ml|500|red||250
Tomatenmark|v:t_tom|st|1|red||1
Passata|v:c_pass|ml|500|red||250
Mais (Dose)|v:c_corn|st|2|yellow|mais|1
Erbsen & Karotten|v:c_peacar|st|2|orange||1
Kichererbsen|v:c_chick|st|2|tan||1
Weisse Bohnen|v:c_wbean|st|2|cream|bohnen|1
Kidneybohnen|v:c_kidney|st|2|dred|bohnen|1
Pilze (Dose)|v:c_mush|st|1|beige|champignons|1
Ananas (Dose)|v:c_pine|st|1|gold||1
Pfirsiche (Dose)|v:c_peach|st|1|peach||1
Kokosmilch|v:c_coco|st|2|cream||1
Suppe (Dose)|v:c_soup|st|2|red|fertigsuppe|1
Gemüsebrühe|v:b_broth|st|1|dgreen|bouillon|1
Fleischbrühe|v:b_broth2|st|1|brown|bouillon|1
Ketchup|v:p_ketchup|ml|500|||50
Mayonnaise|v:s_mayo|g|250|cream|mayo|25
Senf|v:s_senf|st|1|gold||1
Sojasauce|v:s_soja|ml|250|dbrown|sojasosse|25
Pesto|v:s_pesto2|g|190|dgreen||50
Bratensauce|v:s_brat|ml|250|brown||50
Barbecuesauce|v:s_bbq|ml|250|dbrown|bbq|50
Sriracha|v:s_sriracha|ml|200|red||10
Sambal Oelek|v:s_sambal|g|200|red||20
Currysauce|v:s_curry|ml|250|gold||50
Salsa|v:s_salsa|g|200|red||50
Hummus|v:s_hummus|g|200|beige||50
Olivenöl|v:o_olive|ml|500|green||50
Rapsöl|v:o_raps|ml|500|gold||50
Sonnenblumenöl|v:o_sun|ml|500|yellow||50
Sesamöl|v:o_ses|ml|500|brown||50
Essig|v:o_essig|ml|500|brown||50
Balsamico|v:o_balsa|ml|500|dbrown|essig|50
Apfelessig|v:o_apfel|ml|500|gold|essig|50
Essiggurken|v:j_gherkin|g|350|lgreen|gurken|100
Oliven|v:j_olives|g|200|dgreen||50
Kapern|v:j_capers|st|1|dgreen||1
Peperoncini|v:j_pepper|st|1|red||1
Sauerkraut|v:j_kraut|g|500|cream||150
Rotkraut (Glas)|v:j_rotkraut|g|500|purple|rotkohl|150
#Frühstück & Süsses
Müsli|v:f_muesli|g|500|||50
Cornflakes|v:f_cornfl|g|375|gold||40
Granola|v:f_granola|g|500|brown||50
Schoko-Müsli|v:f_choco_m|g|375|dbrown|müsli|40
Porridge|v:f_porridge|g|500|beige|haferbrei|50
Honig|v:f_honey|g|500|||20
Konfitüre|v:f_jam|g|450|||25
Erdbeerkonfitüre|v:f_jam_e|g|450|red|marmelade|25
Aprikosenkonfitüre|v:f_jam_a|g|450|orange|marmelade|25
Nutella|v:f_nutella|g|450|dbrown|nusspli haselnuss|25
Erdnussbutter|v:f_pbutter|g|350|tan||25
Ovomaltine|v:f_ovo|g|500|gold|ovo|20
Ahornsirup|v:f_maple|ml|250|brown||25
Schokolade|v:f_choc|st|3|||1
Milchschokolade|v:f_choc_m|st|3|brown||1
Dunkle Schokolade|v:f_choc_d|st|3|dbrown||1
Backschokolade|v:f_choc_b|st|2|dbrown||1
Schokoriegel|v:f_bar|st|6|brown|riegel|1
Müesliriegel|v:f_riegel|st|6|tan|riegel|1
Chips|v:f_chips|g|200|||50
Paprika Chips|v:f_chips_p|g|200|red||50
Salzstangen|v:f_salzst|g|200|tan||50
Cracker|v:f_cracker|g|200|tan||50
Popcorn|v:f_popcorn|g|100|yellow||50
Nussmischung|v:f_nutmix2|g|200|brown|nüsse|50
Gummibärchen|v:f_gummy|g|200|red|süssigkeiten|50
Bonbons|v:f_candy|g|200|pink|süssigkeiten|20
Kaugummi|v:f_gum|st|2|lgreen||1
Kekse|v:f_kekse|g|200|tan|guetzli|50
Waffeln|e:🧇|pk|1|beige||1
Lebkuchen|v:f_lebk|pk|1|dbrown||1
#Gewürze & Backen
Salz|v:sp_salz|g|500|white||10
Meersalz|v:sp_meersalz|g|500|white|salz|10
Pfeffer|v:sp_pfeffer|pk|1|pepper||1
Paprikapulver|v:sp_paprika|pk|1|red|paprika|1
Zimt|v:sp_zimt|pk|1|cinn||1
Curry|v:sp_curry|pk|1|gold||1
Oregano|v:sp_oregano|pk|1|dgreen||1
Muskat|v:sp_muskat|pk|1|brown||1
Basilikum (getrocknet)|v:sp_basil_d|pk|1|dgreen|basilikum|1
Thymian|v:sp_thymian|pk|1|dgreen||1
Rosmarin|v:sp_rosmarin|pk|1|dgreen||1
Majoran|v:sp_majoran|pk|1|dgreen||1
Kreuzkümmel|v:sp_kreuz|pk|1|brown|kumin|1
Kurkuma|v:sp_kurkuma|pk|1|gold||1
Ingwerpulver|v:sp_ingwerp|pk|1|beige|ingwer|1
Chili|v:sp_chili|pk|1|red||1
Chiliflocken|v:sp_chiliflk|pk|1|red|chili|1
Knoblauchpulver|v:sp_knobip|pk|1|cream|knoblauch|1
Zwiebelpulver|v:sp_zwiebp|pk|1|beige|zwiebel|1
Lorbeerblätter|v:sp_lorbeer|pk|1|dgreen|lorbeer|1
Nelken|v:sp_nelken|pk|1|dbrown||1
Kümmel|v:sp_kuemmel|pk|1|brown||1
Vanille|v:sp_vanille|pk|1|dbrown||1
Safran|v:sp_safran|pk|1|orange||1
Kräutersalz|v:sp_kraeutersalz|pk|1|dgreen||1
Italienische Kräuter|v:sp_ital|pk|1|dgreen||1
Gewürzmischung|v:sp_mix|pk|1|tan||1
Grillgewürz|v:sp_grill|pk|1|dred||1
Natron|v:b_natron|pk|1|white||1
Gelatine|v:b_gelatine|pk|1|cream||1
Puddingpulver|v:b_pudp|pk|1|yellow||1
Kuchenglasur|v:b_glasur|pk|1|brown||1
Zuckerstreusel|v:b_streusel|pk|1|pink||1
#Getränke
Wasser|v:d_water|st|6|||1
Mineralwasser|v:d_mineral|st|6|blue|sprudel|1
Stilles Wasser|v:d_still|st|6|white|wasser ohne kohlensäure|1
Apfelsaft|v:d_apple|l|1|gold|saft|0.25
Orangensaft|v:d_orange|l|1|orange|saft|0.25
Multivitaminsaft|v:d_multi|l|1|orange|saft|0.25
Traubensaft|v:d_grape|l|1|purple|saft|0.25
Tomatensaft|v:d_tomj|l|1|red|saft|0.25
Saft|v:d_juice|l|1|||0.25
Eistee|v:d_icetea|l|1|gold|ice tea|0.25
Sirup|v:d_syrup|ml|700|||50
Himbeersirup|v:d_syrup_h|ml|700|red|sirup|50
Cola|v:d_cola|st|6|dred||1
Cola Zero|v:d_colaz|st|6|black||1
Fanta|v:d_fanta|st|6|orange|limo|1
Sprite|v:d_sprite|st|6|lgreen|limo|1
Rivella|v:d_rivella|st|6|red||1
Ginger Ale|v:d_gingerale|st|6|gold||1
Tonic Water|v:d_tonic|st|6|blue||1
Energy Drink|v:d_energy|st|4|blue|red bull|1
Limonade|v:d_limo|l|1|yellow||0.25
Bier|v:d_beer|st|6|gold||1
Alkoholfreies Bier|v:d_beer0|st|6|tan|bier|1
Rotwein|v:d_red|ml|750|dred|wein|150
Weisswein|v:d_white|ml|750|lgreen|wein|150
Rosé|v:d_rose|ml|750|pink|wein|150
Prosecco|v:d_prosecco|ml|750|gold|sekt|150
Champagner|v:d_champ|ml|750|gold||150
Whisky|v:d_whisky|ml|700|brown||40
Wodka|v:d_vodka|ml|700|white||40
Gin|v:d_gin|ml|700|teal||40
Rum|v:d_rum|ml|700|brown||40
Likör|v:d_liqueur|ml|700|dred||40
Kaffee|v:d_coffee|g|500|||20
Kaffeebohnen|v:d_beans|g|500|dbrown|kaffee|20
Kaffeekapseln|v:d_capsule|st|10|dbrown|nespresso kaffee|1
Löslicher Kaffee|v:d_instant|g|200|brown|instant kaffee|10
Espresso|v:d_espresso|g|250|black||15
Tee|v:d_tea|st|20|||1
Schwarztee|v:d_teab|st|20|dbrown|tee|1
Grüntee|v:d_teag|st|20|dgreen|tee|1
Kräutertee|v:d_teah|st|20|lgreen|tee|1
Früchtetee|v:d_teaf|st|20|red|tee|1
Pfefferminztee|v:d_team|st|20|dgreen|minze tee|1
Kamillentee|v:d_teac|st|20|yellow|tee|1
Kakao|v:d_cocoa|g|500|||20
Trinkschokolade|v:d_trinkschoko|g|400|brown|kakao|30
#Tiefkühl
Tiefkühlgemüse|v:z_veg|g|600|||150
Tiefkühlerbsen|v:z_peas|g|500|dgreen|erbsen|125
Tiefkühlspinat|v:z_spin|g|450|dgreen|spinat|150
Tiefkühlbeeren|v:z_berry|g|300|purple|beeren|100
Pommes Frites|v:z_fries|g|750|gold|pommes|250
Rösti|v:z_roesti|g|500|gold||125
Kroketten|v:z_kroq|g|500|tan||125
Pizza|v:z_pizza|st|2|||1
Tiefkühlfisch|v:z_fish|g|400|blue|fisch|100
Chicken Nuggets|v:z_nug|g|400|tan|poulet|100
Fertiggericht|v:z_meal|st|1|red|tk gericht|1
Eiscreme|v:z_ice|ml|500|||100
Glacé|v:z_glace|ml|500|pink|eis|100
Eis am Stiel|v:z_popsicle|st|6|orange|glacé|1
Eiswürfel|v:z_cubes|kg|1|blue||0.25
#Putzen & Waschen
Spülmittel|v:h_spuel|ml|500|||20
Allzweckreiniger|v:h_allz|ml|750|||30
Spülspray|v:h_spuelsp|ml|500|||25
Glasreiniger|v:h_glass|ml|500|||25
WC-Reiniger|v:h_wc|ml|750|||30
Schwamm|v:h_sponge|st|1|||1
Schwämme|v:h_sponges|st|6|yellow|schwamm|1
Geschirrtabs|v:h_tabs|st|30|||1
Spülmaschinensalz|v:h_salt|g|1000|white||50
Klarspüler|v:h_rinse|ml|500|blue||10
Maschinenreiniger|v:h_mach|st|1|white||1
Entkalker|v:h_descale|ml|500|white||50
Backofenreiniger|v:h_oven|ml|500|red||50
Badreiniger|v:h_bath|ml|750|teal||30
Kalkreiniger|v:h_kalk|ml|750|blue||30
Bodenreiniger|v:h_floor|ml|750|lgreen||30
Parkettreiniger|v:h_parkett|ml|750|brown|boden|30
Scheuermilch|v:h_scheuer|ml|500|beige||25
Fettlöser|v:h_fett|ml|500|yellow||25
Desinfektionsmittel|v:h_desinf|ml|500|teal||25
Rohrreiniger|v:h_rohr|ml|1000|dgreen||100
WC-Steine|v:h_wcstein|st|1|blue||1
Waschmittel|v:h_wash|ml|2000|||100
Colorwaschmittel|v:h_wash_c|ml|2000|red|waschmittel|100
Feinwaschmittel|v:h_wash_f|ml|2000|pink|waschmittel|100
Weichspüler|v:h_soft|ml|1000|||50
Fleckentferner|v:h_stain|ml|500|orange||25
Putztücher|v:h_wipes|st|10|blue|mikrofasertücher|1
Spültücher|v:h_wipes2|st|5|lgreen||1
Putzhandschuhe|v:h_gloves|st|1|yellow||1
Müllsäcke|v:h_bag|st|20|||1
Kehrichtsäcke|v:h_bag2|st|20|gray|müllsäcke abfall|1
Kompostbeutel|v:h_bag3|st|20|dgreen||1
#Bad & Pflege
Zahnpasta|v:b_tpaste|st|2|||1
Zahnbürste|v:b_tbrush|st|1|blue||1
Zahnseide|v:b_floss|st|1|white||1
Mundspülung|v:b_mouth|ml|500|teal||20
Deo|v:b_deo|st|1|||1
Seife|v:b_soap|st|3|||1
Handseife|v:b_soaph|ml|300|pink|seife|10
Duschseife|v:b_showersoap2|st|3|white|seifenstück|1
Shampoo|v:b_shampoo|ml|250|||10
Duschgel|v:b_shower|ml|250|||15
Conditioner|v:b_cond|ml|250|pink|spülung|10
Haarspray|v:b_hairsp|ml|250|gray||5
Haargel|v:b_gel|st|1|blue||1
Haarfarbe|v:b_color|st|1|brown||1
Körperlotion|v:b_lotion|st|1|white|bodylotion|1
Handcreme|v:b_hand|st|1|pink||1
Gesichtscreme|v:b_face|st|1|cream||1
Sonnencreme|v:b_sun|st|1|orange||1
Lippenpflege|v:b_lip|st|1|red||1
Rasierklingen|v:b_razor|st|4|gray|rasierer|1
Rasierschaum|v:b_foam|ml|200|white||10
Aftershave|v:b_after|ml|100|teal||5
Parfum|v:b_parfum|st|1|purple||1
Badeschaum|v:b_foambath|ml|500|purple||50
Wattepads|v:b_cotton|pk|1|white||1
Wattestäbchen|v:b_qtip|pk|1|white||1
Abschminktücher|v:b_makeupw|pk|1|pink||1
Feuchttücher|v:b_wet|pk|1|blue||1
Tampons|v:b_tampon|pk|1|pink||1
Damenbinden|v:b_pad|pk|1|pink||1
Slipeinlagen|v:b_liner|pk|1|pink||1
Pflaster|v:b_plaster|pk|1|cream||1
Nagellackentferner|v:b_polish|st|1|gray||1
Toilettenpapier|v:b_toiletp|st|8|||1
Taschentücher|v:b_tissue|st|10|||1
Kosmetiktücher|v:b_cosm2|pk|1|pink|taschentücher|1
#Haushalt & Co.
Küchenrolle|v:k_roll|st|4|||1
Alufolie|v:k_foil|st|1|||1
Frischhaltefolie|v:k_wrap|st|1|white||1
Backpapier|v:k_baking|st|1|||1
Butterbrotpapier|v:k_butterbrot|st|1|cream||1
Gefrierbeutel|v:k_freezerbag|pk|1|white||1
Servietten|v:k_napkin|pk|1|red||1
Handtücher|v:k_towel|st|2|||1
Geschirrtücher|v:k_dish|pk|1|cream||1
Badetuch|v:k_bath|st|1|blue||1
Waschlappen|v:k_wash|pk|1|pink||1
Batterien AA|v:k_batt|st|4|gold|batterie|1
Batterien AAA|v:k_batt3|st|4|blue|batterie|1
Knopfzellen|v:k_coin|pk|1|gray|batterie|1
Glühbirnen|v:k_bulb|st|2|yellow|lampe led|1
LED-Lampen|v:k_led|pk|1|white|glühbirne|1
Kerzen|v:k_candle|pk|1|cream||1
Teelichter|v:k_tea|pk|1|white|kerzen|1
Streichhölzer|v:k_match|pk|1|red|feuerzeug|1
Klebeband|v:k_tape|st|1|tan||1
Briefumschläge|v:k_env|pk|1|cream||1
Druckerpapier|v:k_paper|pk|1|white||1
Druckerpatronen|v:k_ink|pk|1|black|tinte|1
Notizblock|v:k_pad|st|1|yellow||1
Stifte|v:k_pens|pk|1|blue||1
Staubsaugerbeutel|v:k_vac|pk|1|gray||1
Kaffeefilter|v:k_filter|pk|1|tan||1
Insektenspray|v:k_insect|ml|400|dgreen||20
Blumenerde|v:k_soil|pk|1|dbrown||1
Blumendünger|v:k_fert|ml|500|dgreen||20
Katzenfutter|v:k_catfood|st|12|brown||1
Hundefutter|v:k_dogfood|st|6|brown||1
Katzenstreu|v:k_litter|kg|5|beige||0.5
Vogelfutter|v:k_bird|g|500|gold||50
Leckerli|v:k_treat|pk|1|brown|tierfutter|1
Babynahrung|v:j_baby|st|4|orange||1
Babymilch|v:k_babym|g|800|cream|pre milch|100
Windeln|v:k_diaper|pk|1|blue||1
Babytücher|v:k_babyw|pk|1|blue|feuchttücher|1
`;
var COLC={red:['#d9483b','#a8281f'],dred:['#a8281f','#6e1510'],dgreen:['#6fae4f','#437a2f'],lgreen:['#a9d36a','#6fa03a'],green:['#8cc765','#5a9a3a'],orange:['#f2993a','#c5701a'],yellow:['#f2d94a','#c9ac1f'],gold:['#e6b231','#b4851a'],purple:['#7a4a8a','#4f2a5e'],brown:['#b9763f','#7d4a22'],dbrown:['#6b4429','#3d2414'],cream:['#efe6d2','#cdbb94'],white:['#f4f1ea','#cfc8b8'],blue:['#7fb4d6','#3d6f94'],pink:['#f0a3b0','#c9677a'],gray:['#b9c0c4','#7d878c'],black:['#4c4c4c','#2c2c2c'],teal:['#7ab8a8','#3f8a78'],tan:['#e0b96a','#b4852f'],beige:['#e6d0a8','#b9965a'],peach:['#f4a77a','#d06f45'],kiwi:['#9dbf4a','#6a8a2a'],avo:['#6f8f3a','#3f5a22'],pepper:['#5a5550','#2f2b28'],cinn:['#b9763f','#7d4a22']};
var CAT=[],CATBY={};
(function(){var cur=null;CATRAW.split('\n').forEach(function(l){l=l.trim();if(!l)return;if(l.charAt(0)==='#'){cur=[l.slice(1).trim(),[]];CAT.push(cur);return}
 var f=l.split('|'),c=COLC[f[4]]||[],mn=parseFloat(f[3]);var st=parseFloat(f[6]);cur[1].push([f[0],f[1],f[2],c[0],c[1],f[5]||'',mn,st]);
 var key=f[0].toLowerCase();CATBY[key]=[f[0],f[1]];if(!isNaN(mn))PRESET[key]=[f[2],mn,isNaN(st)?null:st]})})();
if(S.v<6){S.rooms.forEach(function(r){r.p.forEach(function(p){var key=String(p.n).trim().toLowerCase(),x=PRESET[key],c=CATBY[key];if(c&&ICONS[p.k])p.k=c[1];if(x){var ou=p.u||'pk';if(ou!==x[0]){p.q=null;p.u=x[0];p.m=x[1]}else if(p.m==null)p.m=x[1];if(x[2]!=null)p.e=x[2];if(p.s!=null&&p.q==null)p.q=p.m}})});S.v=6;save()}
if(S.v<7){S.rooms.forEach(function(r){(r.lb||[]).forEach(function(l){if(l.d&&l.s==null&&!l.tpl)l.tpl=1})});S.v=7;save()}
if(S.v<8){S.rooms.forEach(function(r){r.k=roomIcon(r.n)});S.v=8;save()}
var RICON={"Rührei mit Brot": "e:🍳+🍞", "Müsli mit Joghurt": "e:🥣+🥛", "Omelett mit Käse": "e:🍳+🧀", "Porridge": "e:🥣+🌾", "Spaghetti Bolognese": "e:🍝+🥩", "Pasta Carbonara": "e:🍝+🥓", "Pasta Pesto": "e:🍝+🌿", "Gebratener Reis": "e:🍚+🥕", "Risotto": "e:🍚+🧈", "Burger": "e:🍔", "Lachs mit Gemüse": "e:🍣+🥦", "Poulet mit Kartoffeln": "e:🍗+🥔", "Steak mit Salat": "e:🥩+🥬", "Tomatensuppe": "e:🍅+🍲", "Kürbissuppe": "e:🎃+🍲", "Griechischer Salat": "e:🥗+🫒", "Caesar Salat": "e:🥗+🍗", "Pizza Margherita": "e:🍕+🍅", "Gemüse-Curry": "e:🍛+🥕", "Käse-Toast": "e:🥪+🧀", "Kartoffelstock mit Spiegelei": "e:🥔+🍳", "Pancakes": "e:🥞", "French Toast": "e:🍞+🍯", "Avocado-Toast": "e:🥑+🍞", "Spiegeleier mit Speck": "e:🍳+🥓", "Birchermüesli": "e:🥣+🍎", "Griessbrei": "e:🥣+🍒", "Smoothie Bowl": "e:🥣+🍓", "Zopf mit Konfitüre": "e:🥐+🍓", "Eierbrot": "e:🥚+🍞", "Pasta Arrabbiata": "e:🍝+🌶️", "Spaghetti Aglio e Olio": "e:🍝+🧄", "Lasagne": "e:🍝+🧀", "Älplermagronen": "e:🍝+🥔", "Pasta mit Rahmsauce und Schinken": "e:🍝+🍖", "Gnocchi mit Tomatensauce": "e:🥟+🍅", "Pasta Primavera": "e:🍝+🥬", "Tomatenrisotto": "e:🍚+🍅", "Spaghetti alla Napoletana": "e:🍝+🍃", "Pasta mit Thunfisch": "e:🍝+🐟", "Nasi Goreng": "e:🍚+🥚", "Reis mit Poulet und Curry": "e:🍛+🍗", "Gehacktes mit Hörnli": "e:🍽️+🥩", "Cordon bleu": "e:🍖+🧀", "Wienerschnitzel": "e:🍖+🍋", "Zürcher Geschnetzeltes": "e:🍲+🍄", "Braten mit Kartoffeln": "e:🥩+🥔", "Pouletflügeli": "e:🍗+🔥", "Fischknusperli": "e:🐟+🍟", "Lachs mit Reis": "e:🍣+🍚", "Crevetten mit Knoblauch": "e:🦐+🧄", "Fischstäbchen mit Kartoffelstock": "e:🐟+🥔", "Bratwurst mit Zwiebelsauce": "e:🌭+🧅", "Hackbraten": "e:🍞+🥩", "Hamburger Steak": "e:🥩+🍳", "Poulet im Ofen": "e:🍗+♨️", "Schweinssteak mit Gemüse": "e:🥩+🥕", "Chili con Carne": "e:🌶️+🫘", "Minestrone": "e:🍲+🥕", "Kartoffelsuppe": "e:🍲+🥔", "Hühnersuppe": "e:🍲+🍗", "Gerstensuppe": "e:🍲+🌾", "Linsensuppe": "e:🍲+🫘", "Broccolisuppe": "e:🍲+🥦", "Nudelsalat": "e:🥗+🍝", "Kartoffelsalat": "e:🥗+🥔", "Tomaten-Mozzarella": "e:🍅+🧀", "Gemischter Salat": "e:🥗", "Thunfischsalat": "e:🥗+🐟", "Couscous-Salat": "e:🥗+🌾", "Gemüsepfanne mit Reis": "e:🥘+🍚", "Spinat mit Spiegelei": "e:🥬+🍳", "Gemüselasagne": "e:🍆+🧀", "Ratatouille": "e:🍆+🍅", "Kichererbsen-Curry": "e:🍛+🫘", "Falafel mit Hummus": "e:🧆", "Gemüsegratin": "e:🥘+🧀", "Käsespätzli": "e:🧀+🧅", "Raclette": "e:🔥+🧀", "Käsefondue": "e:🫕", "Pilzrisotto": "e:🍚+🍄", "Gemüsesuppe mit Brot": "e:🍲+🍞", "Tortilla de Patatas": "e:🍳+🥔", "Rösti mit Spiegelei": "e:🥔+🥚", "Capuns": "e:🥬+🥟", "Pizokel": "e:🌾+🥟", "Rheintaler Ribelmais": "e:🌽", "Härdöpfelstock mit Wurst": "e:🥔+🌭", "Tagliatelle mit Schinkenrahm": "e:🍝+🥛", "Ghackets mit Hörnli": "e:🥘+🥩", "Fotzelschnitten": "e:🍞+🥚", "Flammkuchen": "e:🍕+🧅", "Ofenkartoffeln mit Quark": "e:🥔+🥣", "Berner Platte light": "e:🍽️+🌭", "Burrito": "e:🌯", "Tacos": "e:🌮", "Quesadilla": "e:🫓+🧀", "Guacamole mit Nachos": "e:🥑+🌮", "Pad Thai": "e:🍜+🥜", "Sushi Bowl": "e:🍱", "Gebratene Nudeln": "e:🍜+🥕", "Chicken Teriyaki": "e:🍗+🍯", "Thai-Curry": "e:🍛+🥥", "Ramen": "e:🍜", "Pizza Prosciutto": "e:🍕+🍖", "Pizza Funghi": "e:🍕+🍄", "Pizza Tonno": "e:🍕+🐟", "Hummus-Wrap": "e:🌯+🫘", "Shakshuka": "e:🍳+🍅", "Köttbullar": "e:🧆+🍝", "Paella": "e:🥘+🦐", "Gyros mit Tzatziki": "e:🥙", "Kartoffelgratin": "e:🥔+🧀", "Pasta-Auflauf": "e:🍝+♨️", "Gemüse aus dem Ofen": "e:🥕+♨️", "Hackfleisch-Auflauf": "e:🥩+♨️", "Pouletbrust gefüllt": "e:🍗+🧀", "Lachs im Ofen": "e:🍣+♨️", "Blumenkohl-Gratin": "e:🥦+🧀", "Quiche Lorraine": "e:🥧+🥓", "Käseplatte": "e:🧀+🍇", "Bruschetta": "e:🍞+🍅", "Gemüsesticks mit Dip": "e:🥕+🥣", "Popcorn": "e:🍿", "Toast Hawaii": "e:🍍", "Wraps mit Poulet": "e:🌯+🍗", "Hot Dog": "e:🌭", "Nachos überbacken": "e:🌮+🧀", "Schokoladenkuchen": "e:🍫+🍰", "Apfelkuchen": "e:🍎+🥧", "Brownies": "e:🍫+🟫", "Guetzliteig": "e:🍪+🥄", "Vanillecreme": "e:🍮", "Fruchtsalat": "e:🍓+🍊", "Panna Cotta": "e:🍮+🍓", "Crêpes": "e:🥞+🍫", "Milchreis": "e:🍚+🥛", "Erdbeertörtchen": "e:🍓+🥧", "Pommes mit Fischstäbchen": "e:🍟+🐟", "Spaghetti mit Ketchup": "e:🍝+🥫", "Mini-Pizzas": "e:🍕+⭐", "Pfannkuchen mit Apfelmus": "e:🥞+🍎", "Nuggets mit Gemüse": "e:🍗+🥦", "Kartoffelstock mit Gehacktem": "e:🥔+🥩"};
var ROLD={"Rührei mit Brot": "eggs", "Müsli mit Joghurt": "bowl", "Omelett mit Käse": "eggs", "Porridge": "bowl", "Spaghetti Bolognese": "pasta", "Pasta Carbonara": "pasta", "Pasta Pesto": "pasta", "Gebratener Reis": "bowl", "Risotto": "bowl", "Burger": "burger", "Lachs mit Gemüse": "fish", "Poulet mit Kartoffeln": "steak", "Steak mit Salat": "steak", "Tomatensuppe": "soup", "Kürbissuppe": "soup", "Griechischer Salat": "salad", "Caesar Salat": "salad", "Pizza Margherita": "pizza", "Gemüse-Curry": "bowl", "Käse-Toast": "cheese", "Kartoffelstock mit Spiegelei": "eggs", "Pancakes": "eggs", "French Toast": "eggs", "Avocado-Toast": "eggs", "Spiegeleier mit Speck": "eggs", "Birchermüesli": "bowl", "Griessbrei": "bowl", "Smoothie Bowl": "bowl", "Zopf mit Konfitüre": "cheese", "Eierbrot": "eggs", "Pasta Arrabbiata": "pasta", "Spaghetti Aglio e Olio": "pasta", "Lasagne": "pasta", "Älplermagronen": "pasta", "Pasta mit Rahmsauce und Schinken": "pasta", "Gnocchi mit Tomatensauce": "pasta", "Pasta Primavera": "pasta", "Tomatenrisotto": "bowl", "Spaghetti alla Napoletana": "pasta", "Pasta mit Thunfisch": "pasta", "Nasi Goreng": "bowl", "Reis mit Poulet und Curry": "bowl", "Gehacktes mit Hörnli": "pasta", "Cordon bleu": "steak", "Wienerschnitzel": "steak", "Zürcher Geschnetzeltes": "steak", "Braten mit Kartoffeln": "steak", "Pouletflügeli": "steak", "Fischknusperli": "fish", "Lachs mit Reis": "fish", "Crevetten mit Knoblauch": "fish", "Fischstäbchen mit Kartoffelstock": "fish", "Bratwurst mit Zwiebelsauce": "steak", "Hackbraten": "steak", "Hamburger Steak": "burger", "Poulet im Ofen": "steak", "Schweinssteak mit Gemüse": "steak", "Chili con Carne": "bowl", "Minestrone": "soup", "Kartoffelsuppe": "soup", "Hühnersuppe": "soup", "Gerstensuppe": "soup", "Linsensuppe": "soup", "Broccolisuppe": "soup", "Nudelsalat": "salad", "Kartoffelsalat": "salad", "Tomaten-Mozzarella": "salad", "Gemischter Salat": "salad", "Thunfischsalat": "salad", "Couscous-Salat": "salad", "Gemüsepfanne mit Reis": "bowl", "Spinat mit Spiegelei": "eggs", "Gemüselasagne": "pasta", "Ratatouille": "bowl", "Kichererbsen-Curry": "bowl", "Falafel mit Hummus": "bowl", "Gemüsegratin": "cheese", "Käsespätzli": "pasta", "Raclette": "cheese", "Käsefondue": "cheese", "Pilzrisotto": "bowl", "Gemüsesuppe mit Brot": "soup", "Tortilla de Patatas": "eggs", "Rösti mit Spiegelei": "eggs", "Capuns": "cheese", "Pizokel": "pasta", "Rheintaler Ribelmais": "bowl", "Härdöpfelstock mit Wurst": "steak", "Tagliatelle mit Schinkenrahm": "pasta", "Ghackets mit Hörnli": "pasta", "Fotzelschnitten": "eggs", "Flammkuchen": "pizza", "Ofenkartoffeln mit Quark": "cheese", "Berner Platte light": "steak", "Burrito": "burger", "Tacos": "burger", "Quesadilla": "cheese", "Guacamole mit Nachos": "bowl", "Pad Thai": "pasta", "Sushi Bowl": "fish", "Gebratene Nudeln": "pasta", "Chicken Teriyaki": "steak", "Thai-Curry": "bowl", "Ramen": "soup", "Pizza Prosciutto": "pizza", "Pizza Funghi": "pizza", "Pizza Tonno": "pizza", "Hummus-Wrap": "burger", "Shakshuka": "eggs", "Köttbullar": "steak", "Paella": "bowl", "Gyros mit Tzatziki": "steak", "Kartoffelgratin": "cheese", "Pasta-Auflauf": "pasta", "Gemüse aus dem Ofen": "bowl", "Hackfleisch-Auflauf": "pasta", "Pouletbrust gefüllt": "steak", "Lachs im Ofen": "fish", "Blumenkohl-Gratin": "cheese", "Quiche Lorraine": "pizza", "Käseplatte": "cheese", "Bruschetta": "cheese", "Gemüsesticks mit Dip": "salad", "Popcorn": "bowl", "Toast Hawaii": "cheese", "Wraps mit Poulet": "burger", "Hot Dog": "burger", "Nachos überbacken": "cheese", "Schokoladenkuchen": "cheese", "Apfelkuchen": "cheese", "Brownies": "cheese", "Guetzliteig": "cheese", "Vanillecreme": "bowl", "Fruchtsalat": "bowl", "Panna Cotta": "bowl", "Crêpes": "eggs", "Milchreis": "bowl", "Erdbeertörtchen": "cheese", "Pommes mit Fischstäbchen": "fish", "Spaghetti mit Ketchup": "pasta", "Mini-Pizzas": "pizza", "Pfannkuchen mit Apfelmus": "eggs", "Nuggets mit Gemüse": "steak", "Kartoffelstock mit Gehacktem": "steak"};
var RNEW={"Rührei mit Brot": "eggs+🍳+🍞", "Müsli mit Joghurt": "bowl+🥣+🥛", "Omelett mit Käse": "eggs+🍳+🧀", "Porridge": "bowl+🥣+🌾", "Spaghetti Bolognese": "pasta+🍝+🥩", "Pasta Carbonara": "pasta+🍝+🥓", "Pasta Pesto": "pasta+🍝+🌿", "Gebratener Reis": "bowl+🍚+🥕", "Risotto": "bowl+🍚+🧈", "Burger": "burger+🍔", "Lachs mit Gemüse": "fish+🍣+🥦", "Poulet mit Kartoffeln": "steak+🍗+🥔", "Steak mit Salat": "steak+🥩+🥬", "Tomatensuppe": "soup+🍅+🍲", "Kürbissuppe": "soup+🎃+🍲", "Griechischer Salat": "salad+🥗+🫒", "Caesar Salat": "salad+🥗+🍗", "Pizza Margherita": "pizza+🍕+🍅", "Gemüse-Curry": "bowl+🍛+🥕", "Käse-Toast": "cheese+🥪+🧀", "Kartoffelstock mit Spiegelei": "eggs+🥔+🍳", "Pancakes": "eggs+🥞", "French Toast": "eggs+🍞+🍯", "Avocado-Toast": "eggs+🥑+🍞", "Spiegeleier mit Speck": "eggs+🍳+🥓", "Birchermüesli": "bowl+🥣+🍎", "Griessbrei": "bowl+🥣+🍒", "Smoothie Bowl": "bowl+🥣+🍓", "Zopf mit Konfitüre": "cheese+🥐+🍓", "Eierbrot": "eggs+🥚+🍞", "Pasta Arrabbiata": "pasta+🍝+🌶️", "Spaghetti Aglio e Olio": "pasta+🍝+🧄", "Lasagne": "pasta+🍝+🧀", "Älplermagronen": "pasta+🍝+🥔", "Pasta mit Rahmsauce und Schinken": "pasta+🍝+🍖", "Gnocchi mit Tomatensauce": "pasta+🥟+🍅", "Pasta Primavera": "pasta+🍝+🥬", "Tomatenrisotto": "bowl+🍚+🍅", "Spaghetti alla Napoletana": "pasta+🍝+🍃", "Pasta mit Thunfisch": "pasta+🍝+🐟", "Nasi Goreng": "bowl+🍚+🥚", "Reis mit Poulet und Curry": "bowl+🍛+🍗", "Gehacktes mit Hörnli": "pasta+🍽️+🥩", "Cordon bleu": "steak+🍖+🧀", "Wienerschnitzel": "steak+🍖+🍋", "Zürcher Geschnetzeltes": "steak+🍲+🍄", "Braten mit Kartoffeln": "steak+🥩+🥔", "Pouletflügeli": "steak+🍗+🔥", "Fischknusperli": "fish+🐟+🍟", "Lachs mit Reis": "fish+🍣+🍚", "Crevetten mit Knoblauch": "fish+🦐+🧄", "Fischstäbchen mit Kartoffelstock": "fish+🐟+🥔", "Bratwurst mit Zwiebelsauce": "steak+🌭+🧅", "Hackbraten": "steak+🍞+🥩", "Hamburger Steak": "burger+🥩+🍳", "Poulet im Ofen": "steak+🍗+♨️", "Schweinssteak mit Gemüse": "steak+🥩+🥕", "Chili con Carne": "bowl+🌶️+🫘", "Minestrone": "soup+🍲+🥕", "Kartoffelsuppe": "soup+🍲+🥔", "Hühnersuppe": "soup+🍲+🍗", "Gerstensuppe": "soup+🍲+🌾", "Linsensuppe": "soup+🍲+🫘", "Broccolisuppe": "soup+🍲+🥦", "Nudelsalat": "salad+🥗+🍝", "Kartoffelsalat": "salad+🥗+🥔", "Tomaten-Mozzarella": "salad+🍅+🧀", "Gemischter Salat": "salad+🥗", "Thunfischsalat": "salad+🥗+🐟", "Couscous-Salat": "salad+🥗+🌾", "Gemüsepfanne mit Reis": "bowl+🥘+🍚", "Spinat mit Spiegelei": "eggs+🥬+🍳", "Gemüselasagne": "pasta+🍆+🧀", "Ratatouille": "bowl+🍆+🍅", "Kichererbsen-Curry": "bowl+🍛+🫘", "Falafel mit Hummus": "bowl+🧆", "Gemüsegratin": "cheese+🥘+🧀", "Käsespätzli": "pasta+🧀+🧅", "Raclette": "cheese+🔥+🧀", "Käsefondue": "cheese+🫕", "Pilzrisotto": "bowl+🍚+🍄", "Gemüsesuppe mit Brot": "soup+🍲+🍞", "Tortilla de Patatas": "eggs+🍳+🥔", "Rösti mit Spiegelei": "eggs+🥔+🥚", "Capuns": "cheese+🥬+🥟", "Pizokel": "pasta+🌾+🥟", "Rheintaler Ribelmais": "bowl+🌽", "Härdöpfelstock mit Wurst": "steak+🥔+🌭", "Tagliatelle mit Schinkenrahm": "pasta+🍝+🥛", "Ghackets mit Hörnli": "pasta+🥘+🥩", "Fotzelschnitten": "eggs+🍞+🥚", "Flammkuchen": "pizza+🍕+🧅", "Ofenkartoffeln mit Quark": "cheese+🥔+🥣", "Berner Platte light": "steak+🍽️+🌭", "Burrito": "burger+🌯", "Tacos": "burger+🌮", "Quesadilla": "cheese+🫓+🧀", "Guacamole mit Nachos": "bowl+🥑+🌮", "Pad Thai": "pasta+🍜+🥜", "Sushi Bowl": "fish+🍱", "Gebratene Nudeln": "pasta+🍜+🥕", "Chicken Teriyaki": "steak+🍗+🍯", "Thai-Curry": "bowl+🍛+🥥", "Ramen": "soup+🍜", "Pizza Prosciutto": "pizza+🍕+🍖", "Pizza Funghi": "pizza+🍕+🍄", "Pizza Tonno": "pizza+🍕+🐟", "Hummus-Wrap": "burger+🌯+🫘", "Shakshuka": "eggs+🍳+🍅", "Köttbullar": "steak+🧆+🍝", "Paella": "bowl+🥘+🦐", "Gyros mit Tzatziki": "steak+🥙", "Kartoffelgratin": "cheese+🥔+🧀", "Pasta-Auflauf": "pasta+🍝+♨️", "Gemüse aus dem Ofen": "bowl+🥕+♨️", "Hackfleisch-Auflauf": "pasta+🥩+♨️", "Pouletbrust gefüllt": "steak+🍗+🧀", "Lachs im Ofen": "fish+🍣+♨️", "Blumenkohl-Gratin": "cheese+🥦+🧀", "Quiche Lorraine": "pizza+🥧+🥓", "Käseplatte": "cheese+🧀+🍇", "Bruschetta": "cheese+🍞+🍅", "Gemüsesticks mit Dip": "salad+🥕+🥣", "Popcorn": "bowl+🍿", "Toast Hawaii": "cheese+🍍", "Wraps mit Poulet": "burger+🌯+🍗", "Hot Dog": "burger+🌭", "Nachos überbacken": "cheese+🌮+🧀", "Schokoladenkuchen": "cheese+🍫+🍰", "Apfelkuchen": "cheese+🍎+🥧", "Brownies": "cheese+🍫+🍪", "Guetzliteig": "cheese+🍪+🥄", "Vanillecreme": "bowl+🍮", "Fruchtsalat": "bowl+🍓+🍊", "Panna Cotta": "bowl+🍮+🍓", "Crêpes": "eggs+🥞+🍫", "Milchreis": "bowl+🍚+🥛", "Erdbeertörtchen": "cheese+🍓+🥧", "Pommes mit Fischstäbchen": "fish+🍟+🐟", "Spaghetti mit Ketchup": "pasta+🍝+🥫", "Mini-Pizzas": "pizza+🍕+⭐", "Pfannkuchen mit Apfelmus": "eggs+🥞+🍎", "Nuggets mit Gemüse": "steak+🍗+🥦", "Kartoffelstock mit Gehacktem": "steak+🥔+🥩"};
if(S.v<10){(S.recipes||[]).forEach(function(r){if(RICON[r.n]&&r.k===RICON[r.n]&&ROLD[r.n])r.k=ROLD[r.n]});S.v=10;save()}
if(S.v<11){(S.recipes||[]).forEach(function(r){if(RNEW[r.n]&&r.k===ROLD[r.n])r.k=RNEW[r.n]});S.v=11;save()}
if(S.v<12){S.rooms.forEach(function(r){r.p.forEach(function(p){var c=CATBY[String(p.n).trim().toLowerCase()];if(c&&c[1]!==p.k&&(String(p.k).indexOf('+')>0||String(p.k).indexOf('e:')===0&&c[1].indexOf('v:')===0||c[1].indexOf('v:')===0&&ICONS[p.k]))p.k=c[1]})});S.v=12;save()}
function grpLab(t){var i=t.indexOf(' ');return '<i>'+t.slice(0,i)+'</i><span>'+t.slice(i+1)+'</span>'}
var catQ='';
var CATG=[['🥬 Frisch',['Gemüse','Brot & Backwaren','Milch & Eier','Fleisch & Fisch']],['🥫 Vorrat',['Pasta, Reis & Vorrat','Konserven & Saucen','Frühstück & Süsses','Gewürze & Backen']],['🥤 Getränke',['Getränke','Tiefkühl']],['🧴 Haushalt',['Putzen & Waschen','Bad & Pflege','Haushalt & Co.']]];
function catGrp(i){var n=CAT[i]&&CAT[i][0];for(var g=0;g<CATG.length;g++)if(CATG[g][1].indexOf(n)>=0)return g;return 0}
