// Oda tanımları: hotspot içerikleri, minimap dikdörtgenleri, zemin renkleri.

export type RoomDef = {
  id: string;
  name: string;
  level: 0 | 1;
  /** İç ölçüler (duvar yüzeyleri arası) */
  rect: { x1: number; z1: number; x2: number; z2: number };
  /** Hotspot işaretçisinin dünya konumu */
  hotspot: [number, number, number];
  accent: string;
  floorColor: string;
  description: string;
  features: string[];
};

function area(r: RoomDef['rect']): number {
  return Math.round((r.x2 - r.x1) * (r.z2 - r.z1));
}

export const ROOMS: RoomDef[] = [
  {
    id: 'salon',
    name: 'Salon',
    level: 0,
    rect: { x1: -6.9, z1: -4.9, x2: -1.6, z2: 4.9 },
    hotspot: [-4.3, 1.5, 0.6],
    accent: '#f59e0b',
    floorColor: '#a57b50',
    description:
      'Binanın tüm batı kanadını kaplayan geniş yaşam alanı. Yemek bölümü, oturma grubu ve dört cepheden gün ışığı alan büyük pencereleriyle evin kalbi.',
    features: ['Yemek alanı', '4 büyük pencere', 'TV ünitesi', 'Kitaplık', 'Parke zemin'],
  },
  {
    id: 'mutfak',
    name: 'Mutfak',
    level: 0,
    rect: { x1: 1.6, z1: 0.1, x2: 6.9, z2: 4.9 },
    hotspot: [4.2, 1.55, 2.6],
    accent: '#10b981',
    floorColor: '#ccd2d5',
    description:
      'Adalı modern mutfak. L şeklinde tezgah düzeni, ankastre ocak, davlumbaz ve bar taburelerine sahip geniş mutfak adası ile günlük yaşamın merkezi.',
    features: ['Mutfak adası', 'Bar tabureleri', 'Ankastre ocak', 'Buzdolabı nişi', 'Seramik zemin'],
  },
  {
    id: 'banyo',
    name: 'Banyo',
    level: 0,
    rect: { x1: 1.6, z1: -4.9, x2: 6.9, z2: -0.1 },
    hotspot: [4.2, 1.5, -2.5],
    accent: '#38bdf8',
    floorColor: '#bfd2d9',
    description:
      'Ferah aile banyosu. Hem küvet hem de cam bölmeli duş alanı bir arada; çift bölmeli lavabo dolabı ve aydınlık bir düzen sunar.',
    features: ['Küvet', 'Duş kabini', 'Lavabo dolabı', 'Ayna', 'Seramik zemin'],
  },
  {
    id: 'hol',
    name: 'Giriş Holü & Merdiven',
    level: 0,
    rect: { x1: -1.4, z1: -4.9, x2: 1.4, z2: 4.9 },
    hotspot: [-0.6, 1.5, -2.6],
    accent: '#a78bfa',
    floorColor: '#d6d1c7',
    description:
      'Binanın omurgası olan giriş holü. Tüm zemin kat odalarına dağılım sağlar; üst kata çıkan tek kollu merdiven ve merdiven altı dolabı burada yer alır.',
    features: ['Giriş kapısı', 'Merdiven', 'Merdiven altı dolap', 'Konsol & ayna'],
  },
  {
    id: 'yatak',
    name: 'Ebeveyn Yatak Odası',
    level: 1,
    rect: { x1: -6.9, z1: 0.1, x2: -1.6, z2: 4.9 },
    hotspot: [-4.3, 4.5, 2.5],
    accent: '#f472b6',
    floorColor: '#a57b50',
    description:
      'Güney cepheli, balkon çıkışlı ebeveyn yatak odası. Çift kişilik yatak, geniş gardırop ve şifonyer ile konforlu bir özel alan.',
    features: ['Balkon çıkışı', 'Çift kişilik yatak', 'Gardırop', 'Şifonyer', 'Parke zemin'],
  },
  {
    id: 'calisma',
    name: 'Çalışma Odası',
    level: 1,
    rect: { x1: -6.9, z1: -4.9, x2: -1.6, z2: -0.1 },
    hotspot: [-4.3, 4.5, -2.5],
    accent: '#60a5fa',
    floorColor: '#a57b50',
    description:
      'Kuzey ışığı alan sessiz çalışma odası. Geniş çalışma masası, kitaplık duvarı ve okuma koltuğu ile ev ofisi olarak tasarlandı.',
    features: ['Çalışma masası', 'Kitaplık duvarı', 'Okuma koltuğu', 'İki pencere'],
  },
  {
    id: 'misafir',
    name: 'Misafir Yatak Odası',
    level: 1,
    rect: { x1: 1.6, z1: -4.9, x2: 6.9, z2: -0.1 },
    hotspot: [4.2, 4.5, -2.5],
    accent: '#34d399',
    floorColor: '#a57b50',
    description:
      'Konuklar için ayrılmış ikinci yatak odası. Çift kişilik yatak, gardırop ve oturma köşesiyle bağımsız bir konaklama alanı.',
    features: ['Çift kişilik yatak', 'Gardırop', 'Berjer koltuk', 'İki pencere'],
  },
  {
    id: 'ustbanyo',
    name: 'Üst Kat Banyosu',
    level: 1,
    rect: { x1: 1.6, z1: 0.1, x2: 6.9, z2: 4.9 },
    hotspot: [4.2, 4.5, 2.5],
    accent: '#22d3ee',
    floorColor: '#bfd2d9',
    description:
      'Yatak odalarına hizmet eden üst kat banyosu. Köşe duş kabini, lavabo ünitesi ve klozet ile kompakt ve işlevsel bir düzen.',
    features: ['Duş kabini', 'Lavabo ünitesi', 'Ayna', 'Seramik zemin'],
  },
  {
    id: 'usthol',
    name: 'Üst Kat Holü',
    level: 1,
    rect: { x1: -1.4, z1: -4.9, x2: 1.4, z2: 4.9 },
    hotspot: [-0.7, 4.5, -3.2],
    accent: '#c4b5fd',
    floorColor: '#d6d1c7',
    description:
      'Üst kattaki dört odayı birbirine bağlayan galeri holü. Merdiven boşluğunu çevreleyen korkuluklar ve dinlenme bankı yer alır.',
    features: ['Galeri boşluğu', 'Korkuluk', 'Dinlenme bankı'],
  },
];

export function roomById(id: string | null): RoomDef | undefined {
  return ROOMS.find((r) => r.id === id);
}

export function roomArea(room: RoomDef): number {
  return area(room.rect);
}
