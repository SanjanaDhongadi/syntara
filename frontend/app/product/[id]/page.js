'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, toggleFavorite, selectIsInCart, selectIsFavorite } from '@/store/cartSlice';
import { useToast } from '@/components/Toast';
import { products } from '@/lib/products';
import PersonalizationPanel from '@/components/PersonalizationPanel';

export default function ProductDetail() {
  const params = useParams();
  const productId = parseInt(params.id);
  const product = products.find((p) => p.id === productId);

  const dispatch = useDispatch();
  const inCart = useSelector(selectIsInCart(productId));
  const loved = useSelector(selectIsFavorite(productId));
  const { showToast } = useToast();

  const [customization, setCustomization] = useState(null);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center animate-fade-in">
          <span className="text-7xl mb-6 inline-block">🔍</span>
          <h2 className="text-2xl font-playfair font-bold text-brown-deep">Product Not Found</h2>
          <p className="mt-2 font-montserrat text-brown-muted">The product you're looking for doesn't exist.</p>
          <Link href="/catalog" className="btn-primary mt-6 inline-block">Back to Catalog</Link>
        </div>
      </div>
    );
  }

  const currentPrice = customization ? customization.totalPrice : product.price;

  const handleAddToCart = () => {
    if (inCart) return;
    dispatch(addItem({ ...product, customization: customization?.values, price: currentPrice }));
    showToast(`${product.name} added to cart`, 'success');
  };

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(product));
    showToast(
      loved ? 'Removed from favorites' : `${product.name} added to favorites`,
      loved ? 'info' : 'success'
    );
  };

  return (
    <div className="page-container max-w-6xl flex-1 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 animate-fade-in">
        <ol className="flex items-center gap-2 text-sm font-montserrat text-brown-muted">
          <li><Link href="/" className="hover:text-terracotta transition-colors">Home</Link></li>
          <li>/</li>
          <li><Link href="/catalog" className="hover:text-terracotta transition-colors">Catalog</Link></li>
          <li>/</li>
          <li className="text-brown-deep font-medium">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-fade-in-up">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="card overflow-hidden aspect-square bg-beige flex items-center justify-center">
            {(product.image_url || product.image) ? (
              <img
                src={product.image_url || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-[120px]">{product.emoji}</span>
            )}
          </div>
          {/* Stock Indicator */}
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-sage' : product.stock > 0 ? 'bg-gold' : 'bg-red-500'}`} />
            <span className="text-sm font-montserrat text-brown-muted">
              {product.stock > 10 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Out of Stock'}
            </span>
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-montserrat text-sage font-medium bg-sage/10 px-2 py-1 rounded-full">{product.category}</span>
              <span className="text-xs font-montserrat text-brown-muted bg-border/50 px-2 py-1 rounded-full">{product.occasion}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-playfair font-bold text-brown-deep">{product.name}</h1>
            <p className="mt-4 font-montserrat text-brown-muted leading-relaxed">{product.description}</p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-montserrat font-bold text-terracotta">₹{currentPrice.toLocaleString('en-IN')}</span>
            {product.leadTime && (
              <span className="text-sm font-montserrat text-brown-muted">· {product.leadTime}</span>
            )}
          </div>

          {/* Personalization Engine */}
          {product.is_customizable && product.customOptions && (
            <div className="card p-6">
              <PersonalizationPanel product={product} onCustomizationChange={setCustomization} />
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={handleAddToCart}
              disabled={inCart || product.stock === 0}
              className="btn-primary flex-1 py-4 text-base"
              id="product-add-to-cart"
            >
              {inCart ? '✓ In Cart' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button
              type="button"
              onClick={handleToggleFavorite}
              className={`inline-flex min-h-[2.75rem] flex-1 items-center justify-center gap-2 rounded-xl border-2 px-6 py-3 font-montserrat font-medium transition-all duration-200 sm:flex-initial sm:min-w-[10rem]
                ${loved
                  ? 'border-red-400 bg-red-50 text-red-500'
                  : 'border-border text-brown-muted hover:border-terracotta/30 hover:text-brown-deep'}`}
              id="product-favorite"
            >
              <svg className={`w-5 h-5 ${loved ? 'fill-red-500' : ''}`} fill={loved ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              {loved ? 'Loved' : 'Favorite'}
            </button>
          </div>

          {/* Product Info Grid */}
          <div className="grid grid-cols-2 gap-3 pt-4">
            {[
              { icon: '📦', label: 'Free Shipping', desc: 'On all orders' },
              { icon: '🎁', label: 'Gift Ready', desc: 'Beautiful packaging' },
              { icon: '🔄', label: 'Easy Returns', desc: '7-day policy' },
              { icon: '✨', label: 'Handmade', desc: 'By skilled artisans' },
            ].map((info) => (
              <div key={info.label} className="flex items-center gap-3 p-3 rounded-xl bg-beige/50">
                <span className="text-xl">{info.icon}</span>
                <div>
                  <div className="text-xs font-montserrat font-medium text-brown-deep">{info.label}</div>
                  <div className="text-xs font-montserrat text-brown-muted">{info.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
