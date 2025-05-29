export type Product = {
  id: string;
  masterData: {
    current: {
      masterVariant: {
        sku: string;
        images: { url: string }[];
        prices: { value: { centAmount: number } }[];
      };
      description?: { [locale: string]: string };
    };
  };
};
