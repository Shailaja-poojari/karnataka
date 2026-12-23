"""Writes public/data/destinations.json and checks every point falls in its stated district."""
import json
from shapely.geometry import shape, Point
D=[]
def d(id,name,district,lat,lon,cats,wiki,intro,**kw):
    D.append(dict(id=id,name=name,district=district,lat=lat,lon=lon,categories=cats.split(),wiki=wiki,intro=intro,**kw))
U='https://whc.unesco.org/en/list/'
# Trek destinations
d('kudremukh','Kudremukh','Chikkamagaluru',13.13,75.268,'trek forest hill','Kudremukh','A grassland summit in the Western Ghats whose name means horse face in Kannada, after its profile.',season='December to early January is best; closed in fire and heavy-rain periods',duration='Full day',bestMonths=[10,11,12,1],
 history='Iron ore was mined at Kudremukh town until mining ended in the mid 2000s under Supreme Court orders. The surrounding forests are protected as Kudremukh National Park.',unesco='Part of the Western Ghats serial World Heritage Site (inscribed 2012).',source=U+'1342',
 trek=dict(distance='18 km round trip (booking portal); some operators report 20 to 22 km',elevation='1,894 m',gain='About 700 m climb after the first 3 km (secondary source)',difficulty='Adventurous (portal grade)',time='About 8 hours',start='Mullodi anti-poaching camp',permit='Online booking on Aranya Vihaara; certified guide',capacity=300,capacityNote='300 trekkers a day, per the portal as reported by a secondary guide. Confirm on the portal.',restrictions='Closed for fire risk from 14 January to 1 June 2026, and for heavy rain in August 2026. No 2027 dates announced.',fee='INR 575 per person (department brochure), guide fee extra. Confirm at checkout.',src=['https://aranyavihaara.karnataka.gov.in','https://www.goweekender.in/blogs/kudremukh-trek']))
d('kumara-parvatha','Kumara Parvatha (Pushpagiri)','Kodagu',12.667,75.684,'trek forest wildlife','Kumara_Parvata','A demanding ridge climb through forest and grassland on the edge of the Pushpagiri Wildlife Sanctuary.',season='Post-monsoon to early winter',duration='1 to 2 days',bestMonths=[10,11,12,1],
 trek=dict(distance='Beedahalli route: 12 km round trip. Kukke route: about 25 to 28 km',elevation='1,712 m',difficulty='Needs verification',time='About 6 hours (Beedahalli)',start='Beedahalli, Somwarpet side',permit='Online booking on Aranya Vihaara',capacity=300,capacityNote='300 a day on the Beedahalli route (portal read 29 Nov 2026, secondary report).',restrictions='Kukke Subramanya route was not on the portal. Weekdays 4 to 29 January 2027 and all of 1 February to 31 May 2027 were blocked.',fee='Shown at checkout',src=['https://aranyavihaara.karnataka.gov.in','https://tripunder.com/blog/kumara-parvatha-trek-booking/']))
def trek(id,name,dist,lat,lon,wiki,intro,elev=None,km=None,note='',cats='trek hill',**kw):
    d(id,name,dist,lat,lon,cats,wiki,intro,season='October to February (general guidance)',duration='Half to full day',bestMonths=[10,11,12,1,2],
      trek=dict(distance=km,elevation=elev,permit='Check Aranya Vihaara for current booking rules',restrictions=note or None,src=['https://aranyavihaara.karnataka.gov.in']+(['https://karnatakatourism.org/top-5-mountains-of-karnataka'] if elev else [])),**kw)
