import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { type Product } from '../data/products';
import { formatRupiah } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { ProductPlaceholderIcon, WhatsAppIcon } from './Icons';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  variant?: 'home-full-cta' | 'inline-cart' | 'inline-wa';
  compactMedia?: boolean;
  metaText?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'inline-cart',
  compactMedia = false,
  metaText,
}) => {
  const { addToCart, openProductWhatsApp } = useStore();
  const hasPhoto = product.images.length > 0;
  const meta = metaText || product.shopMeta;

  return (
    <article className={`p-card ${compactMedia ? 'p-card--compact-media' : ''}`}>
      <Link
        to={`/product/${product.slug}`}
        className={`p-card__media ${hasPhoto ? 'p-card__media--official' : ''}`}
        aria-label={`Lihat detail ${product.name}`}
      >
        {hasPhoto ? (
          <img src={product.images[0]} alt={product.name} className="p-card__img" />
        ) : (
          <>
            <div className="p-card__placeholder-circle">
              <ProductPlaceholderIcon type={product.placeholderIcon} size={22} />
            </div>
            <span className="p-card__placeholder-note">Foto Produk Menunggu Aset Resmi</span>
          </>
        )}
      </Link>

      <div className="p-card__meta">{meta}</div>

      <Link to={`/product/${product.slug}`}>
        <h3 className="p-card__title">{product.name}</h3>
      </Link>

      <p className="p-card__desc">{product.shortDesc}</p>

      {variant === 'home-full-cta' ? (
        <>
          <div className="p-card__price">{formatRupiah(product.price)}</div>
          <button
            type="button"
            className="p-card__btn-full"
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingBag size={14} />
            <span>Tambah ke Keranjang</span>
          </button>
        </>
      ) : (
        <div className="p-card__footer-row">
          <div className="p-card__price">{formatRupiah(product.price)}</div>
          {variant === 'inline-wa' ? (
            <button
              type="button"
              className="p-card__btn-inline"
              onClick={() => openProductWhatsApp(product)}
            >
              <WhatsAppIcon size={12} />
              <span>Pesan</span>
            </button>
          ) : (
            <button
              type="button"
              className="p-card__btn-inline"
              onClick={() => addToCart(product, 1)}
            >
              <ShoppingBag size={12} />
              <span>+ Keranjang</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
};
