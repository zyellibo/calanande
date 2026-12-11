export type ProductCategory = 'kopi' | 'drinkware' | 'filter' | 'storage';

export type ProductPlaceholderIcon = 'cup-soda' | 'coffee' | 'list-filter' | 'package';

export interface ProductVariantVO {
  id: string;
  label: string;
  sublabel: string;
}

export interface ProductSpecVO {
  label: string;
  value: string;
}

export interface ProductImageVO {
  url: string;
  alt: string;
  angleLabel: string | null;
}

export interface ProductVO {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  categoryMeta: string;
  shopMeta: string;
  mobileMeta: string;
  shortDesc: string;
  detailSummary: string;
  price: number | null;
  availabilityLabel: string;
  images: ProductImageVO[];
  placeholderIcon: ProductPlaceholderIcon;
  isNew: boolean;
  featuredOrder: number;
  variantsLabel: string | null;
  variantsHint: string | null;
  variants: ProductVariantVO[];
  specs: ProductSpecVO[];
}