trek('mullayanagiri','Mullayanagiri','Chikkamagaluru',13.391,75.721,'Mullayanagiri','The highest peak in Karnataka, in the Chandra Drona hill range.','1,930 m','About 3 km','Vehicles need advance online booking for morning or afternoon slots (from 1 September 2025), via chikkamagaluru.nic.in/en/tourism.')
trek('tadiandamol','Tadiandamol','Kodagu',12.217,75.609,'Tadiandamol','The highest peak in Kodagu, reached through shola forest and grassland.','1,748 m','About 6 km')
trek('brahmagiri','Brahmagiri','Kodagu',11.95,75.98,'Brahmagiri_(hill)','A hill range on the Karnataka and Kerala border.','1,608 m','About 10 km',cats='trek forest')
trek('nandi-hills','Nandi Hills','Chikkaballapura',13.37,77.683,'Nandi_Hills,_India','A fortified hill near Bengaluru known for sunrise views.',note='Entry is sometimes suspended, including around New Year. Check the district administration before travelling.',cats='trek hill fort')
trek('skandagiri','Skandagiri','Chikkaballapura',13.418,77.684,'Skandagiri','A short hill climb with old fort walls, popular for dawn views.',cats='trek fort')
trek('kodachadri','Kodachadri','Shivamogga',13.86,74.874,'Kodachadri','A forested Western Ghats peak above the Kollur temple region.',cats='trek forest')
trek('nishani-motte','Nishani Motte','Kodagu',12.29,75.53,'Nishani_Motte','A ridge trek in the Brahmagiri side of Kodagu.',cats='trek')
trek('ettina-bhuja','Ettina Bhuja','Chikkamagaluru',13.02,75.55,'Ettina_Bhuja','A shoulder-shaped peak near Mudigere; the name means ox shoulder.')
trek('madhugiri','Madhugiri','Tumakuru',13.66,77.21,'Madhugiri_Fort','A very large granite monolith crowned by a fort.',cats='trek fort adventure')
# Waterfalls and nature
def p(*a,**k): d(*a,**k)
p('jog-falls','Jog Falls','Shivamogga',14.229,74.812,'waterfall','Jog_Falls','One of the highest plunge waterfalls in India, where the Sharavathi river drops in four streams.',season='August to December',bestMonths=[8,9,10,11,12],history='Flow depends on rainfall and on releases from the Linganamakki dam upstream.')
p('abbey-falls','Abbey Falls','Kodagu',12.458,75.719,'waterfall','Abbey_Falls','A waterfall among coffee and spice estates near Madikeri.',season='Monsoon and after',bestMonths=[7,8,9,10,11])
p('hebbe-falls','Hebbe Falls','Chikkamagaluru',13.54,75.73,'waterfall','Hebbe_Falls','A two-stage fall inside coffee country near Kemmanagundi.',bestMonths=[9,10,11,12])
p('gokak-falls','Gokak Falls','Belagavi',16.192,74.776,'waterfall','Gokak_Falls','The Ghataprabha river falls over a wide sandstone lip.',bestMonths=[7,8,9,10])
p('agumbe','Agumbe','Shivamogga',13.502,75.09,'hill forest eco','Agumbe','A rainforest village known for very heavy rainfall and sunset viewpoints.')
p('bandipur','Bandipur National Park','Chamarajanagara',11.69,76.63,'wildlife forest eco','Bandipur_National_Park','A tiger reserve in the Nilgiri Biosphere Reserve.',bestMonths=[10,11,12,1,2,3,4,5],protected=True)
p('nagarahole','Nagarahole National Park','Kodagu',12.03,76.12,'wildlife forest eco','Nagarhole_National_Park','Forest and river landscape in the Nilgiri Biosphere Reserve, spanning Kodagu and Mysuru districts.',bestMonths=[10,11,12,1,2,3,4,5],protected=True)
p('br-hills','BR Hills','Chamarajanagara',11.99,77.14,'wildlife forest hill','Biligiriranganatha_Swamy_Temple_Tiger_Reserve','Hills linking the Western and Eastern Ghats, protected as a tiger reserve.',protected=True)
p('bhadra','Bhadra Wildlife Sanctuary','Chikkamagaluru',13.60,75.62,'wildlife forest','Bhadra_Wildlife_Sanctuary','A tiger reserve around the Bhadra reservoir.',protected=True)
p('bannerghatta','Bannerghatta National Park','Bengaluru Urban',12.80,77.577,'wildlife eco','Bannerghatta_National_Park','A national park and biological park on the edge of Bengaluru.',protected=True)
p('ranebennur','Ranebennur Blackbuck Sanctuary','Haveri',14.66,75.66,'wildlife eco','Ranebennur_Blackbuck_Sanctuary','Scrub and plantation habitat protected for blackbuck.',protected=True)
p('dandeli','Dandeli (Kali Tiger Reserve)','Uttara Kannada',15.249,74.617,'adventure wildlife forest','Dandeli','Forest town on the Kali river, a base for rafting and nature stays.',protected=True)
p('ranganathittu','Ranganathittu Bird Sanctuary','Mandya',12.424,76.656,'wildlife lake eco','Ranganathittu_Bird_Sanctuary','River islands on the Cauvery where water birds nest.',protected=True)
p('magadi','Magadi Bird Sanctuary','Gadag',15.21,75.51,'wildlife lake','Magadi_Bird_Sanctuary','A tank that draws wintering water birds.',bestMonths=[11,12,1,2],protected=True)
p('sulekere','Shanti Sagara (Sulekere)','Davanagere',14.13,75.90,'lake','Shanti_Sagara','A large irrigation tank traditionally dated to the medieval period.')
p('tb-dam','Tungabhadra Dam','Vijayanagara',15.263,76.336,'lake','Tungabhadra_Dam','Reservoir and gardens beside Hosapete, a short trip from Hampi.')
p('unkal','Unkal Lake','Dharwad',15.375,75.115,'lake','Unkal_Lake','A lake and promenade in Hubballi.')
p('antara-gange','Antara Gange','Kolar',13.14,78.10,'adventure hill temple','Anthargange','Boulder hills with caves and a temple spring outside Kolar.')
p('ramanagara','Ramanagara Hills','Bengaluru South',12.75,77.30,'adventure hill','Ramadevarabetta_Vulture_Sanctuary','Granite hills known for rock climbing and as the setting of the film Sholay.')
p('devarayanadurga','Devarayanadurga','Tumakuru',13.372,77.21,'hill temple','Devarayanadurga','A forested hill with temples at two levels.')
# Coast
p('om-beach','Om Beach, Gokarna','Uttara Kannada',14.519,74.323,'beach temple','Gokarna,_India','A beach shaped like the Om symbol beside the pilgrimage town of Gokarna.',season='October to February',bestMonths=[10,11,12,1,2],legend='Tradition holds that the Atmalinga of Shiva was set down at Gokarna.')
p('murdeshwar','Murdeshwar','Uttara Kannada',14.094,74.485,'temple beach','Murdeshwar','A seaside temple town with a very tall gopura and Shiva statue.',bestMonths=[10,11,12,1,2])
p('malpe','Malpe and St Mary\'s Islands','Udupi',13.36,74.703,'beach eco','Malpe','A beach and fishing port, with islands of columnar basalt offshore.',bestMonths=[10,11,12,1,2,3])
p('panambur','Panambur Beach','Dakshina Kannada',12.94,74.805,'beach','Panambur_Beach','A city beach in Mangaluru.',bestMonths=[10,11,12,1,2])
# Heritage
p('hampi','Hampi','Vijayanagara',15.335,76.46,'unesco monument temple cultural','Hampi','The ruined capital of the Vijayanagara Empire set among granite boulders.',season='October to February',duration='2 to 3 days',bestMonths=[10,11,12,1,2],
 history='Hampi was the centre of the Vijayanagara Empire from the 14th century. The city was sacked in 1565 after the Battle of Talikota. The Virupaksha temple remains in worship.',timeline=[['1336','Traditional founding date of the Vijayanagara Empire'],['1509-1529','Reign of Krishnadevaraya'],['1565','Battle of Talikota and the sack of the city'],['1986','Inscribed on the World Heritage List']],legend='Local tradition links the landscape to Kishkindha of the Ramayana.',architecture='Dravidian temple complexes, pillared halls, the stone chariot at the Vittala temple and royal enclosure structures.',unesco='Group of Monuments at Hampi (1986).',source=U+'241')
