export type School = {
  id: string;
  name: string;
  type: "女子校" | "共学";
  hensachi80: number;
  commute: string;
  latestEvent: string;
  officialUrl: string;
  notes: string;
};

export const schools: School[] = [
  {
    id: "kichijo",
    name: "吉祥女子",
    type: "女子校",
    hensachi80: 63,
    commute: "約45〜55分",
    latestEvent: "2026年度の学校説明会情報掲載済み。個別学校見学は全学年対象。",
    officialUrl: "https://www.kichijo-joshi.jp/admission/events/",
    notes: "説明会詳細はイベントページ参照"
  },
  {
    id: "akenohoshi",
    name: "浦和明の星女子",
    type: "女子校",
    hensachi80: 63,
    commute: "約24分",
    latestEvent: "6/6(土) 9:30～ 学校見学会、7/21(火) 9:30～、8/19(水) 9:30～。学校説明会は10/3(土)から。",
    officialUrl: "https://www.urawa-akenohoshi.ed.jp/admission/admission_guidance/",
    notes: "見学会は予約不要、ミニレッスンのみ予約あり"
  },
  {
    id: "kaichi_tokorozawa",
    name: "開智所沢",
    type: "共学",
    hensachi80: 57,
    commute: "約16分",
    latestEvent: "5/8(金) オンライン学校説明会、5/16(土)・5/27(水) 学校説明会。",
    officialUrl: "https://secondary.kts.ed.jp/admission/event/",
    notes: "第一志望軸"
  },
  {
    id: "urawa_lutheran",
    name: "浦和ルーテル",
    type: "共学",
    hensachi80: 56,
    commute: "約35〜40分",
    latestEvent: "6/6(土) 第1回中学校説明会。ただし現6年生限定、現小学5年生以下は検討中。",
    officialUrl: "https://www.uls.ed.jp/js/admission-js/breifingsession/",
    notes: "現小6限定回あり"
  },
  {
    id: "fujimi",
    name: "富士見",
    type: "女子校",
    hensachi80: 56,
    commute: "約37〜45分",
    latestEvent: "5/23(土) 10:30～12:30 学校説明会、5/29(金) 18:30～19:30 ナイト説明会、5/30(土) 14:00～16:00 学校説明会。",
    officialUrl: "https://www.fujimi.ac.jp/admissions/briefings/",
    notes: "5月の見学候補として有力"
  },
  {
    id: "hosoda",
    name: "細田学園",
    type: "共学",
    hensachi80: 50,
    commute: "約24〜26分",
    latestEvent: "5/17(日) 10:00～11:45 学校説明会。以後、7/18 オープンスクール、11/22・12/12 入試体験会。",
    officialUrl: "https://hosodagakuen.jp/juniorhighschool/admission/briefing",
    notes: "通いやすい"
  },
  {
    id: "bunri",
    name: "西武学園文理",
    type: "共学",
    hensachi80: 49,
    commute: "約47〜53分",
    latestEvent: "2027年度向け説明会日程は調整中。情報配信登録あり。",
    officialUrl: "https://www.bunri-s.ed.jp/junior/entrance/",
    notes: "日程未発表"
  },
  {
    id: "hoshino",
    name: "星野学園",
    type: "共学",
    hensachi80: 48,
    commute: "約47〜55分",
    latestEvent: "5/30(土) 14:00～16:00 オープンスクール、6/13(土)、7/11(土)。",
    officialUrl: "https://mirai-compass.net/usr/hoshingj/event/evtIndex.jsf",
    notes: "説明会参加候補"
  }
];
