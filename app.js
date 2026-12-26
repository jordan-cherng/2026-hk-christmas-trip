const ITINERARY_DATA = {
  trip_name: "2026 香港聖誕 4 天 3 夜美食與健行之旅",
  dates: "2026-12-24 to 2026-12-27",
  base_hotel: {
    name: "香港JW萬豪酒店 (JW Marriott Hotel Hong Kong)",
    address: "金鐘道88號太古廣場 (Pacific Place, 88 Queensway, Admiralty)",
    mrt_station: "金鐘站 (Admiralty Station)",
    check_in: "2026-12-24 15:00",
    check_out: "2026-12-27 12:00",
    booking_ref: "53,534 Points (Larger Guest room, 2 Double)"
  },
  flights: {
    departure: {
      airline: "香港航空 (Hong Kong Airlines)",
      flight_no: "HX 263",
      from: "TPE 16:30",
      to: "HKG 18:40",
      date: "2026-12-24"
    },
    return: {
      airline: "香港航空 (Hong Kong Airlines)",
      flight_no: "HX 260",
      from: "HKG 16:30",
      to: "TPE 18:20",
      date: "2026-12-27"
    }
  },
  days: [
    {
      day: 1,
      date: "12/24 (四)",
      fullDate: "2026-12-24",
      subtitle: "平安夜抵港",
      theme: "平安夜抵港 · 上環炭火串燒與蘇豪節慶夜色",
      weather: "15°C – 20°C 乾爽微涼",
      items: [
        {
          time: "16:30–18:40",
          title: "航班 TPE ➔ HKG (HX 263)",
          category: "交通",
          catClass: "transit",
          details: "搭乘香港航空 HX 263 抵達赤鱲角國際機場，預計辦理入境及提領行李出關約 19:30。"
        },
        {
          time: "19:30–20:15",
          title: "機場快綫 ➔ 金鐘 JW萬豪酒店",
          category: "交通/住宿",
          catClass: "hotel",
          mapId: "man-ho",
          details: "搭乘機場快綫至香港站（約 24 分鐘），轉乘港鐵一站或計程車至金鐘太古廣場 JW 萬豪酒店辦理 Check-in。"
        },
        {
          time: "20:45–22:30",
          title: "晚餐：Yardbird（上環）（已確認訂位）",
          category: "米其林美食",
          catClass: "food",
          mapId: "yardbird",
          confirmedRef: "Tock 已確認 · 20:45",
          details: "米其林一星現代日式串燒（已透過 Tock 完成 20:45 預約並收到確認信；桌位保留 15 分鐘、用餐時間 90 分鐘）。必點：本地三黃雞炭火串燒、炸雞天婦羅 (KFC)、甜玉米天婦羅、特調調酒。"
        },
        {
          time: "22:30–23:30",
          title: "漫步上環／蘇豪區夜景",
          category: "散步",
          catClass: "culture",
          mapId: "tai-kwun",
          details: "沿荷李活道與蘇豪區感受平安夜街區節慶燈飾氛圍，隨後搭乘雙層叮叮車或計程車返抵金鐘飯店。"
        }
      ]
    },
    {
      day: 2,
      date: "12/25 (五)",
      fullDate: "2026-12-25",
      subtitle: "聖誕老香港",
      theme: "懷舊茶室 · 中上環古蹟、不走回頭路採買與金殿星級晚宴",
      weather: "15°C – 20°C 適合步行",
      items: [
        {
          time: "08:30–10:30",
          title: "早茶：蓮香樓（上環東寧大廈新址）",
          category: "百年茶樓",
          catClass: "culture",
          mapId: "lin-heung-lau",
          details: "2026 年 5 月遷至上環德輔道中 249–253 號東寧大廈地下及 1–2 樓（港鐵上環站 B 出口旁，營業 06:00–22:30；切勿前往威靈頓街舊址）。體驗傳統手推點心車、茶盅與大水煲，必嚐豬潤燒賣、蝦餃、馬拉糕與沙翁。"
        },
        {
          time: "10:30–11:30",
          title: "採買 1：上環【安記海味總店】",
          category: "伴手禮採買",
          catClass: "shopping",
          mapId: "on-kee",
          details: "自蓮香樓過馬路步行 1 分鐘即達急庇利街 8 號總店（上環站 A2 出口，營業 09:00–18:00）。若買罐頭鮑魚／禮盒較重，可直接由上環站搭港島綫 2 站（4 分鐘）先回金鐘 JW 萬豪卸貨再輕裝出門；若買輕便乾貨（元貝、花菇、即食鮑魚零食）則直接往荷李活道順走。"
        },
        {
          time: "11:30–13:30",
          title: "摩羅上街 ➔ 文武廟 ➔ 荷李活道 ➔ 大館 (Tai Kwun)",
          category: "歷史文化",
          catClass: "culture",
          mapId: "tai-kwun",
          details: "改為「由西往東（上環 ➔ 中環）」順向漫步不走回頭路：逛摩羅上街古董街與香火鼎盛的【文武廟】，沿荷李活道（可順遊 PMQ 元創方）走至前中區警署與域多利監獄活化古蹟群【大館】，再搭中環半山扶手電梯下行至士丹利街。"
        },
        {
          time: "13:30–14:45",
          title: "午餐：一樂燒鵝／鏞記（或蘇豪咖啡＋蛋撻輕食）",
          category: "美食",
          catClass: "food",
          mapId: "yat-lok",
          details: "自大館步行 4 分鐘即達，下午無休全天營業；順延至 13:30 後錯峰用餐避開排隊人龍。若早茶仍飽，可共點半隻脆皮燒鵝嚐鮮，或改在大館／士丹頓街 Bakehouse 買蛋撻配咖啡，留胃口給 18:00 萬豪金殿晚宴。"
        },
        {
          time: "14:45–16:45",
          title: "採買 2 & 3：中環 ifc【帝苑蝴蝶酥】➔ 銅鑼灣【友和 YOHO 取 InBody H30】",
          category: "購物取貨",
          catClass: "shopping",
          mapId: "yoho-cwb",
          details: "走中環室內行人天橋直達 ifc mall 1F Kiosk LA7【帝苑餅店取預購蝴蝶酥】➔ 港鐵中環站搭港島綫 3 站（約 7 分鐘）至銅鑼灣站 E 出口 ➔ 恆隆中心 9F【友和 YOHO 自取 InBody Dial H30NWi】（營業 12:00–20:00，務必攜帶原刷卡實體信用卡核對）。"
        },
        {
          time: "16:45–17:45",
          title: "回 JW 萬豪酒店卸貨休息 ➔ 香港公園漫步",
          category: "休閒",
          catClass: "hike",
          mapId: "hk-park",
          details: "自銅鑼灣站搭港鐵 2 站（約 4 分鐘）直回金鐘站，經太古廣場通道將 InBody 與伴手禮重物放回房間（當晚可先開箱驗機），就近漫步飯店後方尤德觀鳥園、流水溫室，回房更衣整備。"
        },
        {
          time: "18:00–20:30",
          title: "晚餐：萬豪金殿（已確認訂位）",
          category: "米其林美食",
          catClass: "food",
          mapId: "man-ho",
          confirmedRef: "HKGDT-5MK4AFPMWE7E",
          details: "JW 萬豪酒店 3 樓米其林一星粵菜，4 位用餐（預訂號：HKGDT-5MK4AFPMWE7E），飯店電梯直達。"
        }
      ]
    },
    {
      day: 3,
      date: "12/26 (六)",
      fullDate: "2026-12-26",
      subtitle: "書香與維港",
      theme: "寶雲道半山晨走 · 旺角倫敦大酒樓、界限書店與天星小輪夜景火鍋",
      weather: "14°C – 19°C 半山林蔭與維港海風",
      items: [
        {
          time: "08:30–10:30",
          title: "晨間健行：半山【寶雲道健身徑】",
          category: "自然運動",
          catClass: "hike",
          mapId: "bowen-road",
          details: "自金鐘 JW 萬豪酒店後方出發，全程約 3km 林蔭平坦無階梯，輕鬆俯瞰灣仔與中環摩天天際線。"
        },
        {
          time: "11:30–13:00",
          title: "午茶：旺角【倫敦大酒樓】",
          category: "老字號飲茶",
          catClass: "food",
          mapId: "london-rest",
          details: "金鐘站搭荃灣綫 4 站（9 分鐘免轉車）直達旺角站 E2 出口，步行 2 分鐘至彌敦道 612 號好望角大廈（3F 自行找位併桌、4F 取號）。體驗近 50 年傳統點心推車與龍鳳大禮堂，必嚐限量原個椰皇燕窩燉鮮奶、錦鹵雲吞與蝦米煎腸粉。"
        },
        {
          time: "13:00–14:30",
          title: "獨立書店：旺角【界限書店 Boundary Bookstore】",
          category: "文化書香",
          catClass: "culture",
          mapId: "boundary-books",
          details: "自倫敦大酒樓沿彌敦道往北步行 3–4 分鐘（約 250m）至亞皆老街 16 號旺角商業大廈 20 樓 A 室（匯豐銀行旁，週六 13:00–22:00 營業）。入選 Dua Lipa Service95 推薦全球獨立書店，飽覽香港在地選書與城市風景。"
        },
        {
          time: "14:45–18:00",
          title: "返回金鐘 JW 萬豪酒店午休充電",
          category: "休閒整備",
          catClass: "hotel",
          mapId: "man-ho",
          details: "由旺角站搭荃灣綫 4 站（9 分鐘）直回金鐘站，回房放下書籍戰利品並悠閒午休充電。"
        },
        {
          time: "18:15–19:50",
          title: "尖沙咀海濱夜景 ➔【天星小輪】夜渡維港至中環",
          category: "維港夜景",
          catClass: "culture",
          mapId: "star-ferry",
          details: "18:15 金鐘站搭荃灣綫 1 站（3 分鐘）至尖沙咀站 L6／E 出口，漫步鐘樓與海濱長廊正面飽覽港島聖誕燈海 ➔ 最晚 19:25–19:30 自尖沙咀天星碼頭刷卡／八達通搭「上層甲板 Upper Deck（HK$6.5）」正面駛向中環 7 號碼頭（航程 9 分鐘；勿等 20:00 幻彩詠香江）➔ 下船免走地面，直上二樓行人空橋穿過 ifc 與交易廣場約 10–12 分鐘直通太子大廈。"
        },
        {
          time: "20:00–22:30",
          title: "晚餐：珍姐海鮮火鍋飯店（BIG JJ Seafood）（已確認訂位）",
          category: "人氣火鍋",
          catClass: "food",
          mapId: "big-jj",
          confirmedRef: "inline 已確認 · 20:00（已預訂蜆煲&封門柳）",
          details: "中環遮打道 10 號太子大廈地庫人氣打邊爐（已完成 inline 20:00 4 位訂位並收到確認信，已綁定信用卡訂金 HKD 2,000；留枱 10 分鐘、用餐限時 150 分鐘）。已預訂：招牌胡椒豬骨蜆煲、鮮切本地黃牛（封門柳）；餐後由室內通道進中環站搭 1 站回金鐘。"
        }
      ]
    },
    {
      day: 4,
      date: "12/27 (日)",
      fullDate: "2026-12-27",
      subtitle: "叮叮與賦歸",
      theme: "睡到自然醒 · 香港站先託運行李 ➔ 叮叮車穿北角春秧街＆在地午餐賦歸",
      weather: "15°C – 20°C 悠閒返程",
      items: [
        {
          time: "09:30–10:30",
          title: "睡到自然醒 ➔ JW 萬豪退房 & 香港站預辦登機託運行李",
          category: "住宿/託運",
          catClass: "hotel",
          mapId: "hk-station",
          details: "昨晚火鍋太飽，早上放棄早茶睡飽再出發（六安居留待下次旅行）！退房後搭計程車（約 5 分鐘，約 HK$35）或港鐵 1 站至中環「香港站」辦理香港航空免費市區預辦登機與行李託運（06:00–19:00；進預辦閘口刷哪張八達通／感應信用卡，下午進機場快綫月台務必刷同一張卡，即不會重複扣款）。"
        },
        {
          time: "10:30–11:45",
          title: "雙層叮叮車慢遊港島 ➔ 穿過北角【春秧街】露天市場",
          category: "市井老街",
          catClass: "culture",
          mapId: "chun-yeung",
          details: "託運後兩手空空，由香港站步行至德輔道中（畢打街電車站）搭東行電車。★必看秘訣：務必挑車頭寫著「北角 North Point」總站的叮叮車（勿搭往筲箕灣），只有以北角為總站的電車才會轉進春秧街，坐上層第一排體驗電車貼著菜販穿過露天市場的奇景（車程約 35–40 分鐘）。"
        },
        {
          time: "11:45–13:15",
          title: "午餐：北角春秧街周邊地道美食（清爽不膩 3 選 1）",
          category: "在地午餐",
          catClass: "food",
          mapId: "north-point-food",
          details: "週日營業的北角街坊名店：1.【麥記美食】（堡壘街 21–23 號，步行 3 分鐘，11:00 開）：米其林推介現煎生煎包、鍋貼與雲吞擔擔麵，份量彈性不撐肚；2.【正九清湯腩】（書局街 12 號春秧街口）：清爽解膩清湯牛腩河；3.【北角鳳城酒家】（渣華道 62–68 號）：順德蝦多士、焗西米布甸。飯後順買英皇道 492 號【利強記雞蛋仔】。"
        },
        {
          time: "13:20–14:30",
          title: "北角站搭港鐵回香港站 ➔ 機場快綫赴赤鱲角機場",
          category: "交通",
          catClass: "transit",
          mapId: "hk-station",
          details: "回程改由「港鐵北角站」搭港島綫 6 站直達中環站（車程僅 12 分鐘），走連通道回香港站刷同一張卡進機場快綫月台，車程約 24 分鐘直達香港國際機場。"
        },
        {
          time: "16:30–18:20",
          title: "航班 HKG ➔ TPE (HX 260)",
          category: "交通",
          catClass: "transit",
          details: "搭乘香港航空 HX 260 輕鬆返抵桃園國際機場。"
        }
      ]
    }
  ]
};

