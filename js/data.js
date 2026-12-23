/* Oyunun verisi: bölümler, eşyalar, otlar, tarifler */
const HERB={
  baldiran:{ad:'Baldıran',s:'semsiye',c:'#f6f9fb'},kurtbogan:{ad:'Kurtboğan',s:'basak',c:'#5b4bc4'},guzelavrat:{ad:'Güzelavratotu',s:'cali',c:'#2a1838'},banotu:{ad:'Banotu',s:'cicek',c:'#e9dc9c',c2:'#5a2350'},
  yuksukotu:{ad:'Yüksükotu',s:'basak',c:'#d8589a'},papatya:{ad:'Papatya',s:'cicek',c:'#ffffff'},adacayi:{ad:'Adaçayı',s:'basak',c:'#9b8be0'},kekik:{ad:'Kekik',s:'yaprak',c:'#c98ac4'},
  nane:{ad:'Nane',s:'yaprak',c:'#58b45a'},isirgan:{ad:'Isırgan',s:'yaprak',c:'#8a9c30'},kantaron:{ad:'Sarı kantaron',s:'cicek',c:'#ffd23f',c2:'#d98a1c'},kusburnu:{ad:'Kuşburnu',s:'cali',c:'#e2432f'}};
const ITEM={
  can:{ad:'Can iksiri',f:90,n:3,c:'#e2432f',ne:'60 can verir'},hiz:{ad:'Rüzgâr iksiri',f:110,n:3,c:'#58c4c0',ne:'30 saniye hızlandırır'},golge:{ad:'Gölge iksiri',f:140,n:3,c:'#4a3f8f',ne:'45 saniye zor fark edilirsin'},sis:{ad:'Sis şişesi',f:120,n:3,c:'#cfd8dc',ne:'Atınca muhafızları 8 saniye kör eder'},
  zehir1:{ad:'Baldıran zehri',f:120,n:3,c:'#a9c43a',z:1,ne:'1. derece zehir'},zehir2:{ad:'Kurtboğan zehri',f:260,n:3,c:'#7a5bd0',z:2,ne:'2. derece zehir'},zehir3:{ad:'Engerek zehri',f:480,n:3,c:'#1f8f5a',z:3,ne:'3. derece zehir'},
  casus:{ad:'Kapüşonlu casus kıyafeti',f:0,n:1,c:'#1b2540',ne:'Giyince daha geç fark edilir, daha sessiz yürürsün'},
  yuzuk:{ad:'Zehirli yüzük',f:300,n:1,c:'#e8bd55',ne:'Kılık değiştirip huzura çıkınca kullanılır'},cevher:{ad:'Demir cevheri',f:16,n:8,c:'#7f8b93',ne:'Demircide dövülür'}};
for(const k in HERB)ITEM[k]={ad:HERB[k].ad,f:8,n:6,c:HERB[k].c,ot:1,ne:'Yayla otu'};
const TARIF={can:{m:['kantaron','kusburnu','nane'],f:60,s:0},hiz:{m:['isirgan','kekik','nane'],f:80,s:0},zehir1:{m:['baldiran','papatya','isirgan'],f:80,s:0},golge:{m:['adacayi','banotu','papatya'],f:120,s:1},sis:{m:['kekik','adacayi','isirgan'],f:110,s:1},zehir2:{m:['kurtbogan','yuksukotu','banotu'],f:200,s:2},zehir3:{m:['guzelavrat','kurtbogan','yuksukotu'],f:360,s:4}};
const GEAR={
  kilic:[null,{ad:'Paslı pala',f:0,d:20},{ad:'Yatağan',f:220,d:28},{ad:'Çelik kılıç',f:560,d:37},{ad:'Şam kılıcı',f:1150,d:48},{ad:'Sultan kılıcı',f:2300,d:62}],
  hancer:[null,{ad:'Kör hançer',f:0,d:14},{ad:'Çelik hançer',f:180,d:22},{ad:'Mücevherli hançer',f:700,d:32}],
  yay:[null,{ad:'Av yayı',f:0,d:34},{ad:'Savaş yayı',f:320,d:48},{ad:'Kemankeş yayı',f:1000,d:68}],
  zirh:[{ad:'Kumaş kaftan',f:0,d:0},{ad:'Deri zırh',f:200,d:.14},{ad:'Zincir zırh',f:560,d:.26},{ad:'Levha zırh',f:1200,d:.38},{ad:'Sipahi zırhı',f:2400,d:.5}],
  nacak:[null,{ad:'Odun baltası',f:120,d:16},{ad:'Çelik balta',f:420,d:23},{ad:'Usta baltası',f:1100,d:31}],
  cekic:[null,{ad:'Çekiç',f:140,d:12}],
  at:[null,{ad:'Doru at',f:0,d:9.5},{ad:'Kula at',f:420,d:11.5},{ad:'Yağız at',f:1000,d:13.5},{ad:'Kır Arap atı',f:2200,d:16}]};
