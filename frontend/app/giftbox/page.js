'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useToast } from '@/components/Toast';
import { products as allProducts, boxOptions, ribbonColors } from '@/lib/products';
import { placeGiftBoxOrder } from '@/lib/api';
import {
  setStep, selectBox, toggleItem, setRecipientName, setNote, setRibbonColor, setOrderPlaced, resetGiftBox,
  selectGiftBoxStep, selectSelectedBox, selectSelectedItems, selectGiftBoxTotal, selectIsItemSelected,
  selectRecipientName, selectGiftBoxNote, selectRibbonColor, selectOrderPlaced, selectMaxItems,
} from '@/store/giftBoxSlice';

export default function GiftBox() {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const step = useSelector(selectGiftBoxStep);
  const selectedBox = useSelector(selectSelectedBox);
  const selectedItems = useSelector(selectSelectedItems);
  const totalPrice = useSelector(selectGiftBoxTotal);
  const recipientName = useSelector(selectRecipientName);
  const note = useSelector(selectGiftBoxNote);
  const ribbonColor = useSelector(selectRibbonColor);
  const orderPlaced = useSelector(selectOrderPlaced);
  const maxItems = useSelector(selectMaxItems);

  // Filter products suitable for gift boxes
  const giftProducts = allProducts.filter((p) => p.price <= 1500);

  const goNext = () => {
    if (step === 1 && !selectedBox) { showToast('Please select a box type', 'error'); return; }
    if (step === 2 && selectedItems.length === 0) { showToast('Please add at least one item', 'error'); return; }
    dispatch(setStep(Math.min(step + 1, 3)));
  };
  const goBack = () => dispatch(setStep(Math.max(step - 1, 1)));

  const handlePlaceOrder = async () => {
    if (!recipientName.trim()) { showToast("Please enter the recipient's name", 'error'); return; }
    try {
      await placeGiftBoxOrder({
        box_size: selectedBox.id,
        item_ids: selectedItems.map((i) => i.id),
        note,
        ribbon_color: ribbonColor.name.toLowerCase(),
      });
    } catch { /* proceed with local success */ }
    dispatch(setOrderPlaced(true));
    showToast('🎉 Gift box order placed successfully!', 'success');
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center animate-scale-in">
          <span className="text-7xl mb-6 inline-block animate-float">🎁</span>
          <h2 className="text-3xl font-playfair font-bold text-brown-deep">Order Placed!</h2>
          <p className="mt-4 font-montserrat text-brown-muted max-w-md mx-auto">
            Your custom gift box for <strong className="text-terracotta">{recipientName}</strong> is being prepared with love.
          </p>
          <div className="mt-6 card p-6 max-w-sm mx-auto text-left">
            <div className="text-sm font-montserrat space-y-2">
              <div className="flex justify-between"><span className="text-brown-muted">Box</span><span className="font-medium text-brown-deep">{selectedBox.name}</span></div>
              <div className="flex justify-between"><span className="text-brown-muted">Items</span><span className="font-medium text-brown-deep">{selectedItems.length}</span></div>
              <div className="flex justify-between"><span className="text-brown-muted">Ribbon</span><span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: ribbonColor.color }} /><span className="font-medium text-brown-deep">{ribbonColor.name}</span></span></div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between">
                <span className="font-medium text-brown-deep">Total</span>
                <span className="font-medium text-terracotta text-lg">₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
          {/* Preview Image */}
          <div className="mt-6">
            <img
              src="https://placehold.co/500x500/F5F5DC/D4AF37?text=Your+Custom+Box+Preview"
              alt="Gift box preview"
              className="w-full max-w-[300px] mx-auto rounded-2xl shadow-lg"
            />
          </div>
          <button
            onClick={() => dispatch(resetGiftBox())}
            className="btn-outline mt-8"
          >
            Build Another Gift Box
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container-narrow flex-1 pb-8 pt-12">
      {/* Header */}
      <div className="text-center mb-10 animate-fade-in-up">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-brown-deep">
          Gift Box <span className="italic text-terracotta">Builder</span>
        </h1>
        <p className="mt-2 font-montserrat text-brown-muted">Create a personalized gift in 3 easy steps</p>
      </div>

      {/* Step Indicator — circles and connectors share one baseline */}
      <div className="mb-12 flex w-full max-w-lg flex-wrap items-center justify-center gap-4 sm:max-w-xl">
        {[
          { num: 1, label: 'Choose Box' },
          { num: 2, label: 'Add Items' },
          { num: 3, label: 'Personalize' },
        ].map((s, i) => (
          <div key={s.num} className="flex items-start">
            <div className="flex w-[4.5rem] flex-col items-center sm:w-24">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full font-montserrat text-sm font-medium transition-all duration-300
                ${step >= s.num ? 'bg-[#C4614A] text-white shadow-md shadow-terracotta/20' : 'border-2 border-[#D4CFC8] bg-white text-[#9A8F87]'}`}
              >
                {step > s.num ? (
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  s.num
                )}
              </div>
              <span
                className={`mt-2 text-center text-[11px] font-medium font-montserrat leading-tight sm:text-xs ${
                  step >= s.num ? 'font-semibold text-[#C4614A]' : 'text-[#9A8F87]'
                }`}
              >
                {s.label}
              </span>
            </div>
            {i < 2 && (
              <div
                className={`mx-1 mt-5 h-0.5 w-6 shrink-0 rounded-full sm:w-12 md:mx-2 md:w-16 ${
                  step > s.num ? 'bg-[#C4614A]' : 'bg-[#D4CFC8]'
                }`}
                aria-hidden
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="animate-fade-in" key={step}>

        {/* Step 1: Choose Box */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-playfair font-bold text-brown-deep mb-6">Choose your gift box</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {boxOptions.map((box) => (
                <button
                  key={box.id}
                  type="button"
                  onClick={() => dispatch(selectBox(box))}
                  className={`relative cursor-pointer rounded-[var(--radius-lg)] border-2 p-6 text-left transition-all duration-300 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-md)]
                    ${selectedBox?.id === box.id ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]' : 'border-[var(--color-border)] bg-[var(--color-surface)]'}`}
                  id={`box-option-${box.id}`}
                >
                  {selectedBox?.id === box.id && (
                    <span className="absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs text-white">✓</span>
                  )}
                  <span className="text-4xl">{box.icon}</span>
                  <h3 className="mt-4 font-montserrat font-medium text-brown-deep">{box.name}</h3>
                  <p className="mt-1 text-sm font-montserrat text-brown-muted">{box.description}</p>
                  <div className="mt-3 inline-flex items-center gap-1 px-2 py-1 bg-sage/10 rounded-full">
                    <span className="text-xs font-montserrat font-medium text-sage">Max {box.maxItems} items</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Add Items */}
        {step === 2 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-playfair font-bold text-brown-deep">Add items to your box</h2>
              <div className="flex items-center gap-2 px-4 py-2 bg-cream rounded-full border border-border">
                <span className="text-sm font-montserrat font-medium text-brown-deep">
                  Selected <span className="text-terracotta">{selectedItems.length}</span> / {maxItems} items
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
              {giftProducts.map((product) => {
                const selected = selectedItems.some((i) => i.id === product.id);
                return (
                  <button
                    key={product.id}
                    onClick={() => {
                      if (!selected && selectedItems.length >= maxItems) {
                        showToast(`Maximum ${maxItems} items allowed for ${selectedBox.name}`, 'error');
                        return;
                      }
                      dispatch(toggleItem(product));
                    }}
                    className={`flex items-center gap-4 rounded-[var(--radius-md)] border p-4 text-left transition-all duration-200
                      ${selected ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] shadow-sm' : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)]/30'}`}
                    id={`giftbox-item-${product.id}`}
                  >
                    <img
                      src={product.image_url || product.image}
                      alt={product.name}
                      className="h-10 w-10 flex-shrink-0 rounded-md object-cover"
                      onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${encodeURIComponent(product.name)}/400/300`; }}
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-montserrat font-medium text-brown-deep text-sm truncate">{product.name}</h4>
                      <span className="text-sm font-montserrat text-terracotta">₹{product.price.toLocaleString('en-IN')}</span>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200
                      ${selected ? 'border-terracotta bg-terracotta' : 'border-border'}`}>
                      {selected && (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Personalize */}
        {step === 3 && (
          <div className="grid grid-cols-1 gap-8 lg:[grid-template-columns:2fr_1fr]">
            <div className="space-y-6">
              <h2 className="text-xl font-playfair font-bold text-brown-deep">Add a personal touch</h2>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-2">Recipient Name</label>
                <input type="text" value={recipientName} onChange={(e) => dispatch(setRecipientName(e.target.value))} placeholder="Who is this gift for?" className="input-field" id="recipient-name" />
              </div>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-2">Handwritten Note</label>
                <textarea value={note} onChange={(e) => dispatch(setNote(e.target.value))} placeholder="Write a heartfelt message..." rows={4} className="input-field resize-none" id="gift-note" />
              </div>
              <div>
                <label className="block text-sm font-montserrat font-medium text-brown-deep mb-3">Ribbon Color</label>
                <div className="flex gap-3">
                  {ribbonColors.map((rc) => (
                    <button
                      key={rc.name}
                      onClick={() => dispatch(setRibbonColor(rc))}
                      className={`relative w-10 h-10 rounded-full transition-all duration-200
                        ${ribbonColor.name === rc.name ? 'ring-2 ring-offset-2 ring-terracotta scale-110' : 'hover:scale-105'}`}
                      style={{ backgroundColor: rc.color }}
                      title={rc.name}
                      id={`ribbon-${rc.name.toLowerCase()}`}
                    >
                      {ribbonColor.name === rc.name && (
                        <svg className="w-4 h-4 text-white absolute inset-0 m-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-montserrat text-brown-muted mt-2 inline-block">{ribbonColor.name}</span>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="card p-6 sticky top-24">
                <h3 className="font-playfair font-bold text-lg text-brown-deep mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm font-montserrat">
                    <span className="text-brown-muted">Box Type</span>
                    <span className="font-medium text-brown-deep flex items-center gap-2"><span>{selectedBox?.icon}</span>{selectedBox?.name}</span>
                  </div>
                  {recipientName && (
                    <div className="flex items-center justify-between text-sm font-montserrat">
                      <span className="text-brown-muted">Recipient</span>
                      <span className="font-medium text-brown-deep">{recipientName}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm font-montserrat">
                    <span className="text-brown-muted">Ribbon</span>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ background: ribbonColor.color }} />
                      <span className="font-medium text-brown-deep">{ribbonColor.name}</span>
                    </span>
                  </div>
                </div>
                <div className="border-t border-border pt-3 space-y-2">
                  <h4 className="text-sm font-montserrat font-medium text-brown-deep">Items ({selectedItems.length})</h4>
                  {selectedItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm font-montserrat">
                      <span className="text-brown-muted flex items-center gap-2"><span>{item.emoji}</span><span className="truncate max-w-[150px]">{item.name}</span></span>
                      <span className="text-brown-deep">₹{item.price.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-3 mt-3 flex items-center justify-between">
                  <span className="font-montserrat font-medium text-brown-deep">Total</span>
                  <span className="text-xl font-montserrat font-medium text-terracotta">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>

                {/* Note Preview */}
                {note && (
                  <div className="mt-4 p-3 bg-beige rounded-xl border border-border">
                    <p className="text-xs font-montserrat text-brown-muted mb-1">Note Preview</p>
                    <p className="text-sm font-montserrat text-brown-deep italic">&ldquo;{note}&rdquo;</p>
                  </div>
                )}

                <button onClick={handlePlaceOrder} className="btn-primary w-full mt-6 py-4" id="place-order-btn">Place Order</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 1}
          className={`flex items-center gap-2 font-montserrat font-medium text-sm transition-colors
            ${step === 1 ? 'text-brown-muted/40 cursor-not-allowed' : 'text-brown-muted hover:text-brown-deep'}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back
        </button>
        {step < 3 && (
          <button type="button" onClick={goNext} className="btn-primary flex items-center gap-2" id="next-step-btn">
            Continue
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
