export interface Params {
  category?: string;
  sort?: string;
  price?: string;
  token?: string;
  offset?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export type Product = {
  id: string;
  masterVariant: {
    sku: string;
    images: { url: string }[];
    prices: { value: { centAmount: number } }[];
  };
};

export interface Results {
  results: Product[];
  total: number;
}

export interface Cards {
  cards: {
    results: Product[];
  };
}
