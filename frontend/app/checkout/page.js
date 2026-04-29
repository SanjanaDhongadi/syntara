'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, selectCartTotal, selectCartCount, clearCart } from '@/store/cartSlice';
import { useToast } from '@/components/Toast';

export default function Checkout() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const cartCount = useSelector(selectCartCount);
  const { showToast } = useToast();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [orderComplete, setOrderComplete] = useState(false);

  const updateField = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone || !form.address || !form.city || !form.pincode) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    // Simulate order placement (Stripe/Razorpay sandbox placeholder)
    setOrderComplete(true);
    dispatch(clearCart());
    showToast('🎉 Order placed successfully!', 'success');
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center animate-scale-in max-w-md">
          <span className="text-7xl mb-6 inline-block animate-float">✨</span>
          <h2 className="text-3xl font-playfair font-bold text-brown-deep">Thank You!</h2>
          <p className="mt-4 font-montserrat text-brown-muted">
            Your order has been placed successfully. Our artisans will start crafting your items with love.
          </p>
          <div className="card p-6 mt-6 text-left">
            <div className="text-sm font-montserrat space-y-2">
              <div className="flex justify-between"><span className="text-brown-muted">Order ID</span><span className="font-medium text-brown-deep">SYN-{Date.now().toString().slice(-6)}</span></div>
              <div className="flex justify-between"><span className="text-brown-muted">Delivering to</span><span className="font-medium text-brown-deep">{form.fullName}</span></div>
              <div className="flex justify-between"><span className="text-brown-muted">Status</span><span className="text-sage font-medium">Confirmed</span></div>
            </div>
          </div>
          <Link href="/" className="btn-primary mt-8 inline-block">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center animate-fade-in">
          <span className="text-7xl mb-6 inline-block">🛒</span>
          <h2 className="text-2xl font-playfair font-bold text-brown-deep">Nothing to checkout</h2>
          <p className="mt-2 font-montserrat text-brown-muted">Add items to your cart first.</p>
          <Link href="/catalog" className="btn-primary mt-6 inline-block">Browse Catalog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container-narrow flex-1 py-8">
      <div className="mb-8 animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-brown-deep">
          <span className="italic text-terracotta">Checkout</span>
        </h1>
        <p className="mt-2 font-montserrat text-brown-muted">Complete your order in a few simple steps</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
        {/* Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-2 space-y-6">
          {/* Shipping Info */}
          <div className="card p-6">
            <h2 className="font-playfair font-bold text-lg text-brown-deep mb-4">Shipping Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-1.5">Full Name *</label>
                <input type="text" value={form.fullName} onChange={updateField('fullName')} className="input-field" required id="checkout-name" />
              </div>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-1.5">Email *</label>
                <input type="email" value={form.email} onChange={updateField('email')} className="input-field" required id="checkout-email" />
              </div>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-1.5">Phone *</label>
                <input type="tel" value={form.phone} onChange={updateField('phone')} className="input-field" required id="checkout-phone" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-1.5">Address *</label>
                <textarea value={form.address} onChange={updateField('address')} className="input-field resize-none" rows={2} required id="checkout-address" />
              </div>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-1.5">City *</label>
                <input type="text" value={form.city} onChange={updateField('city')} className="input-field" required id="checkout-city" />
              </div>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-1.5">State</label>
                <input type="text" value={form.state} onChange={updateField('state')} className="input-field" id="checkout-state" />
              </div>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-1.5">Pincode *</label>
                <input type="text" value={form.pincode} onChange={updateField('pincode')} className="input-field" required id="checkout-pincode" />
              </div>
            </div>
          </div>

          {/* Payment (Sandbox placeholder) */}
          <div className="card p-6">
            <h2 className="font-playfair font-bold text-lg text-brown-deep mb-4">Payment</h2>
            <div className="p-6 rounded-xl bg-beige border border-border text-center">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="text-2xl">💳</span>
                <span className="font-montserrat font-medium text-brown-deep">Secure Payment</span>
              </div>
              <p className="text-sm font-montserrat text-brown-muted mb-4">
                Payment gateway (Stripe/Razorpay) in sandbox mode. Your card won&apos;t be charged.
              </p>
              <div className="flex items-center justify-center gap-4 text-xs font-montserrat text-brown-muted">
                <span className="flex items-center gap-1">🔒 SSL Encrypted</span>
                <span>|</span>
                <span className="flex items-center gap-1">✓ PCI Compliant</span>
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-4 text-base" id="place-order-btn">
            Place Order — ₹{cartTotal.toLocaleString('en-IN')}
          </button>
        </form>

        {/* Order Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h3 className="font-playfair font-bold text-lg text-brown-deep mb-4">Order Summary</h3>
            <div className="space-y-3 max-h-[300px] overflow-y-auto mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-sm font-montserrat">
                  <div className="w-10 h-10 bg-beige rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <span className="text-lg">{item.emoji || '🎨'}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-brown-deep truncate">{item.name}</p>
                    <p className="text-brown-muted text-xs">Qty: {item.quantity || 1}</p>
                  </div>
                  <span className="text-brown-deep font-medium">₹{(item.price * (item.quantity || 1)).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2">
              <div className="flex justify-between text-sm font-montserrat">
                <span className="text-brown-muted">Subtotal</span>
                <span className="text-brown-deep">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm font-montserrat">
                <span className="text-brown-muted">Shipping</span>
                <span className="text-sage font-medium">Free</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-montserrat font-medium text-brown-deep">Total</span>
                <span className="font-montserrat font-bold text-terracotta text-xl">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
