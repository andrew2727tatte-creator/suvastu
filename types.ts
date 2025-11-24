export interface PackageOption {
  id: string;
  name: string;
  price: number;
  features: string[];
}

export interface DiscountOption {
  id: string;
  label: string;
  value: number; // The fixed amount to deduct
}