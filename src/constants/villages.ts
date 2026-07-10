export interface VillageEntry {
  id: string;
  village: string;        // Marathi
  villageName: string;    // English
  taluka: string;         // Marathi
  talukaName: string;
  district: string;       // Marathi
  districtName: string;
}

export const MAHARASHTRA_VILLAGES: VillageEntry[] = [
  // Sindhudurg
  { id: 'v001', village: 'आंबोली',      villageName: 'Amboli',       taluka: 'सावंतवाडी',   talukaName: 'Sawantwadi',    district: 'सिंधुदुर्ग', districtName: 'Sindhudurg' },
  { id: 'v002', village: 'मालवण',       villageName: 'Malvan',       taluka: 'मालवण',        talukaName: 'Malvan',        district: 'सिंधुदुर्ग', districtName: 'Sindhudurg' },
  { id: 'v003', village: 'वेंगुर्ले',   villageName: 'Vengurla',     taluka: 'वेंगुर्ले',    talukaName: 'Vengurla',      district: 'सिंधुदुर्ग', districtName: 'Sindhudurg' },
  { id: 'v004', village: 'कुडाळ',       villageName: 'Kudal',        taluka: 'कुडाळ',        talukaName: 'Kudal',         district: 'सिंधुदुर्ग', districtName: 'Sindhudurg' },
  // Ratnagiri
  { id: 'v005', village: 'राजापूर',     villageName: 'Rajapur',      taluka: 'राजापूर',      talukaName: 'Rajapur',       district: 'रत्नागिरी',  districtName: 'Ratnagiri'  },
  { id: 'v006', village: 'चिपळूण',      villageName: 'Chiplun',      taluka: 'चिपळूण',       talukaName: 'Chiplun',       district: 'रत्नागिरी',  districtName: 'Ratnagiri'  },
  { id: 'v007', village: 'गणपतीपुळे',   villageName: 'Ganpatipule',  taluka: 'रत्नागिरी',    talukaName: 'Ratnagiri',     district: 'रत्नागिरी',  districtName: 'Ratnagiri'  },
  { id: 'v008', village: 'दापोली',      villageName: 'Dapoli',       taluka: 'दापोली',       talukaName: 'Dapoli',        district: 'रत्नागिरी',  districtName: 'Ratnagiri'  },
  // Pune
  { id: 'v009', village: 'मावळ',        villageName: 'Maval',        taluka: 'मावळ',          talukaName: 'Maval',         district: 'पुणे',       districtName: 'Pune'       },
  { id: 'v010', village: 'खेड',         villageName: 'Khed',         taluka: 'खेड',           talukaName: 'Khed',          district: 'पुणे',       districtName: 'Pune'       },
  { id: 'v011', village: 'जुन्नर',      villageName: 'Junnar',       taluka: 'जुन्नर',        talukaName: 'Junnar',        district: 'पुणे',       districtName: 'Pune'       },
  { id: 'v012', village: 'भोर',         villageName: 'Bhor',         taluka: 'भोर',           talukaName: 'Bhor',          district: 'पुणे',       districtName: 'Pune'       },
  // Nashik
  { id: 'v013', village: 'इगतपुरी',     villageName: 'Igatpuri',     taluka: 'इगतपुरी',      talukaName: 'Igatpuri',      district: 'नाशिक',      districtName: 'Nashik'     },
  { id: 'v014', village: 'पेठ',         villageName: 'Peth',         taluka: 'पेठ',           talukaName: 'Peth',          district: 'नाशिक',      districtName: 'Nashik'     },
  { id: 'v015', village: 'त्र्यंबकेश्वर',villageName: 'Trimbakeshwar',taluka: 'त्र्यंबकेश्वर',talukaName: 'Trimbakeshwar', district: 'नाशिक',      districtName: 'Nashik'     },
  // Kolhapur
  { id: 'v016', village: 'पन्हाळा',     villageName: 'Panhala',      taluka: 'पन्हाळा',      talukaName: 'Panhala',       district: 'कोल्हापूर',  districtName: 'Kolhapur'   },
  { id: 'v017', village: 'गगनबावडा',    villageName: 'Gaganbawda',   taluka: 'गगनबावडा',     talukaName: 'Gaganbawda',    district: 'कोल्हापूर',  districtName: 'Kolhapur'   },
  { id: 'v018', village: 'आजरा',        villageName: 'Ajra',         taluka: 'आजरा',          talukaName: 'Ajra',          district: 'कोल्हापूर',  districtName: 'Kolhapur'   },
  { id: 'v019', village: 'शाहूवाडी',    villageName: 'Shahuwadi',    taluka: 'शाहूवाडी',     talukaName: 'Shahuwadi',     district: 'कोल्हापूर',  districtName: 'Kolhapur'   },
  // Satara
  { id: 'v020', village: 'महाबळेश्वर',  villageName: 'Mahabaleshwar',taluka: 'महाबळेश्वर',   talukaName: 'Mahabaleshwar', district: 'सातारा',     districtName: 'Satara'     },
  { id: 'v021', village: 'वाई',         villageName: 'Wai',          taluka: 'वाई',           talukaName: 'Wai',           district: 'सातारा',     districtName: 'Satara'     },
  { id: 'v022', village: 'पाटण',        villageName: 'Patan',        taluka: 'पाटण',          talukaName: 'Patan',         district: 'सातारा',     districtName: 'Satara'     },
  // Sangli
  { id: 'v023', village: 'आटपाडी',      villageName: 'Atpadi',       taluka: 'आटपाडी',        talukaName: 'Atpadi',        district: 'सांगली',     districtName: 'Sangli'     },
  { id: 'v024', village: 'जत',          villageName: 'Jath',         taluka: 'जत',            talukaName: 'Jath',          district: 'सांगली',     districtName: 'Sangli'     },
  // Aurangabad (Chhatrapati Sambhajinagar)
  { id: 'v025', village: 'खुलताबाद',    villageName: 'Khultabad',    taluka: 'खुलताबाद',     talukaName: 'Khultabad',     district: 'छत्रपती संभाजीनगर', districtName: 'Chh. Sambhajinagar' },
  { id: 'v026', village: 'सिल्लोड',     villageName: 'Sillod',       taluka: 'सिल्लोड',      talukaName: 'Sillod',        district: 'छत्रपती संभाजीनगर', districtName: 'Chh. Sambhajinagar' },
  // Amravati
  { id: 'v027', village: 'चिखलदरा',    villageName: 'Chikhaldara',  taluka: 'चिखलदरा',      talukaName: 'Chikhaldara',   district: 'अमरावती',    districtName: 'Amravati'   },
  { id: 'v028', village: 'मेळघाट',      villageName: 'Melghat',      taluka: 'धारणी',         talukaName: 'Dharni',        district: 'अमरावती',    districtName: 'Amravati'   },
  // Nagpur
  { id: 'v029', village: 'रामटेक',      villageName: 'Ramtek',       taluka: 'रामटेक',        talukaName: 'Ramtek',        district: 'नागपूर',     districtName: 'Nagpur'     },
  { id: 'v030', village: 'उमरेड',       villageName: 'Umred',        taluka: 'उमरेड',         talukaName: 'Umred',         district: 'नागपूर',     districtName: 'Nagpur'     },
  // Thane
  { id: 'v031', village: 'मुरबाड',      villageName: 'Murbad',       taluka: 'मुरबाड',        talukaName: 'Murbad',        district: 'ठाणे',       districtName: 'Thane'      },
  { id: 'v032', village: 'शहापूर',      villageName: 'Shahapur',     taluka: 'शहापूर',        talukaName: 'Shahapur',      district: 'ठाणे',       districtName: 'Thane'      },
  // Palghar
  { id: 'v033', village: 'जव्हार',      villageName: 'Jawhar',       taluka: 'जव्हार',        talukaName: 'Jawhar',        district: 'पालघर',      districtName: 'Palghar'    },
  { id: 'v034', village: 'डहाणू',       villageName: 'Dahanu',       taluka: 'डहाणू',         talukaName: 'Dahanu',        district: 'पालघर',      districtName: 'Palghar'    },
  // Raigad
  { id: 'v035', village: 'माथेरान',     villageName: 'Matheran',     taluka: 'कर्जत',         talukaName: 'Karjat',        district: 'रायगड',      districtName: 'Raigad'     },
  { id: 'v036', village: 'श्रीवर्धन',   villageName: 'Shrivardhan',  taluka: 'श्रीवर्धन',    talukaName: 'Shrivardhan',   district: 'रायगड',      districtName: 'Raigad'     },
  // Solapur
  { id: 'v037', village: 'पंढरपूर',     villageName: 'Pandharpur',   taluka: 'पंढरपूर',      talukaName: 'Pandharpur',    district: 'सोलापूर',    districtName: 'Solapur'    },
  { id: 'v038', village: 'अक्कलकोट',    villageName: 'Akkalkot',     taluka: 'अक्कलकोट',     talukaName: 'Akkalkot',      district: 'सोलापूर',    districtName: 'Solapur'    },
  // Ahmednagar
  { id: 'v039', village: 'अकोले',       villageName: 'Akole',        taluka: 'अकोले',         talukaName: 'Akole',         district: 'अहमदनगर',    districtName: 'Ahmednagar' },
  { id: 'v040', village: 'संगमनेर',     villageName: 'Sangamner',    taluka: 'संगमनेर',       talukaName: 'Sangamner',     district: 'अहमदनगर',    districtName: 'Ahmednagar' },
  // Sangli - Valva-Islampur (Demo Villages)
  { id: 'v041', village: 'नेर्ले',      villageName: 'Nerle',        taluka: 'वाळवा',         talukaName: 'Valva-Islampur', district: 'सांगली',    districtName: 'Sangli'     },
  { id: 'v042', village: 'कोळे',        villageName: 'Kole',         taluka: 'वाळवा',         talukaName: 'Valva-Islampur', district: 'सांगली',    districtName: 'Sangli'     },
  { id: 'v043', village: 'येवलेवाडी',   villageName: 'Yewalewadi',   taluka: 'वाळवा',         talukaName: 'Valva-Islampur', district: 'सांगली',    districtName: 'Sangli'     },
];

export function getVillageEnglish(marathiName: string): string {
  return MAHARASHTRA_VILLAGES.find((v) => v.village === marathiName)?.villageName ?? marathiName;
}

export function searchVillages(query: string): VillageEntry[] {
  if (!query.trim()) return MAHARASHTRA_VILLAGES;
  const q = query.toLowerCase();
  return MAHARASHTRA_VILLAGES.filter(
    (v) =>
      v.village.includes(query) ||
      v.villageName.toLowerCase().includes(q) ||
      v.talukaName.toLowerCase().includes(q) ||
      v.districtName.toLowerCase().includes(q),
  );
}