const MAP_LOCATIONS = [
  // 紅色：已定與重點名店 (red)
  {
    id: "yardbird",
    name: "Yardbird（上環）",
    layer: "red",
    layerLabel: "已確認訂位 · Day 1 晚餐",
    symbol: "串",
    lat: 22.2869,
    lng: 114.1488,
    desc: "上環永樂街 154-158 號地下｜12/24 20:45 Tock 已確認訂位（保留 15 分鐘），米其林一星炭火雞串燒",
    query: "Yardbird+154-158+Wing+Lok+Street+Sheung+Wan+Hong+Kong"
  },
  {
    id: "man-ho",
    name: "萬豪金殿 & 香港JW萬豪酒店",
    layer: "red",
    layerLabel: "已確認訂位 · 大本營飯店",
    symbol: "★",
    lat: 22.2775,
    lng: 114.1662,
    desc: "金鐘道 88 號太古廣場 3 樓｜12/25 18:00 聖誕晚宴（預訂號：HKGDT-5MK4AFPMWE7E）",
    query: "JW+Marriott+Hotel+Hong+Kong+Pacific+Place"
  },
  {
    id: "big-jj",
    name: "珍姐海鮮火鍋飯店 (BIG JJ)",
    layer: "red",
    layerLabel: "已確認訂位 · Day 3 20:00",
    symbol: "鍋",
    lat: 22.2815,
    lng: 114.1592,
    desc: "中環遮打道 10 號太子大廈地庫｜12/26 20:00 4 位 inline 已確認（中環 7 號碼頭下船走天橋 10 分鐘直達）",
    query: "Big+JJ+Seafood+Hotpot+Prince's+Building+Central+Hong+Kong"
  },
  {
    id: "london-rest",
    name: "倫敦大酒樓（旺角）",
    layer: "red",
    layerLabel: "老字號推車飲茶 · Day 3 午茶",
    symbol: "倫",
    lat: 22.3177,
    lng: 114.1696,
    desc: "旺角彌敦道 612 號好望角大廈（旺角站 E2 出口）｜傳統推車飲茶，必點限量原個椰皇燕窩燉鮮奶、錦鹵雲吞",
    query: "London+Restaurant+612+Nathan+Road+Mong+Kok+Hong+Kong"
  },
  {
    id: "yat-lok",
    name: "一樂燒鵝 ／ 鏞記酒家",
    layer: "red",
    layerLabel: "重點名店 · Day 2 午餐",
    symbol: "鵝",
    lat: 22.2825,
    lng: 114.1552,
    desc: "中環士丹利街／威靈頓街｜下午無休全天營業，米其林脆皮燒鵝與蜜汁叉燒",
    query: "Yat+Lok+Restaurant+Stanley+Street+Central+Hong+Kong"
  },
  {
    id: "north-point-food",
    name: "北角午餐：麥記美食 ／ 正九清湯腩 ／ 鳳城酒家",
    layer: "red",
    layerLabel: "北角街坊名店 · Day 4 午餐",
    symbol: "北",
    lat: 22.2908,
    lng: 114.1995,
    desc: "北角堡壘街 21-23 號（春秧街步行 3 分鐘）｜米其林推介生煎包＆擔擔麵、清湯牛腩與利強記雞蛋仔（週日皆營業）",
    query: "Mak+Kee+21-23+Fort+Street+North+Point+Hong+Kong"
  },

  // 藍色：文化老街與市集景觀 (blue)
  {
    id: "lin-heung-lau",
    name: "蓮香樓（上環東寧大廈新址）",
    layer: "blue",
    layerLabel: "百年茶樓 · Day 2 早茶",
    symbol: "茶",
    lat: 22.2867,
    lng: 114.1518,
    desc: "上環德輔道中 249-253 號東寧大廈（上環站 B 出口）｜2026 搬遷新址，手推點心車早茶；斜對面步行 1 分鐘即達安記海味",
    query: "Lin+Heung+Lau+Tung+Ning+Building+249-253+Des+Voeux+Road+Central+Sheung+Wan+Hong+Kong"
  },
  {
    id: "hk-station",
    name: "香港站（市區預辦登機 & 機場快綫）",
    layer: "blue",
    layerLabel: "預辦登機託運 · Day 4 上午",
    symbol: "機",
    lat: 22.2849,
    lng: 114.1581,
    desc: "中環港景街香港站｜香港航空 06:00–19:00 免費市區預辦登機託運行李，託運後步行至德輔道中搭「北角」總站叮叮車",
    query: "Hong+Kong+Station+In-town+Check-in+Central+Hong+Kong"
  },
  {
    id: "boundary-books",
    name: "界限書店 Boundary Bookstore",
    layer: "blue",
    layerLabel: "獨立書店 · Day 3 下午",
    symbol: "書",
    lat: 22.3193,
    lng: 114.1694,
    desc: "旺角亞皆老街 16 號旺角商業大廈 20 樓 A 室｜倫敦大酒樓步行 3 分鐘，週五至日 13:00–22:00 營業",
    query: "Boundary+Bookstore+Mongkok+Commercial+Centre+16+Argyle+Street+Mong+Kok+Hong+Kong"
  },
  {
    id: "star-ferry",
    name: "尖沙咀天星碼頭（夜渡維港至中環）",
    layer: "blue",
    layerLabel: "維港夜景 · Day 3 傍晚",
    symbol: "船",
    lat: 22.2938,
    lng: 114.1688,
    desc: "尖沙咀海濱鐘樓旁｜19:25 前搭天星小輪上層甲板（HK$6.5）約 9 分鐘至中環 7 號碼頭，走天橋 10 分鐘直通太子大廈珍姐火鍋",
    query: "Tsim+Sha+Tsui+Star+Ferry+Pier+Hong+Kong"
  },
  {
    id: "tai-kwun",
    name: "大館 Tai Kwun & 半山扶手電梯",
    layer: "blue",
    layerLabel: "文化古蹟 · Day 2 午間順走",
    symbol: "館",
    lat: 22.2814,
    lng: 114.1541,
    desc: "中環荷李活道 10 號｜自上環文武廟順走過來，探索活化古蹟群後搭扶手電梯下行至士丹利街",
    query: "Tai+Kwun+10+Hollywood+Road+Central+Hong+Kong"
  },
  {
    id: "pmq",
    name: "PMQ 元創方",
    layer: "blue",
    layerLabel: "文創聚落 · Day 2 順遊",
    symbol: "藝",
    lat: 22.2834,
    lng: 114.1518,
    desc: "中環鴨巴甸街 35 號｜荷李活道與文武廟之間，本地設計選物空間",
    query: "PMQ+35+Aberdeen+Street+Central+Hong+Kong"
  },
  {
    id: "man-mo",
    name: "上環文武廟 & 摩羅上街",
    layer: "blue",
    layerLabel: "歷史老街 · Day 2 上午",
    symbol: "廟",
    lat: 22.2840,
    lng: 114.1502,
    desc: "上環荷李活道 124-126 號｜盤香繚繞百年古廟與古董老街散步",
    query: "Man+Mo+Temple+Hollywood+Road+Sheung+Wan+Hong+Kong"
  },
  {
    id: "chun-yeung",
    name: "北角春秧街露天市場",
    layer: "blue",
    layerLabel: "市井老街 · Day 4 叮叮總站",
    symbol: "叮",
    lat: 22.2916,
    lng: 114.2001,
    desc: "北角春秧街｜自中環搭車頭寫「北角」的雙層叮叮車穿過傳統露天菜市場，就近於北角享用午餐與雞蛋仔",
    query: "Chun+Yeung+Street+North+Point+Hong+Kong"
  },

  // 綠色：健行自然路線 (green)
  {
    id: "bowen-road",
    name: "寶雲道健身徑（半山天際線步道）",
    layer: "green",
    layerLabel: "實走健行 · Day 3 上午",
    symbol: "B",
    lat: 22.2725,
    lng: 114.1695,
    desc: "金鐘／灣仔半山｜飯店後方出發，全長 3km 平坦無階梯，約 1 小時眺望中環灣仔天際線",
    query: "Bowen+Road+Fitness+Trail+Hong+Kong"
  },
  {
    id: "dragons-back",
    name: "龍脊遠足徑（土地灣登山口）",
    layer: "green",
    layerLabel: "山海備存路線 · 石澳半島",
    symbol: "A",
    lat: 22.2286,
    lng: 114.2389,
    desc: "石澳道土地灣站｜筲箕灣站 A3 出口轉 9 號巴士即達，全長 8.5km 經典山海稜線",
    query: "To+Tei+Wan+Dragon's+Back+Trailhead+Hong+Kong"
  },
  {
    id: "shek-o-peak",
    name: "龍脊觀景台（打爛埕頂山 284m）",
    layer: "green",
    layerLabel: "山海備存路線 · 稜線制高點",
    symbol: "峰",
    lat: 22.2356,
    lng: 114.2432,
    desc: "龍脊核心稜線段｜360 度俯瞰石澳半島、大浪灣與藍塘海峽",
    query: "Shek+O+Peak+Dragon's+Back+Hong+Kong"
  },
  {
    id: "shek-o",
    name: "大浪灣終點 ／ 石澳海灘",
    layer: "green",
    layerLabel: "山海備存路線 · 終點海灘",
    symbol: "灣",
    lat: 22.2448,
    lng: 114.2476,
    desc: "大浪灣道｜可叫 Uber / HKTaxi 或搭 9 號巴士・紅色小巴返筲箕灣",
    query: "Big+Wave+Bay+Beach+Shek+O+Hong+Kong"
  },
  {
    id: "hk-park",
    name: "香港公園（尤德觀鳥園）",
    layer: "green",
    layerLabel: "都會綠洲 · Day 2 傍晚散步",
    symbol: "園",
    lat: 22.2771,
    lng: 114.1613,
    desc: "金鐘紅棉路 19 號｜緊鄰 JW 萬豪酒店後方，卸下戰利品後輕鬆漫步觀鳥園與溫室",
    query: "Hong+Kong+Park+Admiralty+Hong+Kong"
  },

  // 黃色：伴手禮與 3C 取貨點 (yellow)
  {
    id: "on-kee",
    name: "節點 1：安記海味總店",
    layer: "yellow",
    layerLabel: "採買節點 1 · 12/25 早茶後順買",
    symbol: "1",
    lat: 22.2856,
    lng: 114.1522,
    desc: "上環急庇利街 8 號（上環站 A2 出口）｜蓮香樓東寧大廈斜對面步行 1 分鐘，營業 09:00–18:00",
    query: "On+Kee+Dry+Seafood+8+Cleverly+Street+Sheung+Wan+Hong+Kong"
  },
  {
    id: "ifc-palmier",
    name: "節點 2：帝苑餅店專櫃 (ifc mall)",
    layer: "yellow",
    layerLabel: "採買節點 2 · 中環 ifc 1F",
    symbol: "2",
    lat: 22.2852,
    lng: 114.1585,
    desc: "中環 ifc mall 1 樓 Kiosk LA7｜領取預購蝴蝶酥後，由中環站搭港島綫 3 站至銅鑼灣",
    query: "Fine+Foods+Shop+ifc+mall+Central+Hong+Kong"
  },
  {
    id: "yoho-cwb",
    name: "節點 3：友和 YOHO 銅鑼灣店 (InBody H30)",
    layer: "yellow",
    layerLabel: "採買節點 3 · 銅鑼灣站 E 出口",
    symbol: "3",
    lat: 22.2798,
    lng: 114.1852,
    desc: "銅鑼灣百德新街 2-20 號恆隆中心 9 樓全層｜12:00–20:00 自取 InBody Dial H30NWi（必帶下單實體信用卡），取完搭 2 站回金鐘",
    query: "YOHO+Causeway+Bay+Hang+Lung+Centre+2-20+Paterson+Street+Hong+Kong"
  }
];