const CASUS={coat:'#1f2a44',coat2:'#33425f',pants:'#151b2b',boots:'#24170f',belt:'#7d1f18',hat:'kapson',hatC:'#18213a',hatC2:'#22304e',pece:'#0f1526',pelerin:'#141c32',kolluk:'#4a2c16',manset:'#2a1a10',hamail:'#5a3420',etek:.24};
const BECERI={can:['Can','En yüksek canın artar'],dayan:['Dayanıklılık','Daha uzun koşar ve blok yaparsın'],guc:['Güç','Her vuruşun ağırlaşır'],zipla:['Zıplama','Daha yükseğe sıçrar, düşünce az incinirsin'],ok:['Okçuluk','Okların daha sert vurur'],kilic:['Tek elli kılıç','Kılıç ve hançer hasarı artar'],demir:['Demircilik','Daha üst kademe silah dövebilirsin'],buyu:['Büyücülük','Büyüler güçlenir, üst iksirler açılır']};
const BUYU={uyku:{ad:'Uyku',f:300,s:0,ne:'Baktığın muhafızı uyutur'},ses:{ad:'Hayalet ses',f:200,s:0,ne:'Muhafızları baktığın yere çeker'},perde:{ad:'Görünmezlik',f:900,s:3,ne:'Kısa süre kimse seni göremez'}};
const YONTEM={yemek:'Zehirli yemek',yuzuk:'Zehirli yüzük',hancer:'Hançer',kilic:'Kılıç',yay:'Ok',kement:'İpek kement',avize:'Avize',barut:'Barut',eyer:'Kesik eyer',kacir:'Diri kaçırıldı'};
const SUC={haneye:['Haneye girme',70],evsoy:['Ev soymak',150],hirsiz:['Yankesicilik',60],soygun:['Dükkân soymak',140],pahali:['Narhın üstünde satış',90],yaralama:['Yaralama',110],cinayet:['Cinayet',280]};
const ZANAAT=['Meyhane','Lokanta','Kahvehane','Fırın','Deri dükkânı','Demirci','Aktar','Kumaşçı'];
const ARSA=[{f:350,g:5},{f:750,g:11},{f:1400,g:21},{f:2600,g:40}];

