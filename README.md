# Reacti andmevoo veaparandus

Väike Reacti + Vite'i kursuste kataloog. Rakendus sisaldab tahtlikult mitut andmete edastamise ja oleku haldamise viga.

## Käivitamine

Vajalik on Node.js.

```bash
npm install
npm run dev
```

Ava terminalis kuvatud kohalik aadress.

## Ülesanne

Uuri kõigepealt rakenduse failistruktuuri ja komponentide omavahelisi seoseid. Seejärel leia ja paranda vead.

### 1. Kursusekaart

- Kursusekaart peab kuvama kursuse nimetuse, kategooria, kestuse ja taseme.
- Leia, miks osa kursuse andmeid ei ilmu õigesti.

### 2. Filtreerimine

- Otsinguväli peab filtreerima kursusi nime järgi.
- Kategooria valimine peab filtreerima kursusi kategooria järgi.
- Otsing ja kategooriafilter peavad töötama samaaegselt.

### 3. Lemmikud

- Päises kuvatav lemmikute arv peab vastama kursusekaartidel valitud lemmikutele.
- Kursusekaardil lemmikuks märkimine ja eemaldamine peab muutma sama ühist lemmikute nimekirja.

### 4. Rakenduse struktuur

- Uuri üle rakenduse failide ning komponentide struktuur.
- Rakenda kõik parandused/muudatused, mida teeksid.

### 5. Kontroll ja selgitus

Testi vähemalt järgmisi olukordi:
1. Otsi kursust nime osa järgi.
2. Vali kategooria ja kasuta samal ajal otsingut.
3. Lisa kaks kursust lemmikuks.
4. Eemalda üks kursus lemmikutest.
5. Ava ainult lemmikkursuste vaade.
6. Kontrolli, kas päises kuvatav lemmikute arv muutub õigesti.

Esita parandatud projekt, kus README.md failis asub põhjalik selgitus iga leitud vea kohta:
- millises failis viga asus;
- milles probleem seisnes;
- miks see põhjustas vale tulemuse;
- kuidas vea parandasid.

Ole valmis näitama koodis props'ide liikumist, oleku loomist ja muutmist ning Context'i Provider'i ja kasutamist.

Rakendus on meelega vigane. Kõik vead ei pruugi olla ühes failis ning mõned vead mõjutavad teineteist. Kontrolli rakendust pärast iga parandust uuesti.

## Vead

### 1. Kursusekaart

- Fail: `src/components/CourseList.jsx`
- Probleem: `CourseList` edastas propidena nimel `courseName` ning kestusel `duration`, kuid `CourseCard` ootas prope `name` ja `length`.
- Parandus: Muutsin `CourseList` propide nimed `CourseCard`i laadseks: `name={course.title}` ja `length={course.duration}`.

### 2. Filtreerimine

- Fail: `src/App.jsx`
- Probleem: Otsinguvälja `onChange` sündmus muutis `setCategory` abil kategooria olekut, mitte otsingu `search` olekut.
- Parandus: Otsinguvälja sündmus kutsub nüüd välja `setSearch(event.target.value)`. Nime- ja kategooriafiltri tingimused kombineeritakse juba `visibleCourses` arvutuses operaatoriga `&&`, nii et mõlemad filtrid rakenduvad korraga.

### 3. Lemmikud

- Fail: `src/App.jsx`
- Probleem: `FavoritesProvider` ümbritses ainult `Header` komponenti. Kursusekaardid asusid Provider'i väljaspool ja said seega Context'i vaikimisi väärtuse, mitte tegelikku lemmikute olekut.
- Parandus: `FavoritesProvider` ümbritseb nüüd kogu rakenduse `.app` puu. `Header` loeb sama Provider'i `favorites` väärtust ja `CourseCard` kasutab sama `toggleFavorite` funktsiooni, mistõttu kaardi muutmine muudab ühist nimekirja ning päise arv muutub õigesti.

### 4. Rakenduse struktuur

- Fail: `src/App.jsx`
- Probleem: `App` komponent võttis korraga vastu nii Provider'i korralduse kui kogu rakenduse oleku ja JSX-i. See segas Provider'i ülesannet rakenduse oleku ja kasutajaliidese komponentidega.
- Parandus: `App` on nüüd väike juurkomponent, mis ümbritseb `AppContent` komponenti `FavoritesProvider`iga. `AppContent` hoiab rakenduse olekut ja renderdab kasutajaliidese. Provider'i ulatus on selgelt kogu rakenduse sisu kohal ning komponentide vastutusalad on eraldatud.

### 5. Kontroll ja selgitus

- Fail: `src/App.jsx`
- Probleem: Ainult lemmikute vaade filtreeris kursused tingimusega `course => false`, mistõttu eemaldati alati kõik kursused.
- Parandus: `AppContent` loeb `FavoritesContext` kaudu `favorites` nimekirja ning näitab ainult neid `visibleCourses` kursusi, mille ID on selles nimekirjas. Otsingu- ja kategooriafiltrid jäävad samal ajal kehtima.
- Kontrollitud olukorrad:
  1. Otsing `"React"` näitas ainult kursust `Reacti alused`.
  2. Kategooria `Programmeerimine` koos otsinguga `"Java"` näitas ainult kursust `JavaScripti praktiline kursus`.
  3. Kahe kursuse lisamine lemmikutesse muutis päises lemmikute arvu `0 -> 2`.
  4. Ühe kursuse eemaldamine muutis arvu `2 -> 1`.
  5. Ainult lemmikute vaade näitab pärast parandust ainult jäädud lemmikkursust.
  6. Päise lemmikute arv muutus kõigis stsenaariumides õigesti.
