'use client';

import { useState, useMemo } from 'react';

export default function PersonalizationPanel({ product, onCustomizationChange }) {
  const [customValues, setCustomValues] = useState({});
  const [selectedAddons, setSelectedAddons] = useState({});

  const options = product.customOptions || [];

  const updateValue = (optionName, value) => {
    const next = { ...customValues, [optionName]: value };
    setCustomValues(next);
    emitChange(next, selectedAddons);
  };

  const toggleAddon = (optionName, cost) => {
    const next = { ...selectedAddons, [optionName]: !selectedAddons[optionName] };
    setSelectedAddons(next);
    emitChange(customValues, next);
  };

  const emitChange = (values, addons) => {
    const addonTotal = options
      .filter((opt) => opt.type === 'addon' && addons[opt.name])
      .reduce((sum, opt) => sum + opt.cost, 0);
    onCustomizationChange?.({
      values,
      addons,
      extraCost: addonTotal,
      totalPrice: product.price + addonTotal,
    });
  };

  const totalExtra = useMemo(() => {
    return options
      .filter((opt) => opt.type === 'addon' && selectedAddons[opt.name])
      .reduce((sum, opt) => sum + opt.cost, 0);
  }, [selectedAddons, options]);

  if (options.length === 0) return null;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        <h3 className="font-playfair font-bold text-brown-deep text-lg">Personalize This Item</h3>
      </div>

      {options.map((option) => (
        <div key={option.name} className="space-y-2">
          <label className="flex items-center justify-between">
            <span className="text-sm font-montserrat font-medium text-brown-deep">{option.name}</span>
            {option.cost > 0 && option.type !== 'addon' && (
              <span className="text-xs font-montserrat text-terracotta">+₹{option.cost}</span>
            )}
          </label>

          {option.type === 'text' && (
            <div>
              <input
                type="text"
                value={customValues[option.name] || ''}
                onChange={(e) => updateValue(option.name, e.target.value)}
                maxLength={option.maxLength}
                placeholder={`Enter ${option.name.toLowerCase()}...`}
                className="input-field"
                id={`custom-${option.name.toLowerCase().replace(/\s+/g, '-')}`}
              />
              {option.maxLength && (
                <div className="text-right mt-1">
                  <span className="text-xs font-montserrat text-brown-muted">
                    {(customValues[option.name] || '').length}/{option.maxLength}
                  </span>
                </div>
              )}
            </div>
          )}

          {option.type === 'select' && (
            <select
              value={customValues[option.name] || ''}
              onChange={(e) => updateValue(option.name, e.target.value)}
              className="input-field"
              id={`custom-${option.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <option value="">Select {option.name.toLowerCase()}...</option>
              {option.options?.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          )}

          {option.type === 'addon' && (
            <label className="flex items-center justify-between p-3 rounded-xl border border-border bg-cream/50 cursor-pointer hover:border-terracotta/30 transition-all duration-200">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={!!selectedAddons[option.name]}
                    onChange={() => toggleAddon(option.name, option.cost)}
                    className="sr-only peer"
                    id={`addon-${option.name.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                  <div className="w-5 h-5 rounded border-2 border-border peer-checked:border-terracotta peer-checked:bg-terracotta transition-all duration-200 flex items-center justify-center">
                    {selectedAddons[option.name] && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm font-montserrat text-brown-deep">{option.name}</span>
              </div>
              <span className="text-sm font-montserrat font-medium text-terracotta">+₹{option.cost}</span>
            </label>
          )}
        </div>
      ))}

      {/* Live Price Calculation */}
      {totalExtra > 0 && (
        <div className="border-t border-border pt-4 mt-4 space-y-2 animate-fade-in">
          <div className="flex justify-between text-sm font-montserrat">
            <span className="text-brown-muted">Base Price</span>
            <span className="text-brown-deep">₹{product.price.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-sm font-montserrat">
            <span className="text-brown-muted">Customizations</span>
            <span className="text-terracotta">+₹{totalExtra.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between font-montserrat font-medium border-t border-border pt-2">
            <span className="text-brown-deep">Total</span>
            <span className="text-terracotta text-lg">₹{(product.price + totalExtra).toLocaleString('en-IN')}</span>
          </div>
        </div>
      )}

      {/* Preview */}
      <div className="mt-4 p-4 rounded-xl bg-beige border border-border text-center">
        <p className="text-xs font-montserrat text-brown-muted mb-2">Customization Preview</p>
        <img
          src={`https://placehold.co/400x400/F5F5DC/E2725B?text=${encodeURIComponent(customValues[options.find(o => o.type === 'text')?.name] || 'Your Custom Text Here')}`}
          alt="Custom preview"
          className="w-full max-w-[200px] mx-auto rounded-xl"
          loading="lazy"
        />
      </div>
    </div>
  );
}
