export const MOCK_STATS = {
  totalVillagers:     3842,
  activeComplaints:   12,
  resolvedComplaints: 248,
  pendingRequests:    7,
  pendingAmount:      2840,
};

export const MOCK_QUICK_ACTIONS = [
  { id: '1', labelKey: 'services.birthCert',    icon: 'person-add',              color: '#3b82f6', route: '/(modals)/service/birth-certificate' },
  { id: '2', labelKey: 'payments.propertyTax',  icon: 'home',              color: '#f59e0b', route: '/(tabs)/payments' },
  { id: '3', labelKey: 'complaints.title',       icon: 'alert-circle',      color: '#ef4444', route: '/(tabs)/complaints' },
  { id: '4', labelKey: 'schemes.title',          icon: 'star',              color: '#8b5cf6', route: '/(modals)/schemes' },
  { id: '5', labelKey: 'gramSabha.title',        icon: 'people',            color: '#10b981', route: '/(modals)/gram-sabha' },
  { id: '6', labelKey: 'aiAssistant.title',      icon: 'sparkles',          color: '#06b6d4', route: '/(modals)/ai-assistant' },
  { id: '7', labelKey: 'emergency.title',        icon: 'medkit',            color: '#dc2626', route: '/(modals)/emergency' },
  { id: '8', labelKey: 'directory.title',        icon: 'book',              color: '#0F4C35', route: '/(modals)/directory' },
] as const;

export const MOCK_ANNOUNCEMENTS = [
  {
    id: 'a1',
    title: 'ग्रामसभा बैठक - २५ मे',
    titleHi: 'ग्राम सभा बैठक - 25 मई',
    titleEn: 'Gram Sabha Meeting - May 25',
    body: 'या महिन्याची ग्रामसभा बैठक दिनांक २५ मे रोजी सायंकाळी ५ वाजता ग्रामपंचायत कार्यालयात होईल.',
    type: 'gramSabha',
    date: '2026-05-25',
    isPinned: true,
    icon: 'people',
    color: '#0F4C35',
  },
  {
    id: 'a2',
    title: 'मालमत्ता कर भरण्याची अंतिम तारीख',
    titleHi: 'संपत्ति कर जमा करने की अंतिम तिथि',
    titleEn: 'Property Tax Last Date',
    body: 'मालमत्ता कर भरण्याची अंतिम तारीख ३१ मे आहे. विलंब शुल्क टाळण्यासाठी आत्ताच भरा.',
    type: 'payment',
    date: '2026-05-31',
    isPinned: false,
    icon: 'card',
    color: '#f59e0b',
  },
  {
    id: 'a3',
    title: 'पिण्याच्या पाण्याची वेळ बदल',
    titleHi: 'पीने के पानी के समय में बदलाव',
    titleEn: 'Water Supply Timing Change',
    body: 'या आठवड्यात दुरुस्तीमुळे पाणी पुरवठ्याची वेळ बदलली आहे. सकाळी ७ ते ९ असेल.',
    type: 'notice',
    date: '2026-05-18',
    isPinned: false,
    icon: 'water',
    color: '#3b82f6',
  },
] as const;

export const MOCK_SCHEMES = [
  {
    id: 's1',
    name: 'PM आवास योजना',
    nameHi: 'PM आवास योजना',
    nameEn: 'PM Awas Yojana',
    benefit: '₹1.2 लाख अनुदान',
    type: 'central',
    icon: 'home',
    color: '#f97316',
  },
  {
    id: 's2',
    name: 'किसान सन्मान निधी',
    nameHi: 'किसान सम्मान निधि',
    nameEn: 'PM Kisan Samman',
    benefit: '₹6000/वर्ष',
    type: 'central',
    icon: 'leaf',
    color: '#22c55e',
  },
  {
    id: 's3',
    name: 'महाश्वेता योजना',
    nameHi: 'महाश्वेता योजना',
    nameEn: 'Mahashweta Scheme',
    benefit: 'मोफत उपचार',
    type: 'state',
    icon: 'medical',
    color: '#06b6d4',
  },
] as const;

export const MOCK_WEATHER = {
  temp: 28,
  condition: 'Partly Cloudy',
  conditionMr: 'अंशतः ढगाळ',
  humidity: 72,
  village: 'आंबोली',
};

export const MOCK_PENDING_PAYMENTS = [
  { id: 'p1', type: 'propertyTax', amount: 1840, dueDateLabel: '३१ मे' },
  { id: 'p2', type: 'waterTax',    amount: 1000, dueDateLabel: '३० जून' },
] as const;
