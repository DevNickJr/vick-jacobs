"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  Landmark,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/app/providers/cart-provider";
import { useCreateOrder } from "@/app/hooks/use-shop";
import { buildWhatsAppUrl, formatNaira } from "@/app/lib/utils";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import type { RtwOrderResponse } from "@/app/types/atelier";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotalNgn,
  } = useCart();

  const [step, setStep] = useState<"bag" | "checkout" | "payment">("bag");
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [state, setState] = useState("Bayelsa");
  const [orderReceipt, setOrderReceipt] = useState<RtwOrderResponse | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const createOrder = useCreateOrder();

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) return;

    const response = await createOrder.mutateAsync({
      customerName,
      email,
      phone,
      deliveryAddress,
      state,
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        size: item.size,
        quantity: item.quantity,
        unitPriceNgn: item.product.priceNgn,
      })),
      totalNgn: subtotalNgn,
      paymentMethod: "Bank Transfer",
    });

    setOrderReceipt(response);
    setStep("payment");
    clearCart();
  };

  const handleCopyAccount = async (accountNumber: string) => {
    await navigator.clipboard.writeText(accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetAndClose = () => {
    setStep("bag");
    setOrderReceipt(null);
    closeCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <p className="font-serif text-2xl font-medium">
                  {step === "bag"
                    ? "Your Atelier Bag"
                    : step === "checkout"
                      ? "Book & Delivery Details"
                      : "Transfer Instructions"}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Ready-to-Wear · Amassoma Dispatch
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="border border-border p-2 hover:border-charcoal cursor-pointer"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {step === "bag" && (
                <>
                  {items.length === 0 ? (
                    <div className="flex h-64 flex-col items-center justify-center text-center">
                      <ShoppingBag className="h-8 w-8 text-muted-foreground/50" />
                      <p className="mt-4 font-serif text-xl">
                        Your bag is currently empty
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Explore our ready-to-wear Senator sets, shirts, and
                        Gurkha trousers.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {items.map((item) => (
                        <div
                          key={`${item.product.id}-${item.size}`}
                          className="flex gap-4 border-b border-border pb-5"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-24 w-20 shrink-0 border border-border object-cover bg-surface"
                          />
                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-serif text-base font-medium leading-snug">
                                  {item.product.name}
                                </h4>
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeItem(item.product.id, item.size)
                                  }
                                  className="text-muted-foreground hover:text-foreground cursor-pointer"
                                  aria-label="Remove item"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                                Size: {item.size}
                              </p>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center border border-border">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.product.id,
                                      item.size,
                                      -1
                                    )
                                  }
                                  className="px-2 py-1 hover:bg-surface cursor-pointer"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-2.5 font-mono text-xs">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.product.id,
                                      item.size,
                                      1
                                    )
                                  }
                                  className="px-2 py-1 hover:bg-surface cursor-pointer"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="font-mono text-xs font-medium">
                                {formatNaira(
                                  item.product.priceNgn * item.quantity
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === "checkout" && (
                <form
                  id="rtw-checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-4"
                >
                  <div className="border border-gold/40 bg-gold/10 p-3.5 text-xs leading-relaxed text-brown">
                    Book your pieces now and complete payment via direct bank
                    transfer. Paystack &amp; Flutterwave instant card checkout
                    coming soon.
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="rtw-name">Full Name</Label>
                    <Input
                      id="rtw-name"
                      required
                      placeholder="e.g. Tariq Timipre"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="rtw-phone">Phone / WhatsApp</Label>
                    <Input
                      id="rtw-phone"
                      required
                      placeholder="+234 903 460 5784"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="rtw-email">Email Address</Label>
                    <Input
                      id="rtw-email"
                      type="email"
                      required
                      placeholder="client@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="rtw-state">Delivery State</Label>
                    <Input
                      id="rtw-state"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="rtw-address">Delivery Address</Label>
                    <Input
                      id="rtw-address"
                      required
                      placeholder="Street, Landmark, City"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    />
                  </div>
                  {createOrder.isError && (
                    <p className="text-xs text-red-700">
                      {createOrder.error.message}
                    </p>
                  )}
                </form>
              )}

              {step === "payment" && orderReceipt && (
                <div className="space-y-5">
                  <div className="border border-gold/40 bg-surface p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brown">
                      Order Reserved · {orderReceipt.orderNumber}
                    </p>
                    <h4 className="mt-1 font-serif text-2xl">
                      {formatNaira(orderReceipt.totalNgn)}
                    </h4>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Please transfer the exact total to the official Vick
                      Jacobs Atelier account below and use{" "}
                      <span className="font-mono font-medium text-foreground">
                        {orderReceipt.paymentReference}
                      </span>{" "}
                      as your narration.
                    </p>
                  </div>

                  <div className="space-y-3 border border-border bg-surface-elevated p-5">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-brown">
                      <Landmark className="h-4 w-4 text-gold" />
                      Bank Transfer Account
                    </div>
                    <div className="space-y-2 pt-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bank</span>
                        <span className="font-medium">
                          {orderReceipt.bankDetails.bankName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Account Name
                        </span>
                        <span className="font-medium text-right">
                          {orderReceipt.bankDetails.accountName}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-muted-foreground">
                          Account Number
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyAccount(
                              orderReceipt.bankDetails.accountNumber
                            )
                          }
                          className="inline-flex items-center gap-2 border border-border bg-surface px-2.5 py-1 font-mono text-sm font-medium hover:border-charcoal cursor-pointer"
                        >
                          {orderReceipt.bankDetails.accountNumber}
                          {copied ? (
                            <Check className="h-3.5 w-3.5 text-emerald-700" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-brown" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Vick Jacobs Atelier, I have booked Ready-to-Wear Order ${orderReceipt.orderNumber} (Ref: ${orderReceipt.paymentReference}) for ${formatNaira(orderReceipt.totalNgn)}. Sharing my transfer receipt shortly.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <Button variant="gold" className="w-full">
                      Send Payment Receipt on WhatsApp
                    </Button>
                  </a>
                </div>
              )}
            </div>

            {step === "bag" && items.length > 0 && (
              <div className="border-t border-border bg-surface/60 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="font-mono text-base font-medium">
                    {formatNaira(subtotalNgn)}
                  </span>
                </div>
                <Button
                  className="w-full"
                  onClick={() => setStep("checkout")}
                >
                  Book &amp; Proceed to Payment
                </Button>
              </div>
            )}

            {step === "checkout" && (
              <div className="border-t border-border bg-surface/60 px-6 py-5 flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("bag")}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  form="rtw-checkout-form"
                  className="flex-1"
                  disabled={createOrder.isPending}
                >
                  {createOrder.isPending
                    ? "Reserving Order..."
                    : "Reveal Payment Account"}
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