p('pattadakal','Pattadakal','Bagalkote',15.949,75.816,'unesco monument temple','Pattadakal','Chalukya-era temples where northern and southern architectural styles stand side by side.',bestMonths=[10,11,12,1,2],history='Developed under the Badami Chalukyas in the 7th and 8th centuries. The Virupaksha temple was commissioned by Queen Lokamahadevi.',unesco='Group of Monuments at Pattadakal (1987).',source=U+'239',architecture='Both Nagara and Dravida temple forms.')
p('badami','Badami Cave Temples','Bagalkote',15.918,75.684,'monument temple','Badami_cave_temples','Rock-cut temples in red sandstone above Agastya lake.',bestMonths=[10,11,12,1,2],history='Badami (Vatapi) was the capital of the early Chalukyas from the 6th century. Cave 3 carries an inscription of 578 CE.')
p('aihole','Aihole','Bagalkote',16.019,75.882,'monument temple','Aihole','A village with many early temples, often described as a workshop of Chalukya architecture.',bestMonths=[10,11,12,1,2])
H='Sacred Ensembles of the Hoysalas (2023).'
p('belur','Chennakeshava Temple, Belur','Hassan',13.163,75.86,'unesco temple','Chennakeshava_Temple,_Belur','A Hoysala temple famed for dense stone carving.',history='Commissioned by King Vishnuvardhana in 1117 CE.',unesco=H,source=U+'1670')
p('halebidu','Hoysaleswara Temple, Halebidu','Hassan',13.213,75.994,'unesco temple','Hoysaleswara_Temple','A twin-shrine temple in the old Hoysala capital, Dorasamudra.',history='Built in the 12th century.',unesco=H,source=U+'1670')
p('somanathapura','Keshava Temple, Somanathapura','Mysuru',12.276,76.882,'unesco temple','Chennakesava_Temple,_Somanathapura','A compact, symmetrical three-shrine Hoysala temple.',history='Consecrated in 1268 CE under Somanatha, a Hoysala general.',unesco=H,source=U+'1670')
p('shravanabelagola','Shravanabelagola','Hassan',12.854,76.489,'temple monument cultural','Shravanabelagola','A Jain pilgrimage centre with a monolithic statue of Bahubali.',history='The statue was commissioned around 981 CE by Chavundaraya, a Ganga minister. The Mahamastakabhisheka anointing is held about every 12 years.')
p('mysuru-palace','Mysuru Palace','Mysuru',12.305,76.655,'fort cultural monument','Mysore_Palace','The seat of the Wadiyar dynasty and centre of the Dasara celebrations.',history='The present palace was built between 1897 and 1912 after a fire destroyed the earlier wooden palace.',architecture='Indo-Saracenic design by Henry Irwin.')
p('gol-gumbaz','Gol Gumbaz','Vijayapura',16.83,75.736,'monument','Gol_Gumbaz','A 17th century tomb with a huge dome and a whispering gallery.',history='Mausoleum of Muhammad Adil Shah of Bijapur, who died in 1656.')
p('bidar-fort','Bidar Fort','Bidar',17.923,77.524,'fort','Bidar_Fort','A large laterite fort of the Bahmani sultans.',history='Rebuilt in the 1420s when Ahmad Shah Wali moved the Bahmani capital to Bidar.')
p('kalaburagi-fort','Kalaburagi Fort','Kalaburagi',17.339,76.831,'fort','Gulbarga_Fort','Fort and Jama Masjid from the first Bahmani capital.')
p('chitradurga','Chitradurga Fort','Chitradurga',14.214,76.397,'fort','Chitradurga_Fort','Concentric stone walls across boulder hills.',history='Greatly expanded by the Nayakas of Chitradurga; taken by Hyder Ali in 1779.',legend='The hill is linked in folklore to the demon Hidimbasura. Onake Obavva is remembered for defending a gap in the wall.')
p('raichur-fort','Raichur Fort','Raichur',16.205,77.355,'fort','Raichur_Fort','A fort contested for centuries in the doab between two rivers.')
p('yadgir-fort','Yadgir Fort','Yadgiri',16.765,77.14,'fort','Yadgir_Fort','A hill fort above Yadgiri town.')
p('ballari-fort','Ballari Fort','Ballari',15.147,76.918,'fort','Bellary_Fort','A two-level fort on a granite hill in Ballari.')
p('sandur','Sandur Hills','Ballari',15.02,76.55,'hill temple','Sandur','Green hill valley with old temples, including Kumaraswamy.')
p('devanahalli','Devanahalli Fort','Bengaluru North',13.249,77.712,'fort','Devanahalli_Fort','An 18th century stone fort near Bengaluru airport; Tipu Sultan was born nearby.')
p('kittur','Kittur Fort','Belagavi',15.603,74.793,'fort cultural','Kittur','Associated with Rani Chennamma, who resisted the East India Company in 1824.')
p('lakkundi','Lakkundi','Gadag',15.387,75.717,'monument temple','Lakkundi','Village temples and stepwells from the Kalyana Chalukya period.')
p('itagi','Mahadeva Temple, Itagi','Koppal',15.45,76.00,'temple monument','Mahadeva_Temple,_Itagi','A finely carved Kalyana Chalukya temple of the 12th century.')
p('anegundi','Anegundi','Koppal',15.351,76.492,'cultural eco monument','Anegundi','An old village across the river from Hampi with craft traditions.')
p('lalbagh','Lalbagh Botanical Garden','Bengaluru Urban',12.95,77.585,'eco cultural','Lalbagh','A historic botanical garden begun under Hyder Ali.')
p('channapatna','Channapatna Craft Town','Bengaluru South',12.651,77.207,'cultural','Channapatna','Known for lacquered wooden toys.')
p('udupi-krishna','Udupi Sri Krishna Matha','Udupi',13.341,74.752,'temple cultural','Udupi_Sri_Krishna_Matha','A Vaishnava centre associated with Madhvacharya.')
p('dharmasthala','Dharmasthala','Dakshina Kannada',12.95,75.38,'temple cultural','Dharmasthala','A major pilgrimage town on the Netravati.')
p('melukote','Melukote','Mandya',12.66,76.65,'temple cultural hill','Melukote','A hill temple town associated with Ramanujacharya.')
fc=json.load(open('public/data/districts.geojson'))
polys={f['properties']['name']:shape(f['geometry']) for f in fc['features']}
bad=[]
for x in D:
    off=polys[x['district']].distance(Point(x['lon'],x['lat']))*111
    if off>2: bad.append((x['id'],x['district'],[n for n,g in polys.items() if g.contains(Point(x['lon'],x['lat']))],round(off,1)))
    x.setdefault('lastChecked','2026-12-23' if x.get('trek') else None)
    x['verification']='partial' if x.get('trek') and x['trek'].get('elevation') else 'unverified'
json.dump(D,open('public/data/destinations.json','w'),indent=1,ensure_ascii=False)
print(len(D),'destinations;','districts without one:',set(polys)-{x['district'] for x in D}); print('MISMATCH',bad)
