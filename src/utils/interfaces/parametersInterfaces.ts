export interface Params {
  category: string;
  sort: string;
  price: string;
  token: string;
  offset: number;
  minPrice: number;
  maxPrice: number;
  search: string;
  value: string;
  selectedIndex: string;
  brand: string[];
}

export type Product = {
  id: string;
  masterVariant: {
    sku: string;
    images: { url: string }[];
    prices: Prices[];
  };
};
export interface Prices {
  value: { centAmount: number };
  discounted: {
    value: {
      centAmount: number;
    };
  };
}
export interface Results {
  results: Product[];
  total: number;
}

export interface Cards {
  data: {
    results: Product[];
    total: number;
  };
  isLoading: boolean;
  isFetching: boolean;
}
