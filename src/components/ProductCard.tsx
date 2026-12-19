import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, SquareArrowOutUpRight } from 'lucide-react';
import type { Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice, computeDiscountPercent, toPersianDigits } from '../utils/format';

interface ProductCardProps {
  product: Product;
  highlight?: boolean;
  onBeforeNavigate?: () => boolean;
}

export function ProductCard({
  product,
  highlight = false,
  onBeforeNavigate,
}: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart, wishlistIds, toggleWishlist } = useStore();

  const defaultVariant =
    product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
  const isAvailable = totalStock > 0;
  const isWishlisted = wishlistIds.includes(product.id);

  const discountPercent = defaultVariant.originalPrice
    ? computeDiscountPercent(defaultVariant.originalPrice, defaultVariant.price)
    : 0;

  // Unique color swatches from variants
  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorHex, v])).values()
  ).slice(0, 4);

  const productPath = `/product/${product.id}`;

  const handleLinkClick = (e: React.MouseEvent) => {
    if (onBeforeNavigate && !onBeforeNavigate()) {
      e.preventDefault();
    }
  };

  const handleActionClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (product.hasVariants || !isAvailable) {
      navigate(productPath);
      return;
    }
    addToCart(product.id, defaultVariant.id, 1);
  };

  const actionLabel = product.hasVariants
    ? `انتخاب سایز و مشاهده ${product.title}`
    : isAvailable
      ? `افزودن سریع ${product.title} به سبد خرید`
      : `مشاهده آرشیو ${product.title} (فروخته‌شده)`;

  const actionTooltip = product.hasVariants
    ? 'انتخاب سایز و جزئیات'
    : isAvailable
      ? 'افزودن به سبد خرید'
      : 'مشاهده جزئیات (فروخته‌شده)';

  const stockLabel = !isAvailable
    ? 'فروخته‌شده'
    : totalStock === 1
      ? 'فقط ۱ عدد موجود'
      : `${toPersianDigits(totalStock)} عدد موجود`;

  return (
    <article
      className={`relative bg-[var(--brand-surface)] rounded-[20px] p-3.5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        highlight
          ? 'ring-2 ring-[var(--brand-primary)] border border-transparent'
          : 'border border-[var(--brand-border)]'
      }`}
    >
      {/* Top Image Frame with Status Overlay & Wishlist */}
      <div className="relative mb-2">
        {!isAvailable ? (
          <span className="absolute top-2 right-2 z-10 px-2.5 py-1 rounded-lg bg-[var(--brand-dark)]/90 text-[var(--brand-cream)] text-[10px] font-bold">
            فروخته‌شده
          </span>
        ) : (
          product.specialBadge && (
            <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-lg bg-[var(--brand-primary)] text-[var(--brand-cream)] text-[10px] font-bold">
              {product.specialBadge}
            </span>
          )
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          aria-pressed={isWishlisted}
          className={`absolute top-2 left-2 z-10 w-8 h-8 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
              : 'bg-white/90 border-[var(--brand-border)] text-[var(--brand-muted)] hover:text-[var(--brand-primary)]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Color Swatches Indicator on Side */}
        {uniqueColors.length > 0 && isAvailable && (
          <div
            className="absolute bottom-2 right-2 z-10 flex items-center gap-1 bg-white/90 backdrop-blur-xs rounded-full px-1.5 py-1 border border-[var(--brand-border)]/70"
            aria-label="رنگ‌های موجود"
          >
            {uniqueColors.map((v) => (
              <span
                key={v.id}
                title={v.colorName}
                className="w-2.5 h-2.5 rounded-full border border-black/15"
                style={{ backgroundColor: v.colorHex }}
              />
            ))}
          </div>
        )}

        {/* Product Image Link */}
        <Link
          to={productPath}
          onClick={handleLinkClick}
          className="block w-full aspect-square rounded-2xl bg-[#F5F2EB] overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03] ${
              !isAvailable ? 'grayscale-[55%] opacity-75' : ''
            }`}
            referrerPolicy="no-referrer"
          />
        </Link>
      </div>

      {/* Title & Clean Stock Status */}
      <div className="flex flex-col gap-1.5 mb-2">
        <Link
          to={productPath}
          onClick={handleLinkClick}
          className="text-[13px] sm:text-sm font-semibold text-[var(--brand-text)] hover:text-[var(--brand-primary)] transition-colors leading-snug line-clamp-2 min-h-[2.55rem]"
        >
          <bdi>{product.title}</bdi>
        </Link>

        <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--brand-muted)]">
          <span className="truncate">{product.categoryLabel}</span>
          <span
            className={`shrink-0 font-semibold tabular-nums ${
              isAvailable ? 'text-[var(--brand-secondary)]' : 'text-[var(--brand-primary)]'
            }`}
          >
            {stockLabel}
          </span>
        </div>
      </div>

      {/* Bottom Price & Compact Icon Action Bar (Strictly Separated, No Overlap) */}
      <div className="flex items-end justify-between gap-2 pt-2.5 mt-auto border-t border-[var(--brand-border)]/70 min-h-[58px]">
        <div className="min-w-0 flex-1 flex flex-col justify-end gap-1">
          {isAvailable && discountPercent > 0 && defaultVariant.originalPrice && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-1.5 py-0.5 rounded-md bg-[var(--brand-primary)] text-[var(--brand-cream)] text-[10px] font-bold leading-none tabular-nums">
                %{toPersianDigits(discountPercent)}
              </span>
              <bdi className="text-[11px] text-[var(--brand-muted)] line-through tabular-nums leading-none">
                {formatPrice(defaultVariant.originalPrice)}
              </bdi>
            </div>
          )}

          {isAvailable ? (
            <div className="flex items-baseline gap-1 flex-wrap">
              <bdi className="text-sm sm:text-[15px] font-extrabold text-[var(--brand-text)] tabular-nums leading-none">
                {formatPrice(defaultVariant.price)}
              </bdi>
              <span className="text-[11px] font-medium text-[var(--brand-muted)] shrink-0 leading-none">
                تومان
              </span>
            </div>
          ) : (
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs sm:text-sm font-bold text-[var(--brand-muted)] leading-none">
                فروخته‌شده
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleActionClick}
          aria-label={actionLabel}
          title={actionTooltip}
          className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
            isAvailable
              ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-[var(--brand-cream)]'
              : 'bg-[var(--brand-surface-alt)] text-[var(--brand-muted)] hover:bg-[var(--brand-dark)] hover:text-[var(--brand-cream)]'
          }`}
        >
          <SquareArrowOutUpRight className="w-[18px] h-[18px]" strokeWidth={1.8} />
        </button>
      </div>
    </article>
  );
}
