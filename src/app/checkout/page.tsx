"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

// ── Constants ──────────────────────────────────────────────────────────────

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY",
];

const STATE_NAMES: Record<string, string> = {
  AL:"Alabama",AK:"Alaska",AZ:"Arizona",AR:"Arkansas",CA:"California",
  CO:"Colorado",CT:"Connecticut",DE:"Delaware",FL:"Florida",GA:"Georgia",
  HI:"Hawaii",ID:"Idaho",IL:"Illinois",IN:"Indiana",IA:"Iowa",KS:"Kansas",
  KY:"Kentucky",LA:"Louisiana",ME:"Maine",MD:"Maryland",MA:"Massachusetts",
  MI:"Michigan",MN:"Minnesota",MS:"Mississippi",MO:"Missouri",MT:"Montana",
  NE:"Nebraska",NV:"Nevada",NH:"New Hampshire",NJ:"New Jersey",NM:"New Mexico",
  NY:"New York",NC:"North Carolina",ND:"North Dakota",OH:"Ohio",OK:"Oklahoma",
  OR:"Oregon",PA:"Pennsylvania",RI:"Rhode Island",SC:"South Carolina",
  SD:"South Dakota",TN:"Tennessee",TX:"Texas",UT:"Utah",VT:"Vermont",
  VA:"Virginia",WA:"Washington",WV:"West Virginia",WI:"Wisconsin",WY:"Wyoming",
};

const OVERSIZED_TYPES = new Set(["sauna", "hbot", "ice-bath"]);

function isOversized(productType?: string): boolean {
  return !!productType && OVERSIZED_TYPES.has(productType);
}

// ── Input class helper ─────────────────────────────────────────────────────

const inputBase =
  "w-full border rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-text-primary/10 focus:border-text-secondary transition-shadow";
const inputOk = `${inputBase} border-border`;
const inputErr = `${inputBase} border-red-400 ring-2 ring-red-100`;