const LAYER_COLORS = {
  red: "#C8372D",
  blue: "#1F5B9C",
  green: "#1B7A54",
  yellow: "#B9720E"
};

let hkMap = null;
let markerMap = {};
let shoppingPolyline = null;
let hikePolyline = null;
let activeLayer = "all";
let activeDay = "all";

/* Toast Helper */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("visible");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

/* Copy Booking Reference */
function copyVoucher(code) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(() => {
      showToast(`已複製萬豪金殿預訂號：${code}`);
    });
  } else {
    showToast(`預訂號：${code}`);
  }
}

/* Live Countdown Timers */
function updateCountdowns() {
  const targets = [
    {
      elId: "countdown-yardbird",
      targetIso: "2026-12-09T23:50:00+08:00",
      doneText: "已開放 Tock 訂位！"
    },
    {
      elId: "countdown-bigjj",
      targetIso: "2026-12-12T23:50:00+08:00",
      doneText: "已開放 inline 訂位！"
    }
  ];

  const now = Date.now();
  targets.forEach(({ elId, targetIso, doneText }) => {
    const el = document.getElementById(elId);
    if (!el) return;
    const diff = new Date(targetIso).getTime() - now;
    if (diff <= 0) {
      el.textContent = doneText;
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    const pad = (n) => String(n).padStart(2, "0");
    el.textContent = `${days}天 ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
  });
}

/* Interactive Checklist Persistence */
const CHECKLIST_STORAGE_KEY = "hk2026_christmas_checklist_v3";

function initChecklist() {
  let saved = {};
  try {
    const v1 = JSON.parse(localStorage.getItem("hk2026_christmas_checklist_v1") || "{}");
    const v2 = JSON.parse(localStorage.getItem("hk2026_christmas_checklist_v2") || "{}");
    const curr = JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || "{}");
    saved = { ...v1, ...v2, "book-yardbird": true, "book-bigjj": true, ...curr };
  } catch (_) {
    saved = { "book-yardbird": true, "book-bigjj": true };
  }

  const checkboxes = document.querySelectorAll(".js-check-input");
  const updateProgress = () => {
    let doneCount = 0;
    checkboxes.forEach((cb) => {
      const label = cb.closest(".check-item");
      if (cb.checked) {
        doneCount++;
        if (label) label.classList.add("done");
      } else if (label) {
        label.classList.remove("done");
      }
    });
    const prog = document.getElementById("checklist-progress");
    if (prog) {
      prog.textContent = `已完成 ${doneCount} / ${checkboxes.length} 項`;
    }
  };

  checkboxes.forEach((cb) => {
    const key = cb.dataset.taskId;
    if (typeof saved[key] === "boolean") {
      cb.checked = saved[key];
    }
    cb.addEventListener("change", () => {
      saved[key] = cb.checked;
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(saved));
      } catch (_) {}
      updateProgress();
    });
  });

  updateProgress();
}

/* Render Day Tabs & Daily Itinerary Panels */
function renderItinerary(selectedDay = "all") {
  activeDay = selectedDay;
  const container = document.getElementById("days-container");
  if (!container) return;

  document.querySelectorAll(".day-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.day === String(selectedDay));
  });

  const daysToShow =
    selectedDay === "all"
      ? ITINERARY_DATA.days
      : ITINERARY_DATA.days.filter((d) => String(d.day) === String(selectedDay));

  container.innerHTML = daysToShow
    .map((dayObj) => {
      const rowsHtml = dayObj.items
        .map((item) => {
          const refHtml = item.confirmedRef
            ? `<span class="ref-inline">預訂號 ${item.confirmedRef}</span>`
            : "";
          const mapBtnHtml = item.mapId
            ? `<div class="timeline-actions">
                 <button type="button" class="map-jump-btn" data-map-target="${item.mapId}">
                   📍 在地圖查看位置
                 </button>
               </div>`
            : "";
          return `
            <div class="timeline-row">
              <div class="time-slot">${item.time}</div>
              <div class="timeline-body">
                <div class="timeline-title-row">
                  <span class="timeline-title">${item.title}</span>
                  <span class="cat-tag ${item.catClass}">${item.category}</span>
                  ${refHtml}
                </div>
                <p class="timeline-desc">${item.details}</p>
                ${mapBtnHtml}
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <article class="day-panel" id="day-panel-${dayObj.day}">
          <div class="day-panel-header">
            <div class="day-panel-title-group">
              <div class="day-badge-row">
                <span class="day-pill">DAY ${dayObj.day} · ${dayObj.date}</span>
              </div>
              <h3 class="day-theme">${dayObj.theme}</h3>
            </div>
            <span class="day-weather">🌤️ ${dayObj.weather}</span>
          </div>
          <div class="timeline-list">
            ${rowsHtml}
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-map-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      focusLocationOnMap(btn.dataset.mapTarget);
    });
  });
}

