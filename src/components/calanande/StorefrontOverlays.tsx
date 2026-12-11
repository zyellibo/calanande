'use client';

import type { ProductVO } from '@/types/value-objects';

import { AccountModal } from './AccountModal';
import { MobileMenuDrawer } from './MobileMenuDrawer';
import { SearchModal } from './SearchModal';

export function StorefrontOverlays({ products }: { products: readonly ProductVO[] }) {
  return (
    <>
      <MobileMenuDrawer />
      <SearchModal products={products} />
      <AccountModal products={products} />
    </>
  );
}
StorefrontOverlays.displayName = 'StorefrontOverlays';