/* Kıyafetler sadeleştirilmiş yorumdur */
const kahve='#4a2c16',ak='#f6f9fb',altin='#e8bd55';
const BOLUM=[
{id:'eflak',sehir:'Tırgovişte',ulke:'Eflak',yil:1462,ad:'III. Vlad',san:'Kazıklı Voyvoda',saray:'Voyvoda Sarayı',
 zarar:'17 Haziran 1462 gecesi Fatih Sultan Mehmed’in ordugâhını bastı ve padişahı öldürmeye çalıştı.',birlik:'Eflak piyadeleri ve boyar muhafızları',
 st:{duvar:'#7d7468',duvar2:'#5f574d',cati:'#6b2f22',ev:'#c9b894',evcati:'#5a3a26',zemin:'#3c5a34',yol:'#7a6448',agac:'cam',kule:'koni',hava:'sis',sema:['#0b1c2c','#33586a'],bayrak:['#c5301e',altin,'daire']},
 er:{coat:'#8a7350',coat2:'#6b5638',pants:'#d8cdb4',boots:kahve,hat:'kurk',hatC:'#2c211a',hatC2:'#3b2c22',kurkyaka:'#4b3a2c',silah:'mizrak'},elit:{coat:'#7d1f18',coat2:altin,pants:'#2b2020',hat:'kurk',hatC:'#1c1512',hatC2:'#c5301e',pul:'#8f9aa2',silah:'kilic'},
 kral:{coat:'#a3231a',coat2:altin,nokta:altin,pelerin:'#5a120d',kurkyaka:'#3b2c22',hat:'kurk',hatC:'#b32c1c',hatC2:'#c5301e',etek:.33},yuz:{sac:'uzun',sacR:'#1a100b',sakal:'biyik',sakalR:'#1a100b',ten:'#e0b48e',goz:'#3f7a4a'},zehir:1,odul:'hancer',ipucu:'Vlad’ın masasında Payitaht’tan bir mektup vardı. Mührü lale desenliydi.'},
{id:'timur',sehir:'Semerkant',ulke:'Timur Devleti',yil:1402,ad:'Emir Timur',san:'Aksak Timur',saray:'Gök Saray',
 zarar:'1402’de Ankara Savaşı’nda Yıldırım Bayezid’i esir aldı. Devlet on bir yıl kardeş kavgasıyla bölündü.',birlik:'Çağatay atlı okçuları ve savaş filleri',
 st:{duvar:'#c4a271',duvar2:'#a58453',cati:'#1f8fa0',ev:'#d2b482',evcati:'#b3925f',zemin:'#9c8a58',yol:'#c2a873',agac:'servi',kule:'kubbe',duz:1,fil:1,sema:['#101a3c','#5a5f86'],bayrak:['#1f8fa0',ak,'daire']},
 er:{coat:'#2f6f9a',coat2:altin,pants:'#8a4a2a',hat:'tarhan',hatC:'#c5301e',hatC2:'#5a3d22',silah:'kilic'},elit:{coat:'#1f8fa0',coat2:altin,pants:'#2b3345',hat:'migfer',hatC:'#b9c4ca',hatC2:'#c5301e',pul:'#b98a3c',silah:'mizrak'},
 kral:{coat:'#157a55',coat2:altin,nokta:altin,pelerin:'#1f3a6a',hat:'tarhan',hatC:altin,hatC2:'#4a3322',etek:.34},yuz:{sakal:'uzun',sakalR:'#a8a49a',sacR:'#8b8b88',ten:'#d8a577'},zehir:1,odul:'yemek',ipucu:'Bir tüccar, bizden haber satan kişinin sarayda her kapıdan geçebildiğini söyledi.'},
{id:'budin',sehir:'Budin',ulke:'Macaristan ve Lehistan',yil:1443,ad:'I. Ulászló',san:'Varnalı Ladislas',saray:'Budin Kalesi',
 zarar:'1443’teki Uzun Sefer’de ordusu Hunyadi Yanoş ile Niş ve Sofya’yı aldı, Balkanlar’ın içine yürüdü.',birlik:'Macar mızraklıları ve zırhlı şövalyeler',
 st:{duvar:'#a39b8b',duvar2:'#857d6e',cati:'#a5442c',ev:'#e0d4b8',evcati:'#96432c',zemin:'#466b3a',yol:'#8f8168',agac:'mese',kule:'koni',sema:['#0c2038','#3a6d86'],bayrak:['#c5301e',ak,'yatay']},
 er:{coat:'#b32c1c',coat2:ak,pants:'#3a4a30',hat:'celik',hatC:'#aab5bb',hatC2:0,silah:'mizrak'},elit:{coat:'#c5301e',coat2:ak,zirh:'#b9c4ca',pants:'#7f8b93',boots:'#7f8b93',kolluk:'#b9c4ca',hat:'celik',hatC:'#cfd8dc',hatC2:'#e2432f',silah:'kilic'},
 kral:{coat:'#1d3f98',coat2:altin,pelerin:'#b32c1c',kurkyaka:ak,hat:'tac',etek:.33},yuz:{sac:'uzun',sacR:'#5a3a1e',sakal:'yok',ten:'#f1c9a5',goz:'#3f6f9a',boy:.97},zehir:1,odul:'avize',ipucu:'Kalede bulduğun pusulada mürekkep, Payitaht’ın divan mürekkebiydi.'},
{id:'tebriz',sehir:'Tebriz',ulke:'Akkoyunlu',yil:1472,ad:'Uzun Hasan',san:'Akkoyunlu hükümdarı',saray:'Heşt Behişt bahçesi',
 zarar:'1472’de gönderdiği kuvvetler Tokat’ı yağmalayıp yaktı ve halkın bir kısmını esir aldı.',birlik:'Türkmen süvarileri ve zırhlı nökerler',
 st:{duvar:'#b98d5e',duvar2:'#976e43',cati:'#2a9a8f',ev:'#c9a271',evcati:'#ab8453',zemin:'#7d8a4c',yol:'#bd9f70',agac:'servi',kule:'kubbe',duz:1,sema:['#1a1838','#6a5a80'],bayrak:[ak,'#16317f','daire']},
 er:{coat:'#ede3cc',coat2:'#157f86',pants:'#a8551b',hat:'sarik',hatC:ak,hatC2:'#dfe7ea',silah:'kilic'},elit:{coat:'#16317f',coat2:ak,pants:'#4a2c16',hat:'migfer',hatC:'#cfd8dc',hatC2:ak,pul:'#cfd8dc',silah:'mizrak'},
 kral:{coat:'#6a2a7a',coat2:altin,nokta:altin,pelerin:'#157f86',hat:'sarik',hatC:ak,hatC2:altin,etek:.33},yuz:{sakal:'kisa',boy:1.09,ten:'#d8a577'},zehir:1,odul:'eyer',ipucu:'Uzun Hasan’ın elçisi, bilgiyi yazan elin çok düzgün hat yazdığını anlattı.'},
{id:'kahire',sehir:'Kahire',ulke:'Memlük Sultanlığı',yil:1485,ad:'Sultan Kayıtbay',san:'Memlük sultanı',saray:'Kahire Kalesi',
 zarar:'1485’te başlayan altı yıllık Çukurova savaşlarında Osmanlı ordularını birkaç kez geri püskürttü.',birlik:'Zırhlı Memlük askerleri',
 st:{duvar:'#d0b483',duvar2:'#b09462',cati:'#c9a86c',ev:'#dcc597',evcati:'#bfa371',zemin:'#cbb07a',yol:'#ddc897',agac:'hurma',kule:'kubbe',duz:1,sema:['#151a40','#7a6488'],bayrak:[altin,'#c5301e','daire']},
 er:{coat:'#e2b93b',coat2:'#c5301e',pants:'#c5301e',hat:'sarik',hatC:ak,hatC2:'#e9efe8',silah:'mizrak'},elit:{coat:'#c5301e',coat2:altin,pants:'#e2b93b',hat:'migfer',hatC:'#cfd8dc',hatC2:altin,pul:'#aab5bb',zirh2:altin,silah:'kilic'},
 kral:{coat:'#157a55',coat2:altin,nokta:altin,hat:'sarik',hatC:ak,hatC2:'#f6f9fb',pelerin:'#0f3f33',etek:.35},yuz:{sakal:'uzun',sakalR:'#c9c5ba',ten:'#c98f68'},zehir:2,odul:'yay',ipucu:'Kahire’deki bir köle, casusun demirle ve deriyle hiç işi olmadığını duymuş.'},
{id:'madrid',sehir:'Madrid',ulke:'İspanya',yil:1571,ad:'II. Felipe',san:'İspanya kralı',saray:'Alcázar',
 zarar:'7 Ekim 1571’de İnebahtı’da Kutsal İttifak donanmasının başındaydı. Osmanlı donanması yandı.',birlik:'Tercio mızraklıları ve tüfekçileri',
 st:{duvar:'#b89b7c',duvar2:'#967a5d',cati:'#5d6470',ev:'#e6d6b8',evcati:'#b0563a',zemin:'#8f8a4e',yol:'#c0a884',agac:'mese',kule:'siv',sema:['#14183a','#80597a'],bayrak:[ak,'#c5301e','hac']},
 er:{coat:'#e2b93b',coat2:'#c5301e',serit:'#c5301e',pants:'#c5301e',hat:'morion',hatC:'#aab5bb',hatC2:'#c5301e',yaka:ak,silah:'mizrak'},elit:{coat:'#2a2a33',coat2:'#c5301e',zirh:'#8f9aa2',pants:'#c5301e',hat:'morion',hatC:'#cfd8dc',hatC2:'#e2432f',yaka:ak,silah:'mec'},
 kral:{coat:'#17171d',coat2:'#2a2a33',pants:'#17171d',hat:'takke',hatC:'#17171d',yaka:ak,pelerin:'#101015',etek:.24,dugme:altin},yuz:{sakal:'kisa',sakalR:'#8a5a30',sacR:'#7d5a34',ten:'#f1c9a5',goz:'#3f6f9a'},zehir:2,odul:'yuzuk',ipucu:'Madrid’e giden raporlar her zaman divan toplantısının ertesi günü yola çıkıyormuş.'},
{id:'venedik',sehir:'Venedik',ulke:'Venedik Cumhuriyeti',yil:1571,ad:'I. Alvise Mocenigo',san:'Venedik Dükü',saray:'Dukalık Sarayı',
 zarar:'İnebahtı’da en çok gemiyi Venedik verdi ve Osmanlı donanmasının büyük kısmı kaybedildi.',birlik:'Teberli saray muhafızları ve tersane askerleri',
 st:{duvar:'#d8b8a4',duvar2:'#b98f7c',cati:'#a65d42',ev:'#d98f6e',evcati:'#9a4b34',zemin:'#8d8a80',yol:'#cdc4b4',agac:'direk',kule:'kubbe',su:1,sema:['#0c2146','#3f7f9a'],bayrak:['#b3201a',altin,'daire']},
 er:{coat:'#16317f',coat2:altin,serit:'#c5301e',pants:'#c5301e',hat:'morion',hatC:'#cfd8dc',hatC2:altin,silah:'balta'},elit:{coat:'#b3201a',coat2:altin,zirh:'#b9c4ca',pants:'#16317f',hat:'morion',hatC:altin,hatC2:'#e2432f',silah:'mec'},
 kral:{coat:altin,coat2:'#b3201a',nokta:'#b3201a',pelerin:'#f0e6d0',kurkyaka:ak,hat:'corno',hatC:altin,hatC2:'#b3201a',etek:.36},yuz:{sakal:'uzun',sakalR:'#e4e6e0',ten:'#f1c9a5'},zehir:2,odul:'yemek',ipucu:'Dükün defterinde bir ödeme vardı: “Kaleme, iki yüz duka.”'},
{id:'isfahan',sehir:'İsfahan',ulke:'Safevi Devleti',yil:1603,ad:'I. Abbas',san:'Büyük Şah Abbas',saray:'Âli Kapu',
 zarar:'1603’te Tebriz’i geri aldı, 1624’te Bağdat’ı da ele geçirdi.',birlik:'Kızılbaş savaşçıları ve gulam tüfekçileri',
 st:{duvar:'#cfa873',duvar2:'#ad8650',cati:'#1f7fb0',ev:'#d9ba86',evcati:'#ba9762',zemin:'#8f9150',yol:'#d2b684',agac:'servi',kule:'kubbe',duz:1,sema:['#0f1c44','#4f6f9a'],bayrak:['#157a55',altin,'daire']},
 er:{coat:'#c5301e',coat2:altin,pants:'#1f7fb0',hat:'taj',hatC:ak,hatC2:altin,silah:'kilic'},elit:{coat:'#1f7fb0',coat2:altin,pants:'#c5301e',hat:'taj',hatC:'#e2b93b',hatC2:'#c5301e',capraz:altin,silah:'tufek'},
 kral:{coat:'#d9702e',coat2:altin,nokta:ak,pelerin:'#157a55',hat:'taj',hatC:'#157a55',hatC2:altin,etek:.33},yuz:{sakal:'pala',ten:'#dca57c'},zehir:2,odul:'avize',ipucu:'Şahın kâğıtlarında, çift taraflı casusun iksirden anlamadığı yazıyordu.'},
{id:'viyana',sehir:'Viyana',ulke:'Avusturya',yil:1683,ad:'I. Leopold',san:'Kutsal Roma imparatoru',saray:'Hofburg',
 zarar:'1683 bozgunundan sonra Kutsal İttifak’ı kurdu. Budin ve Macaristan elden çıktı.',birlik:'Zırhlı süvariler ve gri ceketli tüfekçiler',
 st:{duvar:'#bdb5a2',duvar2:'#99917e',cati:'#4f7f74',ev:'#eadfb8',evcati:'#7f4030',zemin:'#4b6e40',yol:'#a59c88',agac:'mese',kule:'sogan',hava:'yagmur',sema:['#10202c','#48606c'],bayrak:[altin,'#17171d','daire']},
 er:{coat:'#c3c7c4',coat2:'#c5301e',pants:'#c3c7c4',manset:'#c5301e',hat:'uckose',hatC:'#17171d',hatC2:ak,capraz:'#8a6238',dugme:altin,silah:'tufek'},elit:{coat:'#a88a5a',coat2:kahve,zirh:'#2f363c',pants:'#a88a5a',hat:'celik',hatC:'#3b4349',hatC2:0,silah:'kilic'},
 kral:{coat:'#c5301e',coat2:altin,dugme:altin,pelerin:'#7d1f18',yaka:ak,hat:'peruk',hatC:'#3a2415',etek:.3},yuz:{sakal:'biyik',ten:'#f1c9a5',yuz:.9,burun:1.4},zehir:3,odul:'barut',ipucu:'Viyana’da ele geçen mektup “Padişahın sözünü ben yazarım” diye övünüyordu.'},
{id:'varsova',sehir:'Varşova',ulke:'Lehistan',yil:1683,ad:'III. Jan Sobieski',san:'Lehistan kralı',saray:'Wilanów Sarayı',
 zarar:'12 Eylül 1683’te Viyana’ya yetişti ve kanatlı süvarileriyle kuşatmayı kırdı.',birlik:'Kanatlı süvariler ve Leh piyadeleri',
 st:{duvar:'#cfc4a4',duvar2:'#ab9f80',cati:'#8a3f2c',ev:'#e3cf9a',evcati:'#7a4530',zemin:'#5a7a40',yol:'#a8987a',agac:'hus',kule:'sogan',sema:['#122444','#5a7f98'],bayrak:[ak,'#c5301e','yatay']},
 er:{coat:'#2f5f9a',coat2:'#c5301e',pants:'#c5301e',hat:'kurk',hatC:'#7d1f18',hatC2:'#c5301e',capraz:ak,silah:'tufek'},elit:{coat:'#b3201a',coat2:altin,zirh:'#cfd8dc',kanat:1,pants:'#b3201a',hat:'celik',hatC:'#cfd8dc',hatC2:altin,silah:'mizrak'},
 kral:{coat:'#b3201a',coat2:altin,dugme:altin,pelerin:'#16317f',kurkyaka:'#7d5a34',hat:'kurk',hatC:'#5a3d22',hatC2:'#b3201a',etek:.33},yuz:{sakal:'pala',en:1.25,ten:'#f1c9a5'},zehir:3,odul:'kement',ipucu:'Leh elçisi, casusun sarayda kalemi elinden bırakmayan biri olduğunu ağzından kaçırdı.'},
{id:'moskova',sehir:'Moskova',ulke:'Rusya',yil:1696,ad:'I. Petro',san:'Deli Petro',saray:'Kremlin',
 zarar:'1696’da Azak Kalesi’ni aldı ve Rusya’ya Karadeniz’in yolunu açtı.',birlik:'Yeşil ceketli Preobrajenski alayı ve streltsiler',
 st:{duvar:'#a8432f',duvar2:'#823021',cati:'#2f7a5a',ev:'#8a6238',evcati:'#e4edf0',zemin:'#dfe9ec',yol:'#b9c4c6',agac:'karli',kule:'sogan',hava:'kar',sema:['#13243c','#6f8fa6'],bayrak:[ak,'#1d3f98','uc','#c5301e']},
 er:{coat:'#b3201a',coat2:altin,serit:0,pants:'#4a2c16',hat:'sivri',hatC:'#b3201a',hatC2:'#4a3322',etek:.32,silah:'balta'},elit:{coat:'#1f5a3a',coat2:'#c5301e',manset:'#c5301e',pants:'#1f5a3a',hat:'uckose',hatC:'#17171d',hatC2:ak,capraz:'#8a6238',dugme:altin,silah:'tufek'},
 kral:{coat:'#1f5a3a',coat2:'#c5301e',manset:'#c5301e',dugme:altin,pants:'#1f5a3a',yaka:ak,hat:0,etek:.28},yuz:{boy:1.14,en:.9,sac:'uzun',sacR:'#24160e',sakal:'biyik',ten:'#f1c9a5'},zehir:3,odul:'hancer',ipucu:'Petro’nun kâtibi, “Payitaht’taki meslektaşım” diye söz etti ondan.'},
{id:'meshed',sehir:'Meşhed',ulke:'İran',yil:1733,ad:'Nadir Han',san:'Sonraki Nadir Şah',saray:'Çahar Bağ köşkü',
 zarar:'Ekim 1733’te Kerkük yakınında Osmanlı ordusunu yendi. Topal Osman Paşa savaşta öldü.',birlik:'Nadir’in külahlı tüfekçileri',
 st:{duvar:'#c99c68',duvar2:'#a57a49',cati:'#d9b23f',ev:'#d3ac78',evcati:'#b48b58',zemin:'#a89a5c',yol:'#cfb081',agac:'servi',kule:'kubbe',duz:1,sema:['#201640','#8a5f70'],bayrak:['#c5301e',altin,'daire']},
 er:{coat:'#2f7a6a',coat2:altin,pants:'#c5301e',hat:'nadir',hatC:'#c5301e',hatC2:ak,capraz:kahve,silah:'tufek'},elit:{coat:'#16317f',coat2:altin,zirh:'#aab5bb',pants:'#4a2c16',hat:'nadir',hatC:'#17171d',hatC2:altin,silah:'kilic'},
 kral:{coat:'#b3201a',coat2:altin,nokta:altin,pelerin:'#16317f',hat:'nadir',hatC:'#b3201a',hatC2:altin,etek:.34},yuz:{sakal:'uzun',sakalR:'#17100c',ten:'#c98f68',en:1.15},zehir:3,odul:'yay',ipucu:'Nadir’in çadırında, üzerinde kalem ve divit damgası olan bir kese vardı.'},
{id:'petersburg',sehir:'Petersburg',ulke:'Rusya',yil:1768,ad:'II. Katerina',san:'Rus çariçesi',saray:'Kışlık Saray',
 zarar:'1768’de başlayan savaşta Çeşme’de donanmayı yaktı, Küçük Kaynarca ile Kırım’ı kopardı.',birlik:'Saray muhafız alayları ve humbaracılar',
 st:{duvar:'#8fb0a4',duvar2:'#6d8f84',cati:'#e8bd55',ev:'#e2cf9a',evcati:'#dfe9ec',zemin:'#e6eef1',yol:'#c3ced1',agac:'karli',kule:'siv',hava:'kar',sema:['#101f3f','#6a86ac'],bayrak:[ak,'#1d3f98','uc','#c5301e']},
 er:{coat:'#1f5a3a',coat2:'#c5301e',manset:'#c5301e',pants:ak,hat:'uckose',hatC:'#17171d',hatC2:altin,capraz:ak,dugme:altin,silah:'tufek'},elit:{coat:'#1f5a3a',coat2:'#c5301e',manset:altin,pants:ak,hat:'mitre',hatC:altin,hatC2:'#c5301e',capraz:ak,capraz2:1,silah:'kilic'},
 kral:{coat:'#d8dfe6',coat2:'#16317f',capraz:'#3f7fc4',pelerin:altin,kurkyaka:ak,hat:'tac',etek:.55,pants:ak},yuz:{sac:'topuz',sacR:'#dcd6c8',sakal:'yok',sakalR:'#6b4a2c',ten:'#f6d6b8',goz:'#3f6f9a',boy:.95},zehir:3,odul:'yuzuk',ipucu:'Çariçenin arşivinde casusun imzası vardı: küçük bir kalem çizimi.'},
{id:'misir',sehir:'Kahire',ulke:'Fransız işgali',yil:1798,ad:'Napolyon Bonapart',san:'Mısır ordusu komutanı',saray:'Elfi Bey Konağı',
 zarar:'Temmuz 1798’de Mısır’ı işgal etti ve Kahire’ye girdi.',birlik:'Mavi ceketli Fransız piyadeleri',
 st:{duvar:'#d6bb8a',duvar2:'#b39867',cati:'#cfae72',ev:'#e2cda0',evcati:'#c4a876',zemin:'#d2b880',yol:'#e2cfa0',agac:'hurma',kule:'dis',duz:1,sema:['#18204a','#8a6f80'],bayrak:['#1d3f98',ak,'uc','#c5301e']},
 er:{coat:'#1d3f98',coat2:ak,manset:'#c5301e',pants:ak,hat:'ikikose',hatC:'#17171d',hatC2:'#c5301e',capraz:ak,capraz2:1,silah:'tufek'},elit:{coat:'#1d3f98',coat2:'#c5301e',manset:altin,pants:'#c3a56a',hat:'ikikose',hatC:'#17171d',hatC2:altin,zirh:altin,silah:'kilic'},
 kral:{coat:'#1d3f98',coat2:altin,manset:'#c5301e',dugme:altin,pants:ak,capraz:altin,hat:'ikikose',hatC:'#17171d',hatC2:altin,etek:.24},yuz:{boy:.95,sac:'uzun',sacR:'#3a2415',sakal:'yok',ten:'#f1c9a5',goz:'#5a7f9a'},zehir:3,odul:'barut',ipucu:'Son mektup elinde: “Divan kâtibi emirlerinizi bekliyor.”'}];
/* bulunabilecek hain: sarayda beş şüpheli */
const SUPHELI=['Demirci Bekir','Aktar büyücü Mürüvet','Derici Yakup','Divan kâtibi Safi','Atçı Rüstem'],HAIN=3;
