# Laborator 8 – JS calculator

**Nume și prenume: Tofănel Alexandru Bogdan**
**Grupa: 10LF152**
**Subiectul site-ului:Magazin de hrană vie pentru vulturi**

## Sursa imaginilor proprii (dacă ai schimbat imaginile din `images/`)
Scrie de unde sunt imaginile și licența lor.

background din header generat cu AI (nu era cerut nicăieri). 
gaini.jpg (generată cu AI. Nu cred că imaginile generate cu AI pot avea licență)
vizeure.jpg (https://www.facebook.com/61551742253839/posts/-bursuc-%F0%9D%91%80%F0%9D%91%92%F0%9D%91%99%F0%9D%91%92%F0%9D%91%A0-%F0%9D%91%9A%F0%9D%91%92%F0%9D%91%99%F0%9D%91%92%F0%9D%91%A0foto-marius-petric-wildromania-bursuc-europeanbadger/122243056460058075/) (© All rights reserved Marius Petric)
iepuri.jpg (https://images.pexels.com/photos/21198651/pexels-photo-21198651.jpeg) (https://www.pexels.com/ro-RO/license/)
maromota.jpg https://pxhere.com/en/photo/1524271 (CC0 - Public Domain)
soarec.jpg https://pxhere.com/en/photo/972690 (CC0 - Public Domain)

https://en.wikipedia.org/wiki/File:Bald.eagle.closeup.arp-sh.750pix.jpg (domeniu public)
https://commons.wikimedia.org/wiki/File:Golden_Eagle_flying.jpg (https://creativecommons.org/licenses/by/2.0/deed.en)
https://commons.wikimedia.org/wiki/File:African_fish_eagle_(Haliaeetus_vocifer).jpg (https://creativecommons.org/licenses/by-sa/4.0/deed.en)
https://commons.wikimedia.org/wiki/File:Portrait-of-a-Harpy-Eagle.jpg (https://creativecommons.org/licenses/by-sa/3.0/deed.en)
https://commons.wikimedia.org/wiki/File:Philippine_Eagle_an_Endangered_Species.jpg (https://creativecommons.org/licenses/by-sa/2.0/deed.en)
https://commons.wikimedia.org/wiki/File:White-tailed_eagle,_Japan%3B_January_2021_(04).jpg (https://creativecommons.org/licenses/by/2.0/deed.en)
https://commons.wikimedia.org/wiki/File:Imperial_Eagle_(Aquila_heliaca)_(34637213475).jpg (https://creativecommons.org/licenses/by-sa/2.0/deed.en)

Imaginea din gif e public domain (sursa: duckduckgo cu filtru de public domain). Video-ul din background este public domain (youtube cu filtru de public domain).


## Observații (opțional)
Ce a fost greu? Ce nu ai reușit să faci?

La TODO4 am pus un câmp Nume Vultur doar pentru că nu știam cum aș putea să introduc un câmp cu user inputed string în calculator pt site-ul ăsta. NU am tva. Am în schimb cupoane de reducere care aplică o reducere dacă codul e corect. 

Și cum să fac meniuri dropdown cu 

  <select class="form-select" id="tip-vultur">
            <option value="baldeagle" data-consum="1" data-satisfactie="1">Vultur american</option>
            <option value="vulturaur" data-consum="1.15" data-satisfactie="1">Vultur auriu</option>
            <option value="vulturharpy" data-consum="1.3" data-satisfactie="1.05">Vultur harpy</option>
            <option value="vulturpeste" data-consum="0.9" data-satisfactie="0.95">Vultur pescar african</option>
            <option value="japonez" data-consum="1.05" data-satisfactie="1">Vultur japonez</option>
            <option value="filip" data-consum="1.25" data-satisfactie="1.05">Vultur filipinez</option>
            <option value="imperial" data-consum="1.2" data-satisfactie="1.05">Acvilă imperială</option>
</select>


Am întrebat AI-ul la final dacă logica e corectă și mi-a dat că nu am condiție pentru cazul în care numarul vulturilor e mai mic ca 1. ups. Dar am modificat.

