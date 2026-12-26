/* Home regions: real plants and animals to meet near home, and team quests to go and look for them. Loaded before shell.js on every page.
   A region is {id, icon, name, line, places, postal, neighbours, quests}. Region and neighbour ids are saved on players' devices, so never change them.
   places lists the towns and areas a player can type, grouped by state or province; postal matches the postcodes that are surely inside the region.
   A neighbour is {id, art, name, fact, look, wiki, photo}: art is an emoji shown if the photo can't load, look says where to look, wiki is its Wikipedia article,
   and photo is [credit, licence, licence page, the picture's page on Wikimedia Commons]. The picture itself is neighbours/<id>.jpg. Mix plants and animals, a plant after an animal.
   A quest is [level, the real solution behind it, the quest], like QUESTS in word.html. Quests are for looking: never touching, picking, tasting or searching for dangerous animals.
   The towns come from GeoNames (geonames.org, CC BY 4.0). */
const REGIONS=[
{id:'pnw',icon:'🌲',name:'Pacific Northwest',line:'Big trees, rainy days and rocky shores',
places:{
"British Columbia":"Abbotsford|Agassiz|Aldergrove|Anmore|Arbutus Ridge|Bamfield|Bella Coola|Bowen Island|Burnaby|Campbell River|Cedar|Chemainus|Chilliwack|Colwood|Comox|Coombs|Coquitlam|Courtenay|Cowichan Bay|Cumberland|Delta|Denman Island|Duncan|Esquimalt|French Creek|Gabriola Island|Galiano Island|Ganges|Gibsons|Haida Gwaii|Hope|Hornby Island|Kitimat|Ladner|Ladysmith|Lake Cowichan|Langford|Langley|Lions Bay|Maple Ridge|Masset|Metchosin|Mission|Nanaimo|New Westminster|North Cowichan|North Saanich|North Vancouver|Oak Bay|Parksville|Pemberton|Pender Island|Pitt Meadows|Port Alberni|Port Coquitlam|Port Hardy|Port McNeill|Port Moody|Powell River|Prince Rupert|Quadra Island|Qualicum Beach|Richmond|Royston|Saanich|Salt Spring Island|Saltair|Saturna Island|Sechelt|Sidney|Sooke|South Pender Harbour|Squamish|Sunshine Coast|Surrey|Terrace|Tofino|Tsawwassen|Ucluelet|Vancouver|Vancouver Island|Victoria|Walnut Grove|West Vancouver|Whistler|White Rock",
"Washington":"Aberdeen|Alderton|Alderwood Manor|Algona|Allyn|Amboy|Ames Lake|Anacortes|Arlington|Arlington Heights|Artondale|Auburn|Ault Field|Bainbridge Island|Barberton|Battle Ground|Belfair|Bellevue|Bellingham|Bethel|Big Lake|Birch Bay|Black Diamond|Blaine|Bonney Lake|Bothell|Boulevard Park|Bremerton|Brier|Browns Point|Brush Prairie|Bryant|Bryn Mawr-Skyway|Buckley|Bunk Foss|Burien|Burley|Burlington|Camano|Camas|Canterwood|Carnation|Carson|Castle Rock|Cathcart|Central Park|Centralia|Chehalis|Chico|Clear Lake|Clearview|Clyde Hill|Cosmopolis|Cottage Lake|Coupeville|Covington|Crocker|Darrington|Des Moines|Dollar Corner|DuPont|Duvall|East Hill-Meridian|East Port Orchard|Eastgate|Eastmont|Eastsound|Eatonville|Edgewood|Edmonds|Elk Plain|Elma|Enetai|Enumclaw|Esperance|Everett|Everson|Fairwood|Fall City|Federal Way|Felida|Fern Prairie|Ferndale|Fife|Fife Heights|Fircrest|Five Corners|Fobes Hill|Fords Prairie|Forks|Fox Island|Frederickson|Freeland|Friday Harbor|Geneva|Gig Harbor|Gold Bar|Graham|Grand Mound|Granite Falls|Hansville|Hazel Dell|Hobart|Hockinson|Home|Hoodsport|Hoquiam|Ilwaco|Index|Indianola|Inglewood-Finn Hill|Issaquah|Joint Base Lewis-McChord|Kalama|Kelso|Kenmore|Kent|Key Center|Kingsgate|Kingston|Kirkland|Klahanie|La Center|La Push|Lacey|Lake Forest Park|Lake Marcel-Stillwater|Lake Shore|Lake Stevens|Lake Stickney|Lakeland North|Lakeland South|Lakewood|Langley|Larch Way|Lea Hill|Lewisville|Lochsloy|Lofall|Long Beach|Longbranch|Longview|Longview Heights|Lopez Island|Lynden|Lynnwood|Machias|Maltby|Manchester|Maple Valley|Maplewood|Marietta|Marietta-Alderwood|Martha Lake|Marysville|McCleary|McMillin|Meadow Glade|Meadowdale|Medina|Mercer Island|Midland|Mill Creek|Mill Plain|Milton|Minnehaha|Mirrormont|Monroe|Montesano|Morton|Mount Vernon|Mount Vista|Mountlake Terrace|Mukilteo|Napavine|Navy Yard City|Neah Bay|Newcastle|Newport|Nooksack|Normandy Park|North Bend|North Creek|North Puyallup|North Yelm|Oak Harbor|Ocean Park|Ocean Shores|Olympia|Olympic Peninsula|Orcas Island|Orchards|Orting|Pacific|Packwood|Parkland|Parkwood|Peaceful Valley|Picnic Point|Point Roberts|Port Angeles|Port Hadlock-Irondale|Port Ludlow|Port Orchard|Port Townsend|Poulsbo|Prairie Heights|Prairie Ridge|Puget Sound|Purdy|Puyallup|Quilcene|Rainier|Ravensdale|Raymond|Redmond|Renton|Ridgefield|Riverbend|Riverton|Rochester|Rocky Point|Rosedale|Salmon Creek|Sammamish|San Juan Island|SeaTac|Seabeck|Seattle|Sedro-Woolley|Sequim|Shelton|Shoreline|Silver Firs|Silverdale|Skykomish|Smokey Point|Snohomish|Snoqualmie|South Bend|South Hill|Southworth|Spanaway|Stanwood|Steilacoom|Stevenson|Sudden Valley|Sultan|Sumas|Summit|Summit View|Sumner|Suquamish|Tacoma|Tanglewilde|Tanner|Tenino|Three Lakes|Tracyton|Tukwila|Tulalip|Tulalip Bay|Tumwater|Union Hill-Novelty Hill|University Place|Vancouver|Vashon|Vashon Island|Venersborg|Waller|Walnut Grove|Warm Beach|Washougal|Wauna|West Lake Sammamish|West Lake Stevens|West Longview|Westport|Whidbey Island|White Center|Wilburton|Wilderness Rim|Winlock|Wollochet|Woodinville|Woodland|Woods Creek|Woodway|Yacolt|Yarrow Point|Yelm",
"Oregon":"Albany|Aloha|Amity|Ashland|Astoria|Aumsville|Bandon|Banks|Barview|Bay City|Beavercreek|Beaverton|Bethany|Brookings|Brownsville|Bunker Hill|Canby|Cannon Beach|Canyonville|Carlton|Cascade Locks|Cave Junction|Cedar Hills|Cedar Mill|Central Point|Clackamas|Clatskanie|Coburg|Columbia City|Coos Bay|Coquille|Cornelius|Corvallis|Cottage Grove|Creswell|Culp Creek|Dallas|Damascus|Dayton|Depoe Bay|Donald|Drain|Dundee|Dunes City|Durham|Eagle Point|Estacada|Eugene|Fairview|Florence|Forest Grove|Four Corners|Fruitdale|Garden Home-Whitford|Gearhart|Gervais|Gladstone|Glide|Gold Beach|Gold Hill|Government Camp|Grand Ronde|Grants Pass|Green|Gresham|Happy Valley|Harbor|Harrisburg|Hayesville|Hillsboro|Hood River|Hubbard|Independence|Jacksonville|Jefferson|Jennings Lodge|Junction City|Keizer|King City|Lafayette|Lake Oswego|Lakeside|Lebanon|Lincoln Beach|Lincoln City|Lowell|Lyons|Manzanita|McMinnville|Medford|Merlin|Metzger|Mill City|Millersburg|Milwaukie|Molalla|Monmouth|Mount Angel|Mount Hood Village|Mulino|Myrtle Creek|Myrtle Point|Nehalem|New Hope|Newberg|Newport|North Bend|North Plains|Oak Grove|Oak Hills|Oakridge|Oatfield|Oregon City|Oregon Coast|Pacific City|Philomath|Phoenix|Port Orford|Portland|Rainier|Raleigh Hills|Redwood|Reedsport|Rhododendron|Riddle|Rockaway Beach|Rockcreek|Rogue River|Rose Lodge|Roseburg|Saint Helens|Salem|Sandy|Scappoose|Seaside|Shady Cove|Sheridan|Sherwood|Siletz|Silverton|Springfield|Stafford|Stayton|Sublimity|Sutherlin|Sweet Home|Talent|Tangent|Tigard|Tillamook|Toledo|Tri-City|Troutdale|Tualatin|Turner|Veneta|Vernonia|Waldport|Warren|Warrenton|West Haven|West Haven-Sylvan|West Linn|West Slope|Wheeler|White City|Willamette Valley|Willamina|Williams|Wilsonville|Winston|Wood Village|Woodburn|Yachats|Yamhill|Yoncalla",
"California":"Arcata|Bayside|Bayview|Bertsch-Oceanview|Blue Lake|Crescent City|Cutten|Eureka|Ferndale|Fortuna|Garberville|Humboldt Hill|Hydesville|Klamath|McKinleyville|Myrtletown|Orick|Pine Hills|Redwood National Park|Rio Dell|Trinidad|Westhaven-Moonstone",
'':'Pacific Northwest|PNW|Cascadia|Western Washington|Western Oregon|British Columbia|BC|Washington|Washington State|Oregon|Salish Sea|San Juan Islands|Gulf Islands'},
postal:/^(98[0-6]\d\d|97[0-5]\d\d|955\d\d|V([3-9][A-Z]|2[P-Z])(\d[A-Z]\d)?)$/,
neighbours:[
{id:"annas-hummingbird",art:"🐦",name:"Anna's hummingbird",
 fact:"This tiny bird stays all winter. When it's freezing, it slows its body right down to save energy.",
 look:"near feeders and garden flowers, even in January. Watch for a flash of rose pink.",
 wiki:"Anna's_hummingbird",photo:["Charles J. Sharp","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Anna%27s_hummingbird_(Calypte_anna)_male_in_flight_Campbell_River.jpg"]},
{id:"sword-fern",art:"🌿",name:"Western sword fern",
 fact:"It stays green all year. Turn over a frond to find tidy double rows of dots. They hold spores, the dust-sized specks that grow into new ferns.",
 look:"on the shady ground under big evergreen trees, in woods and parks.",
 wiki:"Polystichum_munitum",photo:["Jami Dwyer","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","https://commons.wikimedia.org/wiki/File:Polystichum_munitum_(Jami_Dwyer)_001.jpg"]},
{id:"stellers-jay",art:"🐦",name:"Steller's jay",
 fact:"This bold blue bird is a brilliant mimic. It can copy the call of a red-tailed hawk!",
 look:"in evergreen trees and around picnic tables. Look for a dark, pointy crest.",
 wiki:"Steller's_jay",photo:["Noel Reynolds","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Steller%27s_Jay_flagstaff_arizona.jpg"]},
{id:"douglas-fir",art:"🌲",name:"Douglas fir",
 fact:"Its cones look as if tiny mice are hiding inside, with their back feet and tails poking out.",
 look:"in most forests and many city parks. Hunt for fallen cones on the ground.",
 wiki:"Douglas_fir",photo:["Walter Siegmund","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Pseudotsuga_menziesii_4584.JPG"]},
{id:"banana-slug",art:"🍌",name:"Banana slug",
 fact:"One of the biggest land slugs on Earth is a forest recycler. It eats dead leaves and turns them back into rich soil.",
 look:"on damp forest floors, especially after rain.",
 wiki:"Banana_slug",photo:["Andy Goryachev","Public domain","","https://commons.wikimedia.org/wiki/File:Two_Banana_Slugs.jpg"]},
{id:"bigleaf-maple",art:"🍁",name:"Bigleaf maple",
 fact:"It has the largest leaves of any maple. One leaf can be as wide as a dinner plate!",
 look:"near streams and in damp woods. In winter, look for thick moss and little ferns growing on its trunk.",
 wiki:"Acer_macrophyllum",photo:["Angilbas","Public domain","","https://commons.wikimedia.org/wiki/File:Acer_macrophyllum_1199.jpg"]},
{id:"great-blue-heron",art:"🐦",name:"Great blue heron",
 fact:"It wades slowly and quietly to catch fish. Its open wings can stretch wider than a tall grown-up is high, but it weighs less than most cats.",
 look:"standing still at the edge of a pond, river or beach, even in the city.",
 wiki:"Great_blue_heron",photo:["DallasPenner","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:GreatBlueHeronInARiver.jpg"]},
{id:"western-redcedar",art:"🌲",name:"Western redcedar",
 fact:"This giant can live for more than a thousand years. Indigenous peoples of the coast carve its wood into canoes and totem poles.",
 look:"in rainy forests and parks. Look for flat, lacy green sprays and stringy bark in long strips.",
 wiki:"Thuja_plicata",photo:["abdallahh","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","https://commons.wikimedia.org/wiki/File:Thuja_plicata_Vancouver.jpg"]},
{id:"douglas-squirrel",art:"🐿️",name:"Douglas squirrel",
 fact:"It stores cones in a secret larder. The leftover scales can pile up several metres wide!",
 look:"up in evergreen trees, all year. Listen for loud, cross chattering.",
 wiki:"Douglas_squirrel",photo:["VJAnderson","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","https://commons.wikimedia.org/wiki/File:Douglas_Squirrel_DSC3742vvc.jpg"]},
{id:"oregon-grape",art:"💛",name:"Oregon grape",
 fact:"It isn't a grape at all, and its prickly leaves fool people into thinking it's holly. It is Oregon's state flower.",
 look:"in gardens, parks and open woods. Bright yellow flowers open in spring.",
 wiki:"Berberis_aquifolium",photo:["Meggar","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Mahonia_aquifolium.jpg"]},
{id:"pacific-tree-frog",art:"🐸",name:"Pacific tree frog",
 fact:"It's about as long as your thumb, but its “ribbit” fills the night. It can change colour to match its home.",
 look:"near ponds and ditches. Listen after dark on mild, rainy evenings from winter into spring.",
 wiki:"Pacific_tree_frog",photo:["The High Fin Sperm Whale","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Pacific_Tree_Frog_(Pseudacris_regilla)_3.JPG"]},
{id:"salal",art:"🌿",name:"Salal",
 fact:"Its little pink and white bell flowers feed hummingbirds and bees, and its thick leaves are sent to flower shops around the world.",
 look:"beside forest paths and near the coast. Look for shiny, leathery, egg-shaped leaves.",
 wiki:"Gaultheria_shallon",photo:["Robert Flogaus-Faust","CC BY 4.0","https://creativecommons.org/licenses/by/4.0","https://commons.wikimedia.org/wiki/File:Gaultheria_shallon_RF.jpg"]},
{id:"ochre-sea-star",art:"⭐",name:"Ochre sea star",
 fact:"Most are purple, but some are bright orange! By eating mussels, it helps make room for other seashore life.",
 look:"on rocky beaches at low tide, with a grown-up. Look but leave it on its rock.",
 wiki:"Pisaster_ochraceus",photo:["D. Gordon E. Robertson","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Ochre_sea_star.jpg"]},
{id:"red-alder",art:"🌳",name:"Red alder",
 fact:"This tree makes its own plant food. Tiny helpers in its roots take nitrogen from the air and share it.",
 look:"along streams and roadsides. Look for smooth grey bark with pale patches, and long dangling catkins in early spring.",
 wiki:"Alnus_rubra",photo:["Wing-Chi Poon","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","https://commons.wikimedia.org/wiki/File:Yurok_Loop_Coastal_Trail_at_Redwood_NP.jpg"]}],
quests:[
["c","Biodiversity","Neighbour lookout! Pick a window or a park bench with your family. Who can spot the first bird, and who can copy its call?"],
["c","Protecting forests","Evergreen detectives: on your next walk, find three different kinds of evergreen with your crew. Compare the needles, the cones and the smell!"],
["b","Protecting forests","Ask your class, scouts or club to choose one native tree nearby as the group tree. Visit it each season and draw how it changes."],
["c","Biodiversity","Rainy day safari: put on boots after a shower and see who can find a slug, a snail or a worm first. Look, say hello and leave it where it is."]]}
];
/* Where a typed place is: [region, its name in full], or null. This runs on the player's own device, and what they type is never sent or saved. */
const AREA={'British Columbia':['british columbia','bc','canada'],Washington:['washington','washington state','wa','usa','us','united states'],Oregon:['oregon','or','usa','us','united states'],California:['california','ca','usa','us','united states']};
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f'’.]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/^mt /,'mount ').replace(/^st /,'saint ').replace(/^ft /,'fort ');
const findPlace=typed=>{const t=plain(typed);if(!t)return null;
/* What may follow a town: its state or province, its country, or both. */
const inArea=(rest,a)=>!rest||AREA[a]?.some(x=>rest===x||(rest.startsWith(x+' ')&&AREA[a].includes(rest.slice(x.length+1))));
for(const r of REGIONS){for(const [a,list] of Object.entries(r.places))for(const p of list.split('|')){const n=plain(p);if((t===n||t.startsWith(n+' '))&&inArea(t.slice(n.length+1),a))return [r,a?p+', '+a:p]}
const code=t.replace(/ /g,'').toUpperCase();if(r.postal.test(code))return [r,code]}
return null};
/* Today's neighbour: everyone in a region meets the same one. They take turns by date, skipping any that would name the daily word (avoid). */
const neighbourFor=(region,day,avoid)=>{const list=region.neighbours,ok=n=>!avoid.test([n.name,n.fact,n.look].join(' ')),at=i=>list[i%list.length];
return [at(day),at(day+(list.length>>1)),...list].find(ok)||null};
/* Every third day the team quest is a local one. Other days keep the quest everyone shares. */
const localQuest=(region,day,avoid)=>{if(day%3)return null;const q=region.quests[day/3%region.quests.length];return avoid.test(q[2])?null:['local',...q]};
