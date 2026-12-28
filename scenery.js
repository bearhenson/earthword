/* The scenery behind all three games: today's drawn scene and photo, chosen from the date and the daily word so the background is the same in every game. Loaded after shell.js and words.js. */
/* The words, facts, hints and Wikipedia links (WIKI: only words whose article isn't simply the word) live in words.js, scrambled so a peek at the source doesn't give the answers away. tools/words.py opens and saves it; this unscrambles it with the same seed and steps. */
const {W,WIKI,FIX={}}=(()=>{const b=atob(EARTHWORD),u=new Uint8Array(b.length);let s=20261217;for(let i=0;i<b.length;i++){s=(Math.imul(s,1103515245)+12345)>>>0;u[i]=b.charCodeAt(i)^(s>>>24)}return JSON.parse(new TextDecoder().decode(u))})();

/* ---------- daily photos ---------- */
/* Free nature photos from Unsplash (Unsplash License), loaded from Unsplash and credited the way Unsplash asks. Each entry: [image ID, photographer name, Unsplash username, the photo's own page on Unsplash (which also shows related photos)]. The drawn scene shows until a photo loads, or if it cannot. */
const PHOTOS={
forest:[
["photo-1448375240586-882707db888b","Sebastian Unrau","sebastian_unrau","trees-on-forest-with-sun-rays-sp-p7uuT0tw"],
["photo-1511884642898-4c92249e20b6","pine watt","pinewatt","aerial-shot-of-forest-2Hzmz15wGik"],
["photo-1785256344775-e56e4d20df8a","Reinis Brūzītis","reinisbruzitis","a-winding-path-through-a-sunlit-forest-of-tall-trees-hclCrOEM44w"],
["photo-1470115636492-6d2b56f9146d","JOHN TOWNER","heytowner","empty-concrete-road-covered-surrounded-by-tall-tress-with-sun-rays-3Kv48NS4WUU"],
["photo-1763713437182-45867ae8d7bb","Hanna Lazar","potokvarte","a-winding-dirt-path-through-a-dense-evergreen-forest-Lw7oxk3NvjU"],
["photo-1473448912268-2022ce9509d8","Luca Bravo","lucabravo","body-of-water-surrounded-by-pine-trees-during-daytime-ESkw2ayO2As"],
["photo-1503435980610-a51f3ddfee50","Filip Zrnzević","filipz","aerial-photography-of-forest-QsWG0kjPQRY"],
["photo-1783303232001-a0afabd37770","T Y","tyr123","a-serene-forest-with-a-rocky-stream-flowing-through-it-I0B4xmxJjdg"],
["photo-1426170042593-200f250dfdaf","Lukasz Szmigiel","szmigieldesign","low-light-photo-of-forest-2ShvY8Lf6l0"],
["photo-1732130318657-c8740c0f5215","Philipp","picture_scape","a-foggy-forest-filled-with-lots-of-trees-upR8raSXvwg"],
["photo-1786962904165-ec070af23a64","Anton Sobotyak","a_sobotyak","forest-lake-reflecting-pine-trees-ZtKOFjTCJlw"],
["photo-1513836279014-a89f7a76ae86","Casey Horner","mischievous_penguins","low-angle-photography-of-trees-at-daytime-4rDCa5hBlCs"]
],
ocean:[
["photo-1505142468610-359e7d316be0","Shifaaz shamoon","sotti","aerial-photo-of-seashore-sLAk1guBG90"],
["photo-1760900089810-699b3b2ec6c5","Michael Geyer","mgeyerphotography","a-green-wave-crests-in-the-ocean-ksOYUTlo20k"],
["photo-1491378630646-3440efa57c3b","Mink Mingle","minkmingle","seashore-under-clear-blue-sky-during-daytime-g0Qdolm3K14"],
["photo-1503756234508-e32369269deb","Kees Streefkerk","kees_streefkerk","empty-seashore-Adl90-aXYwA"],
["photo-1622932720890-15cdc9364a55","Nima Mot","nimamot","ocean-waves-crashing-on-shore-during-sunset-_dKDQImLUqA"],
["photo-1500375592092-40eb2168fd21","Mourad Saadi","mougrapher","ocean-wave-at-beach-GyDktTa0Nmw"],
["photo-1761522735599-e7c23f83f765","Kellen Riggin","kalaniparker","waves-crashing-on-a-deep-blue-ocean-9-kUppOmsyg"],
["photo-1693331860564-751a919aa2c2","Nicolò Bettoni","just_a_photographer","a-view-of-the-ocean-from-the-beach-sYbb4cjzJsM"],
["photo-1717177724724-075c564922b0","Joydeep Sensarma","jsensarma","the-sun-is-setting-over-the-ocean-waves-vMUWnbJ5-90"],
["photo-1702124159212-f92200550878","Yuda Feby","yfa","a-man-sitting-in-a-chair-on-the-beach-dFmZAVFYqEo"],
["photo-1672841828459-bc913fdcd995","Simon Spring","springsimon","a-tropical-beach-with-palm-trees-and-clear-water-BJ-FvNGCfEY"],
["photo-1705133696053-8f877ed8bd3a","Hannah Lee","hhhues","a-person-walking-on-the-beach-carrying-a-surfboard-G1jt0l9I2d0"]
],
mountains:[
["photo-1603979649806-5299879db16b","Ansgar Scheffold","ansgarscheffold","lake-in-the-middle-of-green-mountains-z_f2JrBRbOg"],
["photo-1559310589-2673bfe16970","Adam Vradenburg","vradenburg","turquoise-lake-reflecting-snow-capped-mountains-GA09PKfRIQY"],
["photo-1594175268654-e60bea6c037c","Jenn Wood","the_jenn_wood","body-of-water-near-mountain-during-daytime-1HMl4gY9bl4"],
["photo-1583244685026-d8519b5e3d21","Claudia Chiavazza","chiclaudia","green-trees-beside-lake-during-daytime-N9vsB6OEeKM"],
["photo-1439853949127-fa647821eba0","Daniel Roe","danielroe","lake-louise-mountains-and-glacier-lpjb_UMOyx8"],
["photo-1596003903067-bf5762ad5c19","Alexey Murzin","moorzeen","green-mountains-beside-lake-under-blue-sky-during-daytime-T8-Y9IwPFxE"],
["photo-1571502297375-0fe3ea2d1d48","Daniel Jacob","dnljcb","glacial-lake-and-mountains-under-blue-sky-S84pCIjiEC4"],
["photo-1604440095301-4ec2f9230155","Seb Zurcher","seb_zr","white-flowers-on-green-grass-field-near-lake-and-mountains-under-blue-sky-and-white-clouds-h04c2IAyXp8"],
["photo-1464852045489-bccb7d17fe39","fynn","fynn_it","snow-covered-mountain-near-lake-under-blue-sky-DEnuB_zok9M"],
["photo-1623423415485-1d36867376b6","Annegret Kammer","anneeaway","a-blue-lake-surrounded-by-mountains-under-a-cloudy-sky-sGptUDSrMVU"],
["photo-1546587348-d12660c30c50","clement fusil","clementfusil","glacial-lake-surrounded-by-mountain-in-nature-photography-Fpqx6GGXfXs"],
["photo-1448518340475-e3c680e9b4be","Roberto Nickson","rpnickson","calm-mountain-lake-reflecting-snowy-peaks-vZ1JAXUO3-0"]
],
aurora:[
["photo-1531366936337-7c912a4589a7","Lightscape","lightscape","northern-lights-over-snow-capped-mountian-LtnPejWDSAY"],
["photo-1593378026483-2a1fd46a35bd","Johny Goerend","johnygoerend","aurora-borealis-over-reine-lofoten-x3WQMj5QkEE"],
["photo-1780590128863-4c1b4a087fc3","Rafael Peier","rafaelpeier","aurora-borealis-illuminates-dark-night-sky-over-ocean-and-cliffs-z8loF5jMbgk"],
["photo-1483347756197-71ef80e95f73","Vincent Guth","vingtcent","silhouette-of-trees-near-aurora-borealis-at-night-62V7ntlKgL8"],
["photo-1517411032315-54ef2cb783bb","Luke Stackpoole","withluke","person-standing-near-body-of-water-during-aurora-northern-sky-5Qqkjn4PFPA"],
["photo-1764957080454-dd997a855733","David Becker","beckerworks","aurora-borealis-over-a-snowy-forest-landscape-with-pine-trees-5_lSZqM4nMM"],
["photo-1528155124528-06c125d81e89","Lucas Marcomini","lucasmarcomini","northern-light-at-night-cVBz9q1T_9M"],
["photo-1609528911883-fc7e0ee63c51","Federico Di Dio photography","didiofederico_photographer","green-aurora-lights-during-night-time-JWHSIG1kM2c"],
["photo-1771944163157-853c3d7325ae","Juho Luomala","juho_aleksi_luomala","aurora-borealis-over-a-snowy-forest-road-pzBTqFBmEJc"],
["photo-1568607689150-17e625c1586e","Sami Matias Breilin","samimatias","aurora-borealis-UZOpP-YHe9Q"],
["photo-1475518845976-0fd87b7e4e5d","v2osk","v2osk","aurora-borealis-Ovn1hyBge38"],
["photo-1768813282031-2aec62eee8b7","Niklas Jonasson","niklasjonasson","green-aurora-borealis-over-a-calm-lake-at-night-ZPbfvIN4NXs"]
]
};