/* Google Maps Interactive Map, Spot Chips & Automatic Embed Fallback */
let gInfoWindow = null;
let useEmbedFallback = false;
let activeSpotId = "man-ho";
let googleMapReady = false;

function createSvgMarkerIcon(symbol, fillColor) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34">
      <circle cx="17" cy="17" r="15" fill="${fillColor}" stroke="#FFFFFF" stroke-width="2.5" />
      <text x="17" y="21.5" font-family="sans-serif" font-size="13" font-weight="700" fill="#FFFFFF" text-anchor="middle">${symbol}</text>
    </svg>
  `;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function renderSpotChips(layer = "all") {
  const bar = document.getElementById("spot-chips-bar");
  if (!bar) return;

  const spots =
    layer === "all"
      ? MAP_LOCATIONS
      : MAP_LOCATIONS.filter((loc) => loc.layer === layer);

  bar.innerHTML = spots
    .map(
      (loc) => `
      <button type="button" class="spot-chip ${loc.id === activeSpotId ? "active" : ""}" data-spot-id="${loc.id}">
        <span class="layer-dot ${loc.layer}"></span>
        <span>${loc.name}</span>
      </button>
    `
    )
    .join("");

  bar.querySelectorAll(".spot-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      focusLocationOnMap(chip.dataset.spotId, false);
    });
  });
}

function updateActiveSpotBanner(loc) {
  const banner = document.getElementById("map-active-spot-banner");
  if (!banner || !loc) return;
  const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${loc.query}`;
  banner.classList.add("visible");
  banner.innerHTML = `
    <div>
      <strong style="color:${LAYER_COLORS[loc.layer]};">[${loc.layerLabel}] ${loc.name}</strong>
      <span style="color:#495869;margin-left:0.4rem;">${loc.desc}</span>
    </div>
    <a class="btn btn-outline btn-sm" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">
      Google Maps 導航 ↗
    </a>
  `;
}

