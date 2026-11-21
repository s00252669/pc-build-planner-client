export interface Part {
  _id: string;
  name: string;
  type: string;
  brand: string;
  price: number;
  wattage: number;
  socket?: string;
  memoryType?: string;
}

export interface PartsResponse {
  total: number;
  page: number;
  limit: number;
  items: Part[];
}

export interface CreatePartDto {
  name: string;
  type: string;
  brand: string;
  price: number;
  wattage: number;
  socket?: string;
  memoryType?: string;
}
export interface UpdatePartDto {
  name: string;
  type: string;
  brand: string;
  price: number;
  wattage: number;
  socket?: string;
  memoryType?: string;
}