/* ---------- today's word ---------- */
/* slot: the calendar date, 0 for 1 January to 365 for 31 December, counted in a leap year so 29 February is 59. */
const slot=Math.round((Date.UTC(2024,now.getMonth(),now.getDate())-Date.UTC(2024,0,1))/864e5);
/* Which word is today's. 2026 keeps its first schedule: the first 366 words, one per calendar date (mod(slot*17+5,366)).
   From 2027 a few calendar dates keep a fixed word (FIX, in words.js: date slot to word). The other days walk through all the other words (ROT)
   in turn, one a day, so no word comes back for two years. ROT starts with the words added for 2027, then the rest of the first 366 starting at
   the 51st. n counts the days since 1 January 2027, leaving out the fixed dates, so each year moves the same number of places along ROT; that step
   shares no factor with ROT's length, so a date only gets the same word again after hundreds of years.
   Change the list's length, or the fixed dates, and every day from 2027 changes. */
const fix=Object.entries(FIX).map(([s,w])=>[+s,W.findIndex(e=>e[0]===w)]);
/* turn: n in the note above, the day's place in the rotation. Negative in 2026, which mod() wraps to the end. */
const turn=(()=>{const y=now.getFullYear(),leap=y=>y%4===0&&(y%100!==0||y%400===0);let n=Math.round((Date.UTC(y,now.getMonth(),now.getDate())-Date.UTC(2027,0,1))/864e5);
for(let x=2027;x<=y;x++)for(const [s] of fix)if((s!==59||leap(x))&&(x<y||slot>s))n--;
return n})();
const daily=(()=>{if(now.getFullYear()<2027)return mod(slot*17+5,366);
const today=fix.find(f=>f[0]===slot);if(today)return today[1];
const old=[...Array(366).keys()].filter(i=>!fix.some(f=>f[1]===i)),ROT=[...Array(W.length-366).keys()].map(i=>i+366).concat(old.slice(50),old.slice(0,50));
return ROT[mod(turn,ROT.length)]})();
/* Today's puzzle in the other games, from {puzzles, special}. puzzles is as long as ROT and turns with it, so it repeats no sooner than the daily word.
   special has the puzzles for a few calendar dates, by slot, which take turns year by year. */