function renderGoogleEmbedForLocation(loc, zoom = 16) {
  const mapEl = document.getElementById("hk-map");
  if (!mapEl || !loc) return;
  const searchQuery = decodeURIComponent(loc.query.replace(/\+/g, " "));
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(searchQuery)}&ll=${loc.lat},${loc.lng}&hl=zh-TW&z=${zoom}&output=embed`;
  mapEl.innerHTML = `<iframe class="gmap-embed-frame" title="Google Maps - ${loc.name}" src="${embedSrc}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  updateActiveSpotBanner(loc);
}

function enableGoogleEmbedFallback() {
  if (useEmbedFallback) return;
  useEmbedFallback = true;
  hkMap = null;
  const currentLoc =
    MAP_LOCATIONS.find((l) => l.id === activeSpotId) || MAP_LOCATIONS[1];
  renderGoogleEmbedForLocation(currentLoc, 15);
  renderSpotChips(activeLayer);
}

// Google Maps JS API auth error hook (auto-switches cleanly to official Google Maps Embed)
window.gm_authFailure = function () {
  enableGoogleEmbedFallback();
};

window.handleGoogleMapsScriptError = function () {
  enableGoogleEmbedFallback();
};

window.initMap = function () {
  const mapEl = document.getElementById("hk-map");
  if (!mapEl || typeof google === "undefined" || !google.maps) {
    enableGoogleEmbedFallback();
    return;
  }

  try {
    hkMap = new google.maps.Map(mapEl, {
      center: { lat: 22.278, lng: 114.165 },
      zoom: 13,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true
    });

    gInfoWindow = new google.maps.InfoWindow();

    // 12/25 不走回頭路採買動線（黃色虛線）
    shoppingPolyline = new google.maps.Polyline({
      path: [
        { lat: 22.2856, lng: 114.1522 }, // 安記海味
        { lat: 22.2852, lng: 114.1585 }, // ifc 帝苑餅店
        { lat: 22.2798, lng: 114.1852 }  // 友和 YOHO 銅鑼灣店
      ],
      strokeOpacity: 0,
      icons: [
        {
          icon: {
            path: "M 0,-1 0,1",
            strokeOpacity: 0.95,
            strokeColor: LAYER_COLORS.yellow,
            scale: 3.5
          },
          offset: "0",
          repeat: "14px"
        }
      ],
      map: hkMap
    });

    // 12/26 龍脊遠足徑稜線段（綠色實線）
    hikePolyline = new google.maps.Polyline({
      path: [
        { lat: 22.2286, lng: 114.2389 }, // 土地灣登山口
        { lat: 22.2356, lng: 114.2432 }, // 打爛埕頂山
        { lat: 22.2448, lng: 114.2476 }  // 大浪灣終點
      ],
      geodesic: true,
      strokeColor: LAYER_COLORS.green,
      strokeOpacity: 0.88,
      strokeWeight: 4,
      map: hkMap
    });

    markerMap = {};
    MAP_LOCATIONS.forEach((loc) => {
      const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${loc.query}`;
      const popupHtml = `
        <div class="popup-card">
          <span class="popup-layer-tag" style="background:${LAYER_COLORS[loc.layer]}">${loc.layerLabel}</span>
          <h4>${loc.name}</h4>
          <p>${loc.desc}</p>
          <a class="popup-gmaps-link" href="${gmapsUrl}" target="_blank" rel="noopener noreferrer">
            開啟 Google Maps 導航 ↗
          </a>
        </div>
      `;

      const marker = new google.maps.Marker({
        position: { lat: loc.lat, lng: loc.lng },
        map: hkMap,
        title: loc.name,
        icon: {
          url: createSvgMarkerIcon(loc.symbol, LAYER_COLORS[loc.layer]),
          scaledSize: new google.maps.Size(34, 34),
          anchor: new google.maps.Point(17, 17)
        }
      });

      marker.addListener("click", () => {
        activeSpotId = loc.id;
        gInfoWindow.setContent(popupHtml);
        gInfoWindow.open(hkMap, marker);
        updateActiveSpotBanner(loc);
        renderSpotChips(activeLayer);
      });

      markerMap[loc.id] = { marker, loc, popupHtml };
    });

    googleMapReady = true;
    renderSpotChips(activeLayer);
  } catch (_) {
    enableGoogleEmbedFallback();
  }
};

function filterMapLayer(layer) {
  activeLayer = layer;
  document.querySelectorAll(".layer-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.layer === layer);
  });

  const matchingSpots =
    layer === "all"
      ? MAP_LOCATIONS
      : MAP_LOCATIONS.filter((l) => l.layer === layer);

  if (matchingSpots.length > 0 && !matchingSpots.some((l) => l.id === activeSpotId)) {
    activeSpotId = matchingSpots[0].id;
  }

  renderSpotChips(layer);

  if (useEmbedFallback || !hkMap) {
    const targetLoc =
      MAP_LOCATIONS.find((l) => l.id === activeSpotId) || matchingSpots[0];
    if (targetLoc) {
      renderGoogleEmbedForLocation(targetLoc, layer === "all" ? 14 : 15);
    }
    return;
  }

  const bounds = new google.maps.LatLngBounds();
  let count = 0;

  Object.values(markerMap).forEach(({ marker, loc }) => {
    const show = layer === "all" || loc.layer === layer;
    marker.setMap(show ? hkMap : null);
    if (show) {
      bounds.extend({ lat: loc.lat, lng: loc.lng });
      count++;
    }
  });

  if (shoppingPolyline) {
    shoppingPolyline.setMap(layer === "all" || layer === "yellow" ? hkMap : null);
  }

  if (hikePolyline) {
    hikePolyline.setMap(layer === "all" || layer === "green" ? hkMap : null);
  }

  if (gInfoWindow) {
    gInfoWindow.close();
  }

  if (count > 0) {
    hkMap.fitBounds(bounds);
    const listener = google.maps.event.addListener(hkMap, "idle", () => {
      if (hkMap.getZoom() > 16) hkMap.setZoom(16);
      google.maps.event.removeListener(listener);
    });
  }
}

function focusLocationOnMap(locationId, shouldScroll = true) {
  const targetLoc = MAP_LOCATIONS.find((l) => l.id === locationId);
  if (!targetLoc) return;

  activeSpotId = locationId;

  if (activeLayer !== "all" && activeLayer !== targetLoc.layer) {
    activeLayer = "all";
    document.querySelectorAll(".layer-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.layer === "all");
    });
    if (!useEmbedFallback && hkMap) {
      Object.values(markerMap).forEach(({ marker }) => marker.setMap(hkMap));
      if (shoppingPolyline) shoppingPolyline.setMap(hkMap);
      if (hikePolyline) hikePolyline.setMap(hkMap);
    }
  }

  renderSpotChips(activeLayer);

  if (shouldScroll) {
    const mapSection = document.getElementById("map-section");
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  if (useEmbedFallback || !hkMap) {
    renderGoogleEmbedForLocation(targetLoc, 16);
    return;
  }

  const entry = markerMap[locationId];
  if (!entry) return;

  setTimeout(() => {
    hkMap.panTo({ lat: entry.loc.lat, lng: entry.loc.lng });
    hkMap.setZoom(16);
    gInfoWindow.setContent(entry.popupHtml);
    gInfoWindow.open(hkMap, entry.marker);
    updateActiveSpotBanner(entry.loc);
  }, shouldScroll ? 280 : 0);
}

/* Export .ics Calendar File for Companions */
function downloadBookingIcs() {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//2026 HK Christmas Trip//Confirmed Dinners//ZH",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:yardbird-dinner-20261224@hk-christmas-trip",
    "DTSTAMP:20261212T161400Z",
    "DTSTART:20261224T124500Z",
    "DTEND:20261224T141500Z",
    "SUMMARY:晚餐：Yardbird 上環（Tock 已確認訂位）",
    "LOCATION:Yardbird, 154-158 Wing Lok Street, Sheung Wan, Hong Kong",
    "DESCRIPTION:20:45 已確認訂位（桌位保留 15 分鐘，用餐限時 90 分鐘）。必點：三黃雞炭火串燒、炸雞天婦羅、甜玉米天婦羅。",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:manho-dinner-20261225@hk-christmas-trip",
    "DTSTAMP:20261212T161400Z",
    "DTSTART:20261225T100000Z",
    "DTEND:20261225T123000Z",
    "SUMMARY:晚餐：萬豪金殿 Man Ho（已確認訂位 HKGDT-5MK4AFPMWE7E）",
    "LOCATION:JW Marriott Hotel Hong Kong 3/F, Pacific Place, 88 Queensway, Admiralty",
    "DESCRIPTION:預訂號：HKGDT-5MK4AFPMWE7E（4 位成人，飯店 3 樓米其林一星粵菜）。",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:bigjj-dinner-20261226@hk-christmas-trip",
    "DTSTAMP:20261212T164000Z",
    "DTSTART:20261226T120000Z",
    "DTEND:20261226T143000Z",
    "SUMMARY:晚餐：珍姐海鮮火鍋 BIG JJ（inline 已確認 20:00）",
    "LOCATION:Basement, Prince's Building, 10 Chater Road, Central, Hong Kong",
    "DESCRIPTION:20:00 已確認訂位（4 位，已綁定信用卡訂金 HKD 2,000；留枱 10 分鐘，用餐限時 150 分鐘）。已預訂：胡椒豬骨蜆煲、鮮切封門柳。",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "2026-hk-confirmed-dinners.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast("已下載三大餐廳訂位行事曆 (.ics)");
}

/* Initialization */
document.addEventListener("DOMContentLoaded", () => {
  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  initChecklist();
  renderItinerary("all");
  renderSpotChips("all");

  // Safety timeout: if Google Maps JS SDK doesn't finish loading in 4s, render Google Maps official Embed automatically
  setTimeout(() => {
    if (!googleMapReady && !useEmbedFallback) {
      enableGoogleEmbedFallback();
    }
  }, 4000);

  // Day Tab Buttons
  document.querySelectorAll(".day-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      renderItinerary(btn.dataset.day);
    });
  });

  // Map Layer Filter Buttons
  document.querySelectorAll(".layer-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterMapLayer(btn.dataset.layer);
    });
  });

  // Copy Voucher Button
  const copyBtn = document.getElementById("btn-copy-voucher");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      copyVoucher("HKGDT-5MK4AFPMWE7E");
    });
  }

  // Export ICS Button
  const icsBtn = document.getElementById("btn-download-ics");
  if (icsBtn) {
    icsBtn.addEventListener("click", downloadBookingIcs);
  }

  // Shopping Route Map Preview Button
  const previewShoppingBtn = document.getElementById("btn-preview-shopping");
  if (previewShoppingBtn) {
    previewShoppingBtn.addEventListener("click", () => {
      filterMapLayer("yellow");
      const mapSection = document.getElementById("map-section");
      if (mapSection) mapSection.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Hike Route Map Preview Button
  const previewHikeBtn = document.getElementById("btn-preview-hike");
  if (previewHikeBtn) {
    previewHikeBtn.addEventListener("click", () => {
      filterMapLayer("green");
      const mapSection = document.getElementById("map-section");
      if (mapSection) mapSection.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Hike Plan A / Plan B Toggle
  document.querySelectorAll(".hike-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan;
      document.querySelectorAll(".hike-tab-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.plan === plan);
      });
      document.querySelectorAll(".hike-plan-content").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `hike-plan-${plan}`);
      });
    });
  });
});
