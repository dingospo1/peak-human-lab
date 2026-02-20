"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

// ── Types ───────────────────────────────────────────────────────────────────

interface OrderItem {
  title: string;
  brand: string;
  quantity: number;
  price: number;
  image: string;
}

interface Order {
  orderNumber: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  shippingMethod: string;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
}

// ── Content ─────────────────────────────────────────────────────────────────

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") || "PH-000000";
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("peakhumanlab_lastOrder");
      if (raw) {
        const parsed = JSON.parse(raw) as Order;
        setOrder(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-10 md:py-16">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 rounded-full bg-bg-secondary mx-auto mb-5 flex items-center justify-center">
          <svg className="w-8 h-8 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2">
          Order confirmed
        </h1>
        <p className="text-text-secondary text-sm">
          Demo checkout &mdash; no charge has been made.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Order number */}
        <div className="bg-bg-secondary rounded-lg px-5 py-4 mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs text-text-secondary uppercase tracking-wider mb-0.5">Order number</p>
            <p className="text-lg font-semibold">{orderNumber}</p>
          </div>
          {order?.email && (
            <div className="text-right">
              <p className="text-xs text-text-secondary mb-0.5">Confirmation sent to</p>
              <p className="text-sm font-medium">{order.email}</p>
            </div>
          )}
        </div>

        {order && (
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {/* Shipping details */}
            <div>
              <h2 className="text-sm font-semibold mb-3">Shipping address</h2>
              <div className="text-sm text-text-secondary space-y-0.5">
                <p className="text-text-primary font-medium">{order.firstName} {order.lastName}</p>
                <p>{order.address1}</p>
                {order.address2 && <p>{order.address2}</p>}
                <p>{order.city}, {order.state} {order.zip}</p>
                <p>United States</p>
              </div>
            </div>

            {/* Shipping method */}
            <div>
              <h2 className="text-sm font-semibold mb-3">Shipping method</h2>
              <p className="text-sm text-text-secondary">
                {order.shippingMethod === "freight"
                  ? "Freight Shipping (10\u201325 business days, curbside)"
                  : "Standard Shipping (3\u20138 business days)"}
              </p>
              <p className="text-sm font-medium mt-1">
                {order.shippingCost === 0 ? "Free" : `$${order.shippingCost}`}
              </p>
            </div>
          </div>
        )}

        {/* Items */}
        {order && order.items.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold mb-4">Items ordered</h2>
            <div className="divide-y divide-border">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 py-3">
                  <div className="relative w-14 h-14 bg-zinc-100 rounded-lg overflow-hidden shrink-0 border border-border/50">
                    <Image src={item.image} alt={item.title} fill className="object-cover" sizes="56px" />
                    {item.quantity > 1 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-bg-dark text-text-light text-[10px] rounded-full flex items-center justify-center font-medium">
                        {item.quantity}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                    <p className="text-xs text-text-secondary">{item.brand}</p>
                  </div>
                  <span className="text-sm font-medium shrink-0">
                    ${(item.price * item.quantity).toLocaleString("en-US")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Totals */}
        {order && (
          <div className="bg-bg-secondary rounded-lg p-5 mb-10">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Subtotal</span>
                <span className="font-medium">${order.subtotal.toLocaleString("en-US")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Shipping</span>
                <span className="font-medium">
                  {order.shippingCost === 0 ? "Free" : `$${order.shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Estimated tax</span>
                <span className="font-medium">${order.tax.toLocaleString("en-US")}</span>
              </div>
              <div className="border-t border-border/60 pt-2 mt-2">
                <div className="flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span>${order.total.toLocaleString("en-US")}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <Link
            href="/products"
            className="inline-block bg-bg-dark text-text-light px-8 py-3 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="inline-block border border-border px-8 py-3 rounded-full text-sm font-medium hover:bg-bg-secondary transition-colors"
          >
            Back to Home
          </Link>
        </div>

        {/* Policy links */}
        <div className="flex items-center justify-center gap-4 text-xs text-text-secondary">
          <Link href="/shipping" className="underline hover:text-text-primary transition-colors">
            Shipping Policy
          </Link>
          <Link href="/returns" className="underline hover:text-text-primary transition-colors">
            Returns Policy
          </Link>
          <Link href="/contact" className="underline hover:text-text-primary transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Page export ─────────────────────────────────────────────────────────────

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-20 text-center">
          <p className="text-text-secondary">Loading...</p>
        </div>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  );
}