const todays=({puzzles,special})=>{const s=special[slot];return s?s[mod(now.getFullYear(),s.length)]:puzzles[mod(turn,puzzles.length)]};

/* ---------- scene and photo ---------- */
/* The scene and photo must not hint at the word: skip any scene whose theme shows up in the word's fact or hints, then pick from the rest by date alone. */
const THEME={forest:/forest|tree|wood|leaf|leaves/i,ocean:/ocean|sea|beach|coast|shore|wave|reef|tide|tidal/i,mountains:/mountain|lake|glacier|valley|peak|snow|fjord/i,aurora:/aurora|night|star|polar|arctic|sky/i};
const wordText=i=>[W[i][0],W[i][1],...W[i][2]].join(' ');
let sc,curPhoto='';
const UTM='utm_source=earthword&utm_medium=referral';
const drawScene=x=>{sc=x;drawSvg(x)};
/* Draws the scene for a word and returns its photo. Practice words get a fresh scene and photo too, still never one that matches the practice word. */
const pickPhoto=(idx,practice)=>{const ok=SC.filter(x=>!THEME[x.k].test(wordText(idx))),pool=ok.length?ok:SC,day=DAY;
if(practice){const fresh=pool.filter(x=>x!==sc),p=fresh.length?fresh:pool;drawScene(p[Math.floor(Math.random()*p.length)])}else drawScene(pool[mod(day*7+3,pool.length)]);
const list=PHOTOS[sc.k];
let k=practice?Math.floor(Math.random()*list.length):mod(day*5+Math.floor(day/list.length),list.length);if(practice&&list.length>1&&list[k][0]===curPhoto)k=mod(k+1,list.length);
return list[k]};
/* Fades the photo in over the drawn scene once it loads, with its credit; without a connection the drawn scene stays. */
const showPhoto=([id,name,user,page],loaded)=>{const ph=$('#photo'),c=$('#credit');ph.classList.remove('on');frosts[1].classList.remove('on');c.hidden=true;$('#helpPhoto').hidden=true;
const w=Math.min(2400,Math.round(Math.max(screen.width,screen.height)*(devicePixelRatio||1)/400)*400||1600),url=`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`,img=new Image();curPhoto=id;
img.onload=()=>{if(curPhoto!==id)return;ph.style.backgroundImage=`url("${url}")`;ph.classList.add('on');frost(frosts[1],img,img.naturalWidth,img.naturalHeight);frosts[1].classList.add('on');c.innerHTML=`Photo by <a href="https://unsplash.com/@${user}?${UTM}" target="_blank" rel="noopener">${name.replace(/[<>&"]/g,'')}</a> on <a href="https://unsplash.com/photos/${page}?${UTM}" target="_blank" rel="noopener">Unsplash</a>`;c.hidden=false;$('#helpPhoto').innerHTML=c.innerHTML;$('#helpPhoto').hidden=false;loaded?.()};img.src=url};
