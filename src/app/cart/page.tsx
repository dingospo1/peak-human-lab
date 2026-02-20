"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  const estimatedShipping = subtotal > 500 ? 0 : subtotal > 0 ? 49 : 0;
  const estimatedTax = Math.round(subtotal * 0.08 * 100) / 100;
  const estimatedTotal = subtotal + estimatedShipping + estimatedTax;

  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">Cart</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10">
        Your Cart
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <svg
            className="w-16 h-16 mx-auto text-text-secondary/30 mb-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <p className="text-text-secondary mb-6">Your cart is empty</p>
          <Link
            href="/products"
            className="inline-block bg-bg-dark text-text-light px-8 py-3 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Cart items */}
          <div className="lg:col-span-2">
            {/* Table header (desktop) */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-xs font-medium text-text-secondary uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <div className="divide-y divide-border">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="py-6 grid grid-cols-12 gap-4 items-center"
                >
                  {/* Product info */}
                  <div className="col-span-12 md:col-span-6 flex gap-4">
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative w-24 h-24 bg-zinc-100 rounded-xl overflow-hidden shrink-0"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        href={`/products/${item.slug}`}
                        className="text-sm font-medium hover:text-text-secondary transition-colors line-clamp-2"
                      >
                        {item.title}
                      </Link>
                      <p className="text-xs text-text-secondary mt-1">
                        {item.brand}
                      </p>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-xs text-text-secondary underline hover:text-red-500 transition-colors mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-4 md:col-span-2 flex justify-center">
                    <div className="flex items-center border border-border rounded-full">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="px-2.5 py-1.5 text-text-secondary hover:text-text-primary disabled:opacity-30 transition-colors"
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M20 12H4"
                          />
                        </svg>
                      </button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="px-2.5 py-1.5 text-text-secondary hover:text-text-primary transition-colors"
                      >
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Unit price */}
                  <div className="col-span-4 md:col-span-2 text-right">
                    <span className="text-sm">
                      ${item.price.toLocaleString("en-US")}
                    </span>
                  </div>

                  {/* Line total */}
                  <div className="col-span-4 md:col-span-2 text-right">
                    <span className="text-sm font-semibold">
                      $
                      {(item.price * item.quantity).toLocaleString("en-US")}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/products"
                className="text-sm text-text-secondary underline hover:text-text-primary transition-colors"
              >
                &larr; Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-bg-secondary rounded-2xl p-6 sticky top-32">
              <h2 className="text-lg font-semibold mb-6">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Subtotal</span>
                  <span className="font-medium">
                    ${subtotal.toLocaleString("en-US")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">
                    Estimated Shipping
                  </span>
                  <span className="font-medium">
                    {estimatedShipping === 0 ? (
                      <span className="text-text-primary font-semibold">Free</span>
                    ) : (
                      `$${estimatedShipping}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Estimated Tax</span>
                  <span className="font-medium">
                    ${estimatedTax.toLocaleString("en-US")}
                  </span>
                </div>
              </div>

              <div className="border-t border-border mt-4 pt-4">
                <div className="flex justify-between text-base font-semibold">
                  <span>Estimated Total</span>
                  <span>${estimatedTotal.toLocaleString("en-US")}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="block w-full text-center bg-bg-dark text-text-light py-3.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors mt-6"
              >
                Proceed to Checkout
              </Link>

              <div className="mt-4 flex items-center justify-center gap-3 text-xs text-text-secondary">
                <Link
                  href="/shipping"
                  className="underline hover:text-text-primary transition-colors"
                >
                  Shipping Policy
                </Link>
                <span>&middot;</span>
                <Link
                  href="/returns"
                  className="underline hover:text-text-primary transition-colors"
                >
                  Returns Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
