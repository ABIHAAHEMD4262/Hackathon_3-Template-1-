"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import AddToCartButton from "./AddToCartButton";
import { Product } from "../../types/products";

// Where the size app runs. Set NEXT_PUBLIC_SIZE_API_URL in .env.local to use
// the one on your computer, e.g. http://localhost:3000.
const SIZE_API = process.env.NEXT_PUBLIC_SIZE_API_URL || "https://sizerecommendationidea.vercel.app";

// Which size chart each product category uses.
const CHART_BY_CATEGORY: Record<string, string> = {
  shirt: "mens-shirt",
  tshirt: "mens-tshirt",
  hoodie: "mens-hoodie",
  jeans: "mens-bottoms",
  short: "mens-bottoms",
};

interface SizeWidgetApi {
  mount(options: {
    target: HTMLElement;
    chartId: string;
    availableSizes?: string[];
    onResult?: (result: { recommendedSize: string }) => void;
  }): { destroy(): void };
}

declare global {
  interface Window {
    SizeWidget?: SizeWidgetApi;
  }
}

export default function SizePicker({ product }: { product: Product }) {
  const { sizes, category } = product;
  const hasSizes = sizes?.length > 0;
  const [selected, setSelected] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const chartId = CHART_BY_CATEGORY[category];

  useEffect(() => {
    if (!ready || !chartId || !widgetRef.current || !window.SizeWidget) return;
    const widget = window.SizeWidget.mount({
      target: widgetRef.current,
      chartId,
      availableSizes: sizes,
      onResult: (result) => setSelected(result.recommendedSize),
    });
    return () => widget.destroy();
  }, [ready, chartId, sizes]);

  return (
    <div>
      {hasSizes && (
      <>
      {SIZE_API && chartId && (
        <Script src={`${SIZE_API}/widget/widget.js`} onReady={() => setReady(true)} />
      )}
      <div className="flex items-center justify-between mt-6">
        <p className="font-semibold text-lg text-gray-800">Choose Size:</p>
        <div ref={widgetRef} />
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            aria-pressed={selected === size}
            onClick={() => setSelected(size)}
            className={`px-4 py-2 border rounded-full cursor-pointer hover:bg-blue-500 hover:text-white transition-all duration-200 ${
              selected === size ? "bg-blue-600 border-blue-600 text-white" : "border-gray-300 bg-gray-100"
            }`}
          >
            {size}
          </button>
        ))}
      </div>
      </>
      )}
      <AddToCartButton product={product} size={selected} />
    </div>
  );
}
