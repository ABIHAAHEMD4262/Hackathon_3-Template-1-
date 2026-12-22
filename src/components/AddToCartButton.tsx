"use client";

import Swal from "sweetalert2";
import { addToCart } from "@/app/actions/action";
import { Product } from "../../types/products";

export default function AddToCartButton({ product, size }: { product: Product; size: string | null }) {
  const handleClick = () => {
    if (product.sizes?.length > 0 && !size) {
      Swal.fire({ icon: "info", title: "Please choose a size first" });
      return;
    }
    addToCart(product, size ?? undefined);
    // Same message as the shop page.
    Swal.fire({
      position: "top-right",
      icon: "success",
      title: `${product.name}${size ? ` (${size})` : ""} added to cart`,
      showConfirmButton: false,
      timer: 1000,
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-200 ease-in-out mt-8"
    >
      Add to Cart
    </button>
  );
}