// ── Main component ─────────────────────────────────────────────────────────

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();

  // Form state
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [usState, setUsState] = useState("");
  const [zip, setZip] = useState("");
  const [shippingMethod, setShippingMethod] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);

  const [placing, setPlacing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mobileOrderOpen, setMobileOrderOpen] = useState(false);

  const firstErrorRef = useRef<HTMLDivElement>(null);

  // Detect oversized items and auto-select shipping method
  const hasOversized = items.some((item) => isOversized(item.productType));

  useEffect(() => {
    if (!shippingMethod) {
      setShippingMethod(hasOversized ? "freight" : "standard");
    }
  }, [hasOversized, shippingMethod]);

  // Derived values
  const shippingCost = shippingMethod === "freight" ? 199 : subtotal > 500 ? 0 : 49;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shippingCost + tax;

  // ── Validation ───────────────────────────────────────────────────────────

  function validate(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email";
    if (!firstName.trim()) errs.firstName = "First name is required";
    if (!lastName.trim()) errs.lastName = "Last name is required";
    if (!address1.trim()) errs.address1 = "Address is required";
    if (!city.trim()) errs.city = "City is required";
    if (!usState) errs.usState = "State is required";
    if (!zip.trim()) errs.zip = "ZIP code is required";
    if (!shippingMethod) errs.shippingMethod = "Select a shipping method";
    if (!cardName.trim()) errs.cardName = "Name on card is required";
    if (!cardNumber.trim()) errs.cardNumber = "Card number is required";
    if (!cardExpiry.trim()) errs.cardExpiry = "Expiry is required";
    if (!cardCvc.trim()) errs.cardCvc = "CVC is required";
    return errs;
  }

  function handlePlaceOrder() {
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      // Scroll to first error
      setTimeout(() => {
        const firstErrKey = Object.keys(errs)[0];
        const el = document.getElementById(`field-${firstErrKey}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          const input = el.querySelector("input, select");
          if (input) (input as HTMLElement).focus();
        }
      }, 50);
      return;
    }

    setPlacing(true);

    const orderNumber = `PH-${String(Math.floor(100000 + Math.random() * 900000))}`;

    // Save order to localStorage for confirmation page
    const order = {
      orderNumber,
      email,
      phone,
      firstName,
      lastName,
      address1,
      address2,
      city,
      state: usState,
      zip,
      shippingMethod,
      items: items.map((i) => ({
        title: i.title,
        brand: i.brand,
        quantity: i.quantity,
        price: i.price,
        image: i.image,
      })),
      subtotal,
      shippingCost,
      tax,
      total,
    };

    try {
      localStorage.setItem("peakhumanlab_lastOrder", JSON.stringify(order));
    } catch {
      // ignore
    }

    setTimeout(() => {
      clearCart();
      router.push(`/order-confirmation?order=${orderNumber}`);
    }, 1500);
  }

  // ── Error helper ─────────────────────────────────────────────────────────

  function fieldError(key: string) {
    if (!errors[key]) return null;
    return <p className="text-xs text-red-500 mt-1">{errors[key]}</p>;
  }

  function fc(key: string) {
    return errors[key] ? inputErr : inputOk;
  }

  // ── Empty cart guard ─────────────────────────────────────────────────────

  if (items.length === 0 && !placing) {
    return (
      <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">Your cart is empty</h1>
        <p className="text-text-secondary mb-6">Add some products before checking out.</p>
        <Link
          href="/products"
          className="inline-block bg-bg-dark text-text-light px-8 py-3 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-6 md:py-10">
      {/* Page title */}
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
        Checkout
      </h1>

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
        {/* ── Left column: All form sections ──────────────────────────────── */}
        <div className="lg:col-span-3">

          {/* ─── 1. Contact Information ──────────────────────────────────── */}
          <section className="mb-8">
            <h2 className="text-base font-semibold mb-4">Contact information</h2>
            <div className="space-y-3">
              <div id="field-email" ref={firstErrorRef}>
                <label className="block text-sm text-text-secondary mb-1">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors((p) => { const n = { ...p }; delete n.email; return n; }); }}
                  placeholder="you@example.com"
                  className={fc("email")}
                />
                {fieldError("email")}
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">
                  Phone <span className="text-text-muted">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                  className={inputOk}
                />
              </div>
            </div>
          </section>

          <hr className="border-border mb-8" />

          {/* ─── 2. Shipping Address ─────────────────────────────────────── */}
          <section className="mb-8">
            <h2 className="text-base font-semibold mb-4">Shipping address</h2>
            <div className="space-y-3">
              {/* Country (fixed) */}
              <div>
                <label className="block text-sm text-text-secondary mb-1">Country</label>
                <input
                  type="text"
                  value="United States"
                  disabled
                  className="w-full border border-border rounded-lg px-3.5 py-2.5 text-sm bg-bg-secondary text-text-secondary cursor-not-allowed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div id="field-firstName">
                  <label className="block text-sm text-text-secondary mb-1">First name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => { setFirstName(e.target.value); setErrors((p) => { const n = { ...p }; delete n.firstName; return n; }); }}
                    className={fc("firstName")}
                  />
                  {fieldError("firstName")}
                </div>
                <div id="field-lastName">
                  <label className="block text-sm text-text-secondary mb-1">Last name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => { setLastName(e.target.value); setErrors((p) => { const n = { ...p }; delete n.lastName; return n; }); }}
                    className={fc("lastName")}
                  />
                  {fieldError("lastName")}
                </div>
              </div>

              <div id="field-address1">
                <label className="block text-sm text-text-secondary mb-1">Address</label>
                <input
                  type="text"
                  value={address1}
                  onChange={(e) => { setAddress1(e.target.value); setErrors((p) => { const n = { ...p }; delete n.address1; return n; }); }}
                  placeholder="123 Main St"
                  className={fc("address1")}
                />
                {fieldError("address1")}
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-1">
                  Apartment, suite, etc. <span className="text-text-muted">(optional)</span>
                </label>
                <input
                  type="text"
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                  className={inputOk}
                />
              </div>

              <div className="grid grid-cols-6 gap-3">
                <div className="col-span-6 sm:col-span-2" id="field-city">
                  <label className="block text-sm text-text-secondary mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => { setCity(e.target.value); setErrors((p) => { const n = { ...p }; delete n.city; return n; }); }}
                    className={fc("city")}
                  />
                  {fieldError("city")}
                </div>
                <div className="col-span-3 sm:col-span-2" id="field-usState">
                  <label className="block text-sm text-text-secondary mb-1">State</label>
                  <select
                    value={usState}
                    onChange={(e) => { setUsState(e.target.value); setErrors((p) => { const n = { ...p }; delete n.usState; return n; }); }}
                    className={fc("usState")}
                  >
                    <option value="">Select</option>
                    {US_STATES.map((s) => (
                      <option key={s} value={s}>{STATE_NAMES[s] || s}</option>
                    ))}
                  </select>
                  {fieldError("usState")}
                </div>
                <div className="col-span-3 sm:col-span-2" id="field-zip">
                  <label className="block text-sm text-text-secondary mb-1">ZIP code</label>
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => { setZip(e.target.value); setErrors((p) => { const n = { ...p }; delete n.zip; return n; }); }}
                    placeholder="10001"
                    maxLength={10}
                    className={fc("zip")}
                  />
                  {fieldError("zip")}
                </div>
              </div>
            </div>
          </section>

          <hr className="border-border mb-8" />

          {/* ─── 3. Shipping Method ──────────────────────────────────────── */}
          <section className="mb-8" id="field-shippingMethod">
            <h2 className="text-base font-semibold mb-4">Shipping method</h2>
            <div className="space-y-2">
              <label
                className={`flex items-center justify-between p-3.5 rounded-lg border cursor-pointer transition-colors ${
                  shippingMethod === "standard"
                    ? "border-text-primary bg-bg-secondary"
                    : "border-border hover:border-text-secondary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    shippingMethod === "standard" ? "border-text-primary" : "border-border"
                  }`}>
                    {shippingMethod === "standard" && <div className="w-2 h-2 rounded-full bg-bg-dark" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">Standard Shipping</p>
                    <p className="text-xs text-text-secondary">3&ndash;8 business days</p>
                  </div>
                </div>
                <span className="text-sm font-medium">
                  {subtotal > 500 ? <span className="text-text-primary font-semibold">Free</span> : "$49"}
                </span>
                <input
                  type="radio"
                  name="shipping"
                  value="standard"
                  checked={shippingMethod === "standard"}
                  onChange={() => setShippingMethod("standard")}
                  className="sr-only"
                />
              </label>

              <label
                className={`flex items-center justify-between p-3.5 rounded-lg border cursor-pointer transition-colors ${
                  shippingMethod === "freight"
                    ? "border-text-primary bg-bg-secondary"
                    : "border-border hover:border-text-secondary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    shippingMethod === "freight" ? "border-text-primary" : "border-border"
                  }`}>
                    {shippingMethod === "freight" && <div className="w-2 h-2 rounded-full bg-bg-dark" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">Freight Shipping</p>
                    <p className="text-xs text-text-secondary">10&ndash;25 business days &middot; Curbside delivery</p>
                  </div>
                </div>
                <span className="text-sm font-medium">$199</span>
                <input
                  type="radio"
                  name="shipping"
                  value="freight"
                  checked={shippingMethod === "freight"}
                  onChange={() => setShippingMethod("freight")}
                  className="sr-only"
                />
              </label>
            </div>
            {hasOversized && (
              <p className="text-xs text-text-secondary mt-2">
                Your cart contains oversized items. Freight shipping is recommended.
              </p>
            )}
            {fieldError("shippingMethod")}
          </section>

          <hr className="border-border mb-8" />

          {/* ─── 4. Payment ──────────────────────────────────────────────── */}
          <section className="mb-8">
            <h2 className="text-base font-semibold mb-1">Payment</h2>
            <p className="text-xs text-text-secondary mb-4">
              Demo checkout &mdash; no payment will be processed.
            </p>
            <div className="space-y-3">
              <div id="field-cardName">
                <label className="block text-sm text-text-secondary mb-1">Name on card</label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => { setCardName(e.target.value); setErrors((p) => { const n = { ...p }; delete n.cardName; return n; }); }}
                  placeholder="Jane Doe"
                  className={fc("cardName")}
                />
                {fieldError("cardName")}
              </div>
              <div id="field-cardNumber">
                <label className="block text-sm text-text-secondary mb-1">Card number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => { setCardNumber(e.target.value); setErrors((p) => { const n = { ...p }; delete n.cardNumber; return n; }); }}
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  className={`${fc("cardNumber")} font-mono`}
                />
                {fieldError("cardNumber")}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div id="field-cardExpiry">
                  <label className="block text-sm text-text-secondary mb-1">Expiry date</label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => { setCardExpiry(e.target.value); setErrors((p) => { const n = { ...p }; delete n.cardExpiry; return n; }); }}
                    placeholder="MM / YY"
                    maxLength={7}
                    className={`${fc("cardExpiry")} font-mono`}
                  />
                  {fieldError("cardExpiry")}
                </div>
                <div id="field-cardCvc">
                  <label className="block text-sm text-text-secondary mb-1">Security code</label>
                  <input
                    type="text"
                    value={cardCvc}
                    onChange={(e) => { setCardCvc(e.target.value); setErrors((p) => { const n = { ...p }; delete n.cardCvc; return n; }); }}
                    placeholder="CVC"
                    maxLength={4}
                    className={`${fc("cardCvc")} font-mono`}
                  />
                  {fieldError("cardCvc")}
                </div>
              </div>

              {/* Billing same as shipping */}
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={billingSameAsShipping}
                  onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                  className="w-4 h-4 rounded border-border text-text-primary focus:ring-text-primary/20"
                />
                <span className="text-sm text-text-secondary">Billing address same as shipping</span>
              </label>
            </div>
          </section>

          <hr className="border-border mb-8" />

          {/* ─── Place Order ─────────────────────────────────────────────── */}
          <section className="mb-4">
            {Object.keys(errors).length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-4">
                <p className="text-sm text-red-600 font-medium">
                  Please fix the highlighted fields above to continue.
                </p>
              </div>
            )}

            <button
              onClick={handlePlaceOrder}
              disabled={placing}
              className="w-full bg-bg-dark text-text-light py-4 rounded-full text-sm font-semibold hover:bg-accent-hover transition-colors disabled:opacity-60"
            >
              {placing ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing order&hellip;
                </span>
              ) : (
                `Place order \u2014 $${total.toLocaleString("en-US")}`
              )}
            </button>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-text-secondary mt-4">
              <Link href="/shipping" className="underline hover:text-text-primary transition-colors">Shipping Policy</Link>
              <span>&middot;</span>
              <Link href="/returns" className="underline hover:text-text-primary transition-colors">Returns Policy</Link>
              <span>&middot;</span>
              <Link href="/terms" className="underline hover:text-text-primary transition-colors">Terms of Service</Link>
            </div>
          </section>
        </div>

        {/* ── Right column: Order Summary ──────────────────────────────────── */}
        <div className="lg:col-span-2 order-first lg:order-last">
          {/* Mobile: collapsible summary */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setMobileOrderOpen(!mobileOrderOpen)}
              className="w-full flex items-center justify-between bg-bg-secondary rounded-lg px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="text-sm font-medium">
                  {mobileOrderOpen ? "Hide" : "Show"} order summary ({items.length})
                </span>
                <svg className={`w-4 h-4 transition-transform text-text-secondary ${mobileOrderOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <span className="text-sm font-semibold">${total.toLocaleString("en-US")}</span>
            </button>
            {mobileOrderOpen && (
              <div className="bg-bg-secondary rounded-b-lg -mt-1 px-4 pb-4 pt-2">
                <OrderSummaryBody items={items} subtotal={subtotal} shippingCost={shippingCost} tax={tax} total={total} />
              </div>
            )}
          </div>

          {/* Desktop: sticky sidebar */}
          <div className="hidden lg:block">
            <div className="bg-bg-secondary rounded-lg p-5 sticky top-6">
              <h3 className="text-base font-semibold mb-4">Order summary</h3>
              <OrderSummaryBody items={items} subtotal={subtotal} shippingCost={shippingCost} tax={tax} total={total} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Order Summary Body (shared between mobile & desktop) ────────────────────

function OrderSummaryBody({
  items,
  subtotal,
  shippingCost,
  tax,
  total,
}: {
  items: { productId: string; title: string; image: string; quantity: number; price: number }[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
}) {
  return (
    <>
      <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
        {items.map((item) => (
          <div key={item.productId} className="flex items-center gap-3">
            <div className="relative w-12 h-12 bg-zinc-100 rounded-lg overflow-hidden shrink-0 border border-border/50">
              <Image src={item.image} alt={item.title} fill className="object-cover" sizes="48px" />
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-bg-dark text-text-light text-[9px] rounded-full flex items-center justify-center font-medium leading-none">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium leading-snug line-clamp-2">{item.title}</p>
            </div>
            <span className="text-xs font-semibold shrink-0">${(item.price * item.quantity).toLocaleString("en-US")}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-border/60 pt-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-text-secondary">Subtotal</span>
          <span className="font-medium">${subtotal.toLocaleString("en-US")}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Shipping</span>
          <span className="font-medium">
            {shippingCost === 0 ? <span className="text-text-primary font-semibold">Free</span> : `$${shippingCost}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Estimated tax</span>
          <span className="font-medium">${tax.toLocaleString("en-US")}</span>
        </div>
      </div>

      <div className="border-t border-border/60 mt-3 pt-3">
        <div className="flex justify-between text-base font-semibold">
          <span>Total</span>
          <span>${total.toLocaleString("en-US")}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-3 text-[11px] text-text-secondary">
        <Link href="/shipping" className="underline hover:text-text-primary transition-colors">Shipping</Link>
        <span>&middot;</span>
        <Link href="/returns" className="underline hover:text-text-primary transition-colors">Returns</Link>
      </div>
    </>
  );
}
