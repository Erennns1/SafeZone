# Sarajevo street markers

Each dot represents a street. The area relates to the selected point only. A long road may cross several local communities (mjesne zajednice). A nearby label on the base map can belong to an intersecting street.

Checked the original 25 Firestore points and [the revised catalog](../frontend/src/data/streets.js) against OpenStreetMap. For each marker we matched the road name, measured the shortest distance to its linked road geometry (under 0.1 m at the stored precision) and tested containment in the municipal boundary. That distance describes agreement with the map geometry only. Both Ilidža points moved away from junctions on their original roads.

For 16 markers we used mapped local community boundaries. The other nine use municipal street lists. “Near” means that a road crosses areas and the point could only be associated with a nearby area. Check the house number for a specific address, especially near boundaries such as Ložionička and Kolodvorska.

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

Keep street IDs stable for existing ratings and reports. Update the catalog when moving a marker. The app uses it for these 25 locations while continuing to read community data from Firestore. No database migration is needed for the UI.
