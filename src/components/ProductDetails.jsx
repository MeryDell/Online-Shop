import { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router";
import { fetchProducts } from "../api/productsApi";
import JewelryLoader from "./Loader";

function ProductDetails() {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart, openCart } = useOutletContext();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sizeSelection, setSizeSelection] = useState({ productId: null, size: null });
  const selectedSize = sizeSelection.productId === productId ? sizeSelection.size : null;

  useEffect(() => {
    async function loadProduct() {
      setIsLoading(true);
      try {
        const products = await fetchProducts();
        const matchingProduct = products.find(
          (item) => item.id === Number(productId)
        );
        setProduct(matchingProduct ?? null);
      } catch {
        setProduct(null);
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();
  }, [productId]);

  if (isLoading) return <JewelryLoader />;

  if (!product) {
   
    return (
      <section className="p-8 text-[#f4ebd9]">
        <h1 className="text-2xl font-bold text-red-400">Product Not Found</h1>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-4 rounded-lg bg-[#7a1a33] px-4 py-2"
        >
          Back to Products
        </button>
      </section>
    );
  }

  const hasRealSizes =
    product.sizes?.length > 0 &&
    !product.sizes.includes("One Size") &&
    !product.sizes.includes("Adjustable");
  const isSizeMissing = hasRealSizes && !selectedSize;

  function handleAddToCart() {
    if (isSizeMissing) return;
    addToCart(product, selectedSize || "One Size");
    openCart();
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-10 text-[#f4ebd9] sm:px-8">
      <button
        type="button"
        onClick={() => navigate(location.state?.from ?? "/")}
        className="mb-6 text-sm uppercase tracking-widest text-[#d7c1a5] hover:text-white"
      >
        ← Go Back
      </button>

      <div className="flex max-h-[90vh] flex-col overflow-hidden rounded-2xl bg-[#1a1a1a] text-[#f4ebd9] shadow-2xl md:flex-row">
        <div className="flex w-full items-center justify-center bg-[#111] p-6 md:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="h-auto max-h-[400px] w-full rounded-lg object-contain shadow-lg"
          />
        </div>

        <div className="w-full overflow-y-auto p-8 md:w-1/2">
          <p className="mb-2 text-sm uppercase tracking-widest text-gray-400">{product.category}</p>
          <h1 className="mb-4 font-serif text-4xl">{product.title}</h1>
          <p className="mb-6 text-2xl font-bold">{product.price.toFixed(2)} EUR</p>
          <p className="mb-8 text-sm leading-relaxed text-gray-300">{product.description}</p>

          {hasRealSizes && (
            <div className="mb-8">
              <h2 className="mb-3 text-sm uppercase tracking-widest">
                Size <span className="text-red-400">*</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSizeSelection({ productId, size })}
                    aria-pressed={selectedSize === size}
                    className={`rounded border px-4 py-2 text-sm transition-colors ${
                      selectedSize === size
                        ? "border-[#d7c1a5] bg-[#d7c1a5]/10 text-[#d7c1a5]"
                        : "border-gray-600 hover:border-[#7a1a33] hover:bg-[#7a1a33]/20"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes?.includes("Adjustable") && (
            <div className="mb-8 rounded-lg border border-[#d7c1a5]/20 bg-[#d7c1a5]/10 p-3 text-sm text-[#d7c1a5]">
              ✨ This piece is adjustable to fit you perfectly.
            </div>
          )}

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isSizeMissing}
            className={`mb-8 w-full rounded-full py-4 text-lg font-bold transition-colors ${
              isSizeMissing
                ? "cursor-not-allowed bg-gray-600 text-gray-400"
                : "bg-[#7a1a33] text-white hover:bg-[#5a1225]"
            }`}
          >
            {isSizeMissing ? "Select a size first" : "Add to bag →"}
          </button>

          <div className="space-y-4 border-t border-gray-700 pt-4 text-sm">
            {[
              ["Material & Plating", product.details?.material],
              ["Stone Details", product.details?.stones],
              ["Care Guide", product.details?.care],
            ].map(([label, detail]) => (
              <details key={label} className="group cursor-pointer">
                <summary className="flex list-none items-center justify-between font-semibold">
                  {label}
                  <span className="transition-transform group-open:rotate-180">▼</span>
                </summary>
                <p className="mt-2 pl-2 text-gray-400">{detail}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
