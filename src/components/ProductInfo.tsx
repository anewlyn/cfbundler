type ProductInfoProps = {
  customProduct: {
    preferTagline?: boolean;
    tagline?: string | null;
  };
  variantTitle: string;
};

const ProductInfo = ({ customProduct, variantTitle }: ProductInfoProps) => {
  const tagline = customProduct.preferTagline ? customProduct.tagline?.trim() : '';
  const title = variantTitle?.trim();
  const variant = title && title.toLowerCase() !== 'default title' ? title : '';
  const showTagline = tagline && tagline.toLowerCase() !== variant.toLowerCase();

  if (!showTagline && !variant) return null;

  return (
    <div className="product-info">
      {showTagline && <span className="d-block">{tagline}</span>}
      {variant && <span className="product-variant-title">{variant}</span>}
    </div>
  );
};

export default ProductInfo;
