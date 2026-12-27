# Sarajevo street markers

Each dot represents a street. The area relates to the selected point only. A long road may cross several local communities (mjesne zajednice). A nearby label on the base map can belong to an intersecting street.

Checked the original 25 Firestore points and [the revised catalog](../frontend/src/data/streets.js) against OpenStreetMap. For each marker we matched the road name, measured the shortest distance to its linked road geometry (under 0.1 m at the stored precision) and tested containment in the municipal boundary. That distance describes agreement with the map geometry only. Both Ilidža points moved away from junctions on their original roads.

For 16 markers we used mapped local community boundaries. The other nine use municipal street lists. “Near” means that a road crosses areas and the point could only be associated with a nearby area. Check the house number for a specific address, especially near boundaries such as Ložionička and Kolodvorska.

## The first 25 streets

| Street and OSM segment | Municipality | Area at marker | Area evidence |
| --- | --- | --- | --- |
| [Ferhadija](https://www.openstreetmap.org/way/23487204) | Stari Grad | Baščaršija | [Area boundary](https://www.openstreetmap.org/relation/2575284) |
| [Telali](https://www.openstreetmap.org/way/9936830) | Stari Grad | Kovači | [Area boundary](https://www.openstreetmap.org/relation/2575287) |
| [Bravadžiluk](https://www.openstreetmap.org/way/1122971100) | Stari Grad | Baščaršija | [Area boundary](https://www.openstreetmap.org/relation/2575284) |
| [Kazandžiluk](https://www.openstreetmap.org/way/23784547) | Stari Grad | Baščaršija | [Area boundary](https://www.openstreetmap.org/relation/2575284) |
| [Veliki Alifakovac](https://www.openstreetmap.org/way/10063482) | Stari Grad | Babića bašča | [Area boundary](https://www.openstreetmap.org/relation/2575283) |
| [Maršala Tita](https://www.openstreetmap.org/way/624101840) | Centar | Trg oslobođenja-Centar | [Area boundary](https://www.openstreetmap.org/relation/17607535) |
| [Alipašina](https://www.openstreetmap.org/way/683000879) | Centar | Džidžikovac-Koševo I | [Area boundary](https://www.openstreetmap.org/relation/17607494) |
| [Vrazova](https://www.openstreetmap.org/way/10051752) | Centar | Marijin Dvor | [Area boundary](https://www.openstreetmap.org/relation/17607495) |
| [Danijela Ozme](https://www.openstreetmap.org/way/10496172) | Centar | Džidžikovac-Koševo I | [Area boundary](https://www.openstreetmap.org/relation/17607494) |
| [Koševo](https://www.openstreetmap.org/way/23678734) | Centar | Trg oslobođenja-Centar | [Area boundary](https://www.openstreetmap.org/relation/17607535) |
| [Zmaja od Bosne](https://www.openstreetmap.org/way/679611682) | Novo Sarajevo | Malta | [Area boundary](https://www.openstreetmap.org/relation/6969252) |
| [Ložionička](https://www.openstreetmap.org/way/9823393) | Novo Sarajevo | Pofalići II | [Area boundary](https://www.openstreetmap.org/relation/6969264) |
| [Vilsonovo šetalište](https://www.openstreetmap.org/way/10501705) | Novo Sarajevo | Željeznička | [Area boundary](https://www.openstreetmap.org/relation/6969251) |
| [Kolodvorska](https://www.openstreetmap.org/way/680133893) | Novo Sarajevo | Željeznička | [Area boundary](https://www.openstreetmap.org/relation/6969251) |
| [Envera Šehovića](https://www.openstreetmap.org/way/10152269) | Novo Sarajevo | Malta | [Area boundary](https://www.openstreetmap.org/relation/6969252) |
| [Džemala Bijedića](https://www.openstreetmap.org/way/1010810584) | Novi Grad | Near Alipašin Most III | Novi Grad, near no. 156 |
| [Srđana Aleksića](https://www.openstreetmap.org/way/77730262) | Novi Grad | Alipašin Most III | Novi Grad street list |
| [Bulevar Meše Selimovića](https://www.openstreetmap.org/way/146371902) | Novi Grad | Near Alipašino Polje AI | Novi Grad, near no. 95 |
| [Safeta Zajke](https://www.openstreetmap.org/way/836819803) | Novi Grad | Near Alipašin Most II | Novi Grad, near no. 56 |
| [Majdanska](https://www.openstreetmap.org/way/45893822) | Novi Grad | Švrakino Selo II | Novi Grad street list |
| [Mala aleja](https://www.openstreetmap.org/way/1311957822) | Ilidža | Ilidža Centar | Ilidža Centar street list |
| [Rustem-pašina](https://www.openstreetmap.org/way/170605435) | Ilidža | Ilidža Centar | Ilidža Centar street list |
| [Hrasnička cesta](https://www.openstreetmap.org/way/10642339) | Ilidža | Near Lužani | Ilidža road list, shared street |
| [Butmirska cesta](https://www.openstreetmap.org/way/170628708) | Ilidža | Butmir | [Area boundary](https://www.openstreetmap.org/relation/11561797) |
| [Željeznička](https://www.openstreetmap.org/way/10126981) | Ilidža | Ilidža Centar | Ilidža Centar street list |

Sources include [OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright), [Novi Grad address ranges](https://www.novigradsarajevo.ba/wp-content/uploads/2025/12/04.11.2025.-Lista-naziva-i-ulica-po-mjesnih-zajednicama.pdf), [Ilidža Centar streets](https://www.opcinailidza.ba/uploads/files/shares/svtmz_izbori/ILID%C5%BDA%20CENTAR%20Obavijest%20lista%20kandidata%202017.pdf) and [Ilidža roads by local community, p. 23](https://www.opcinailidza.ba/uploads/files/shares/SJEDNICE%20VIJE%C4%86A%202023%20GODINA/23%20REDOVNA/28.%20Informacija%20o%20zimskom%20odrzavanju%20saobracajnica%202023.pdf#page=23).

Keep street IDs stable for existing ratings and reports. Update the catalog when moving a marker. The app uses it for all locations while continuing to read community data from Firestore. No database migration is needed for the UI.

## The other 125 streets

Added on 27 December 2026 to cover the whole city, not only a few neighborhoods. A script read all named streets from OpenStreetMap in the five municipalities, between 43.80–43.90 N and 18.285–18.47 E. Again and again it picked the street point with the most street length within 300 m that no other marker covered yet, at least 320 m from every other marker. About 90% of the street length in this area is now within 500 m of a marker. Most of the rest is village and forest roads.

The municipality comes from the mapped borders. The area is the mapped local community when there is one. Where OpenStreetMap has no community border, it is the nearest named place and the app shows “Near”. These areas were not checked against municipal street lists. The villages west of Ilidža, East Sarajevo and Vogošća are not included.

| Street and OSM segment | Municipality | Area at marker |
| --- | --- | --- |
| [Bakije sokak](https://www.openstreetmap.org/way/23547195) | Stari Grad | Sumbuluša |
| [Bostarići](https://www.openstreetmap.org/way/661284560) | Stari Grad | Širokača |
| [Brusulje](https://www.openstreetmap.org/way/168759696) | Stari Grad | Mošćanica |
| [Hošin brijeg](https://www.openstreetmap.org/way/374390729) | Stari Grad | Hrid-Jarčedoli |
| [Jarčedoli](https://www.openstreetmap.org/way/33788838) | Stari Grad | Hrid-Jarčedoli |
| [Kamenica](https://www.openstreetmap.org/way/33787377) | Stari Grad | Mahmutovac |
| [Logavina](https://www.openstreetmap.org/way/10057800) | Stari Grad | Logavina |
| [Mihrivode](https://www.openstreetmap.org/way/27542377) | Stari Grad | Medrese |
| [Mošćanica](https://www.openstreetmap.org/way/664804369) | Stari Grad | Mošćanica |
| [Pogledine](https://www.openstreetmap.org/way/419661106) | Stari Grad | Hrid-Jarčedoli |
| [Put Mladih Muslimana](https://www.openstreetmap.org/way/10493524) | Stari Grad | Toka Džeka |
| [Safvet-bega Bašagića](https://www.openstreetmap.org/way/663481362) | Stari Grad | Medrese |
| [Sedrenik](https://www.openstreetmap.org/way/10082549) | Stari Grad | Sedrenik |
| [Vratnik mejdan](https://www.openstreetmap.org/way/10638296) | Stari Grad | Vratnik |
| [Za Beglukom](https://www.openstreetmap.org/way/664795075) | Stari Grad | Bistrik |
| [Zmajevac](https://www.openstreetmap.org/way/10645412) | Stari Grad | Mošćanica |
| [Antuna Hangija](https://www.openstreetmap.org/way/10059731) | Centar | Near Ciglane |
| [Asima Ferhatovića](https://www.openstreetmap.org/way/375859730) | Centar | Koševo II |
| [Boraca zlatišta](https://www.openstreetmap.org/way/664783252) | Centar | Near Cicin Han |
| [Cicin Han](https://www.openstreetmap.org/way/10637839) | Centar | Near Širokača |
| [Dejzina Bikića](https://www.openstreetmap.org/way/28896375) | Centar | Near Šip |
| [Donji Kromolj](https://www.openstreetmap.org/way/682700391) | Centar | Near Jezero |
| [Fadila Jahića Španca](https://www.openstreetmap.org/way/497125706) | Centar | Near Jezero |
| [Halida Kajtaza](https://www.openstreetmap.org/way/371342040) | Centar | Near Gorica |
| [Hasana Bibera](https://www.openstreetmap.org/way/664813991) | Centar | Near Bare |
| [Himze Polovine](https://www.openstreetmap.org/way/23548934) | Centar | Near Podhrastovi |
| [Idriza Ahmetovića](https://www.openstreetmap.org/way/27541840) | Centar | Near Podhrastovi |
| [Kranjčevićeva](https://www.openstreetmap.org/way/10059078) | Centar | Marijin Dvor |
| [Kromolj](https://www.openstreetmap.org/way/32229333) | Centar | Near Radava |
| [Muhameda Hadžijahića](https://www.openstreetmap.org/way/10059399) | Centar | Near Koševsko brdo |
| [Nahorevska](https://www.openstreetmap.org/way/45272528) | Centar | Near Radava |
| [Panjina kula](https://www.openstreetmap.org/way/504010531) | Centar | Near Jezero |
| [Sarač Ismailova](https://www.openstreetmap.org/way/52074565) | Centar | Near Bjelave |
| [Skenderija](https://www.openstreetmap.org/way/683148665) | Centar | Near Drvenija |
| [Soukbunar](https://www.openstreetmap.org/way/29098184) | Centar | Near Soukbunar |
| [Stara Breka](https://www.openstreetmap.org/way/10056957) | Centar | Near Jezero |
| [Terezija](https://www.openstreetmap.org/way/549504428) | Centar | Near Marijin Dvor |
| [Višnjik](https://www.openstreetmap.org/way/1552339491) | Centar | Park-Višnjik |
| [Zije Dizdarevića](https://www.openstreetmap.org/way/39167180) | Centar | Near Šip |
| [Bulevar Ivice Osima](https://www.openstreetmap.org/way/680160138) | Novo Sarajevo | Grbavica II |
| [Derviša Numića](https://www.openstreetmap.org/way/10560577) | Novo Sarajevo | Vraca |
| [Drinska](https://www.openstreetmap.org/way/10639875) | Novo Sarajevo | Pofalići I |
| [Hamdije Čemerlića](https://www.openstreetmap.org/way/10501695) | Novo Sarajevo | Željeznička |
| [Humska](https://www.openstreetmap.org/way/118619067) | Novo Sarajevo | Pofalići II |
| [Muhameda ef. Pandže](https://www.openstreetmap.org/way/14985746) | Novo Sarajevo | Velešići |
| [Nedima Filipovića](https://www.openstreetmap.org/way/10152247) | Novo Sarajevo | Čengić Vila I |
| [Olovska](https://www.openstreetmap.org/way/122115494) | Novo Sarajevo | Vraca |
| [Paromlinska](https://www.openstreetmap.org/way/660569878) | Novo Sarajevo | Čengić Vila I |
| [Posavska](https://www.openstreetmap.org/way/87897044) | Novo Sarajevo | Hrasno Brdo |
| [Reisa Fehima Spahe](https://www.openstreetmap.org/way/479759419) | Novo Sarajevo | Velešići |
| [Roberta C. Frasurea](https://www.openstreetmap.org/way/23481224) | Novo Sarajevo | Željeznička |
| [Ruđera Boškovića](https://www.openstreetmap.org/way/117931785) | Novo Sarajevo | Pofalići I |
| [Trebevićka](https://www.openstreetmap.org/way/661289385) | Novo Sarajevo | Gornji Kovačići |
| [Triglavska](https://www.openstreetmap.org/way/122115472) | Novo Sarajevo | Hrasno Brdo |
| [Zahira Panjete](https://www.openstreetmap.org/way/836819799) | Novo Sarajevo | Pofalići II |
| [Ćamila Sijarića](https://www.openstreetmap.org/way/118629108) | Novo Sarajevo | Gornji Velešići |
| [Adema Buće](https://www.openstreetmap.org/way/680373417) | Novi Grad | Near Buća Potok |
| [Aleja Bosne Srebrene](https://www.openstreetmap.org/way/1393595485) | Novi Grad | Near Nedžarići |
| [Ali bega Firdusa](https://www.openstreetmap.org/way/10151558) | Novi Grad | Near Švrakino selo |
| [Amira Krupalije](https://www.openstreetmap.org/way/14983142) | Novi Grad | Near Buća Potok |
| [Andreja Andrejevića](https://www.openstreetmap.org/way/160840401) | Novi Grad | Near Aerodromsko naselje |
| [Ante Babića](https://www.openstreetmap.org/way/679899273) | Novi Grad | Near Vojničko polje |
| [Avde Palića](https://www.openstreetmap.org/way/664578872) | Novi Grad | Near Zabrđe |
| [Brezanska](https://www.openstreetmap.org/way/11819538) | Novi Grad | Near Briješće |
| [Briješko brdo](https://www.openstreetmap.org/way/664399638) | Novi Grad | Near Vitkovac |
| [Bulevar Mimara Sinana](https://www.openstreetmap.org/way/27452659) | Novi Grad | Near Dobrinja II |
| [Dobroševićka](https://www.openstreetmap.org/way/662224902) | Novi Grad | Dobroševići |
| [Enesa Herića](https://www.openstreetmap.org/way/27497098) | Novi Grad | Near Vitkovac |
| [Gazi Mehmed-paše Fidahića](https://www.openstreetmap.org/way/679748852) | Novi Grad | Near Briješće |
| [Gradačačka](https://www.openstreetmap.org/way/683361816) | Novi Grad | Near Čengić Vila II |
| [Hajrudina Šabanije](https://www.openstreetmap.org/way/229927086) | Novi Grad | Near Aerodromsko naselje |
| [IX Transverzala](https://www.openstreetmap.org/way/10060691) | Novi Grad | Near Alipašin most |
| [Ibrahima Perviza](https://www.openstreetmap.org/way/662217069) | Novi Grad | Near Lemezi |
| [Jusufa Juke Gojaka](https://www.openstreetmap.org/way/11819364) | Novi Grad | Near Vitkovac |
| [Mahmuta Bušatlije](https://www.openstreetmap.org/way/27503636) | Novi Grad | Near Boljakov Potok |
| [Mirze Bakarana](https://www.openstreetmap.org/way/346315247) | Novi Grad | Near Briješće |
| [Novopazarska](https://www.openstreetmap.org/way/661529859) | Novi Grad | Near Turkušići |
| [Numan paše Čuprilića](https://www.openstreetmap.org/way/173303854) | Novi Grad | Near Briješće |
| [Porodice Šehić](https://www.openstreetmap.org/way/10416916) | Novi Grad | Near Zabrđe |
| [Prnjavorska](https://www.openstreetmap.org/way/23678661) | Novi Grad | Near Lukavica |
| [Ragiba Džinde](https://www.openstreetmap.org/way/11818906) | Novi Grad | Near Boljakov Potok |
| [Ramiza Salčina](https://www.openstreetmap.org/way/661543310) | Novi Grad | Near Nedžarići |
| [Reljevska](https://www.openstreetmap.org/way/10423341) | Novi Grad | Near Reljevo |
| [Rogatička](https://www.openstreetmap.org/way/200774871) | Novi Grad | Near Naselje heroja Sokolje |
| [Sade Hadžića](https://www.openstreetmap.org/way/10417023) | Novi Grad | Near Zabrđe |
| [Safeta Hadžića](https://www.openstreetmap.org/way/122086835) | Novi Grad | Near Aneks |
| [Semira Frašte](https://www.openstreetmap.org/way/23678683) | Novi Grad | Near Alipašino polje |
| [Senada Poturka Senčija](https://www.openstreetmap.org/way/425383120) | Novi Grad | Near Dobrinja V |
| [Smaila Šikala](https://www.openstreetmap.org/way/27503446) | Novi Grad | Near Boljakov Potok |
| [Sulejmana Pačariza Hodže](https://www.openstreetmap.org/way/27449911) | Novi Grad | Near Mojmilo brdo |
| [Sulje Jahića](https://www.openstreetmap.org/way/27496542) | Novi Grad | Near Buća Potok |
| [Trg Djece Dobrinje](https://www.openstreetmap.org/way/732744510) | Novi Grad | Near Dobrinja III |
| [Tuzlanska](https://www.openstreetmap.org/way/77726575) | Novi Grad | Near Naselje Nova otoka |
| [Vahide Maglajlić](https://www.openstreetmap.org/way/27453851) | Novi Grad | Near Dobrinja I |
| [Aerodromska](https://www.openstreetmap.org/way/27540383) | Ilidža | Butmir |
| [Bare kod stupa](https://www.openstreetmap.org/way/661556171) | Ilidža | Near Azići |
| [Bjelašnička](https://www.openstreetmap.org/way/27516232) | Ilidža | Near Sokolović-kolonija |
| [Bojnička](https://www.openstreetmap.org/way/27450509) | Ilidža | Near Doglodi |
| [Bosanskih gazija](https://www.openstreetmap.org/way/10127224) | Ilidža | Near Pejton |
| [Butmirskog bataljona](https://www.openstreetmap.org/way/190294300) | Ilidža | Butmir |
| [Cap Anamur](https://www.openstreetmap.org/way/27451672) | Ilidža | Near Otes |
| [Hamze Čelenke](https://www.openstreetmap.org/way/27515459) | Ilidža | Near Lužani |
| [Hipodrom](https://www.openstreetmap.org/way/27539160) | Ilidža | Butmir |
| [Huseina Đoze](https://www.openstreetmap.org/way/182737170) | Ilidža | Near Sokolović-kolonija |
| [Igmanskih bataljona](https://www.openstreetmap.org/way/10641646) | Ilidža | Near Sokolović-kolonija |
| [Ilirska](https://www.openstreetmap.org/way/27538731) | Ilidža | Butmir |
| [Kasindolska cesta](https://www.openstreetmap.org/way/10128369) | Ilidža | Near Aerodromsko naselje |
| [Kurta Schorka](https://www.openstreetmap.org/way/680413010) | Ilidža | Near Stupsko Brdo |
| [Luke](https://www.openstreetmap.org/way/27450771) | Ilidža | Near Briješće polje |
| [Mehe Porobića](https://www.openstreetmap.org/way/661556173) | Ilidža | Near Azići |
| [Nikole Kolumbića Šake](https://www.openstreetmap.org/way/683383074) | Ilidža | Near Naselje Bulevar |
| [Oteška](https://www.openstreetmap.org/way/10127462) | Ilidža | Near Azići |
| [Sabita Užičanina](https://www.openstreetmap.org/way/44749856) | Ilidža | Near Hrasnica |
| [Samira Mišića](https://www.openstreetmap.org/way/133146953) | Ilidža | Near Stupsko Brdo |
| [Sarajevska cesta](https://www.openstreetmap.org/way/27451974) | Ilidža | Near Pejton |
| [Sastavci](https://www.openstreetmap.org/way/664654235) | Ilidža | Near Otes |
| [Skladi](https://www.openstreetmap.org/way/27450944) | Ilidža | Near Doglodi |
| [Sokolovićkog bataljona](https://www.openstreetmap.org/way/556853664) | Ilidža | Near Sokolović-kolonija |
| [Stari Kovači](https://www.openstreetmap.org/way/44749906) | Ilidža | Near Hrasnica |
| [Stupska](https://www.openstreetmap.org/way/27451815) | Ilidža | Near Naselje Bulevar |
| [Terovića](https://www.openstreetmap.org/way/661581280) | Ilidža | Near Otes |
| [Vitomira Lukića](https://www.openstreetmap.org/way/664660136) | Ilidža | Near Stup |
| [Vreoca](https://www.openstreetmap.org/way/405466423) | Ilidža | Near Vreoca |
| [Začardak](https://www.openstreetmap.org/way/660616940) | Ilidža | Near Doglodi |
| [Zeleni put](https://www.openstreetmap.org/way/44749918) | Ilidža | Near Sokolović-kolonija |
