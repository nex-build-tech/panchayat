import type { ApiResponse, PaginatedResponse, Citizen } from '@/@types/api';

export const SEEDED_CITIZENS = [
  { id: 1, panchayat_id: 1, name: 'Ramesh Maruti Patil',   mobile: '9999999999', gender: 'male',   age: 38, address: 'Ward 3, Nerle, Taluka Valva, Sangli',          role: 'citizen', status: 'active', panchayat_name: 'Nerle Gram Panchayat' },
  { id: 2, panchayat_id: 1, name: 'Sunita Vijay More',     mobile: '9876543210', gender: 'female', age: 34, address: 'Ward 1, Nerle, Taluka Valva, Sangli',          role: 'officer', status: 'active', panchayat_name: 'Nerle Gram Panchayat' },
  { id: 3, panchayat_id: 1, name: 'Vijay Suresh Kadam',    mobile: '9876543211', gender: 'male',   age: 45, address: 'Ward 5, Nerle, Taluka Valva, Sangli',          role: 'admin', status: 'active', panchayat_name: 'Nerle Gram Panchayat' },
  { id: 4, panchayat_id: 1, name: 'Meena Arun Jadhav',     mobile: '9876543212', gender: 'female', age: 29, address: 'Ward 2, Nerle, Taluka Valva, Sangli',          role: 'citizen', status: 'active', panchayat_name: 'Nerle Gram Panchayat' },
  { id: 5, panchayat_id: 1, name: 'Arun Dattu Shinde',     mobile: '9876543213', gender: 'male',   age: 52, address: 'Ward 4, Nerle, Taluka Valva, Sangli',          role: 'citizen', status: 'active', panchayat_name: 'Nerle Gram Panchayat' },
  { id: 6, panchayat_id: 2, name: 'Prakash Nana Kulkarni', mobile: '9823200001', gender: 'male',   age: 47, address: 'Main Road, Kole, Taluka Walwa, Sangli',        role: 'officer', status: 'active', panchayat_name: 'Kole Gram Panchayat' },
  { id: 7, panchayat_id: 2, name: 'Rekha Sunil Pawar',     mobile: '9823200002', gender: 'female', age: 36, address: 'Ward 2, Kole, Taluka Walwa, Sangli',           role: 'citizen', status: 'active', panchayat_name: 'Kole Gram Panchayat' },
  { id: 8, panchayat_id: 3, name: 'Amol Dinesh Joshi',     mobile: '9823300001', gender: 'male',   age: 40, address: 'Yewalewadi Road, Haveli, Pune',                role: 'officer', status: 'active', panchayat_name: 'Yewalewadi Gram Panchayat' },
  { id: 9, panchayat_id: 3, name: 'Pooja Mahesh Kulkarni', mobile: '9823300002', gender: 'female', age: 32, address: 'Ward 1, Yewalewadi, Haveli, Pune',             role: 'citizen', status: 'active', panchayat_name: 'Yewalewadi Gram Panchayat' },
  { id: 10, panchayat_id: 4, name: 'Dattatray Balaso Patil', mobile: '9823400001', gender: 'male',  age: 55, address: 'Temple Road, Bhose, Taluka Miraj, Sangli',     role: 'officer', status: 'active', panchayat_name: 'Bhose Gram Panchayat' },
  { id: 11, panchayat_id: 5, name: 'Sampat Raghunath Desai', mobile: '9823500001', gender: 'male',  age: 58, address: 'Market Road, Kasegaon, Taluka Valva, Sangli',  role: 'officer', status: 'active', panchayat_name: 'Kasegaon Gram Panchayat' }
];

const mapCitizen = (c: any): Citizen => ({
  id: c.id,
  panchayat_id: c.panchayat_id,
  name: c.name,
  mobile: c.mobile,
  email: c.email || null,
  aadhar_number: c.aadhar_number || '',
  panchayat_name: c.panchayat_name || "Nerle Gram Panchayat",
  address: c.address || '',
  status: c.status || 'active',
  created_at: c.created_at || new Date().toISOString()
});

export const list = async (
  params?: { search?: string; status?: string; page?: number; limit?: number; panchayatId?: number }
): Promise<PaginatedResponse<Citizen>> => {
  let list = SEEDED_CITIZENS.map(mapCitizen);
  
  if (params?.panchayatId) {
    list = list.filter(c => c.panchayat_id === params.panchayatId);
  }
  
  if (params?.search) {
    const q = params.search.toLowerCase();
    list = list.filter(c => c.name.toLowerCase().includes(q) || c.mobile.includes(q));
  }
  
  const page = params?.page || 1;
  const limit = params?.limit || 15;
  const total = list.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginated = list.slice(startIndex, endIndex);
  
  return {
    success: true,
    message: "Citizens list fetched dynamically",
    data: paginated,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    },
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};

export const getById = async (id: number): Promise<ApiResponse<Citizen>> => {
  const found = SEEDED_CITIZENS.find(c => c.id === id);
  if (!found) {
    throw new Error(`Citizen with ID ${id} not found`);
  }
  return {
    success: true,
    message: "Citizen fetched",
    data: mapCitizen(found),
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
};
