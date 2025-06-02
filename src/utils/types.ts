export type Product = {
  id: string;
  masterData: {
    current: {
      masterVariant: {
        sku: string;
        images: { url: string }[];
        prices: Prices[];
      };
      description?: { [locale: string]: string };
    };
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
