import React, { useState } from 'react';
import { PACKAGES, DISCOUNTS } from '../constants';
import { PackageOption, DiscountOption } from '../types';
import { Check, Info } from 'lucide-react';

const BookingCalculator: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageOption>(PACKAGES[0]);
  const [selectedDiscount, setSelectedDiscount] = useState<DiscountOption>(DISCOUNTS[0]);

  const finalPrice = selectedPackage.price - selectedDiscount.value;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Plan Your Big Day</h2>
          <div className="w-24 h-1 bg-brand-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Select a package that suits your needs and see an instant price estimate. No hidden charges.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Column: Package Selection */}
          <div className="flex-1 w-full grid gap-6">
            <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-2">1. Select Package</h3>
            <div className="grid gap-4">
              {PACKAGES.map((pkg) => (
                <div 
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`cursor-pointer rounded-2xl border-2 p-6 transition-all duration-200 relative overflow-hidden group ${
                    selectedPackage.id === pkg.id 
                      ? 'border-brand-500 bg-brand-50 shadow-lg' 
                      : 'border-gray-200 hover:border-brand-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xl font-bold text-gray-900">{pkg.name}</h4>
                    <span className={`text-lg font-bold ${selectedPackage.id === pkg.id ? 'text-brand-600' : 'text-gray-500'}`}>
                      {formatCurrency(pkg.price)}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-600">
                        <Check size={16} className="text-brand-500 mr-2" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  {selectedPackage.id === pkg.id && (
                    <div className="absolute top-0 right-0 p-2 bg-brand-500 text-white rounded-bl-xl">
                      <Check size={20} />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-serif font-semibold text-gray-800 mt-8 mb-2">2. Apply Discount</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DISCOUNTS.map((disc) => (
                <button
                  key={disc.id}
                  onClick={() => setSelectedDiscount(disc)}
                  className={`py-3 px-4 rounded-xl text-left border transition-all ${
                    selectedDiscount.id === disc.id
                      ? 'bg-gray-900 text-white border-gray-900 shadow-lg'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold">{disc.label}</div>
                  {disc.value > 0 && (
                    <div className="text-xs opacity-80 mt-1">-{formatCurrency(disc.value)}</div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Summary Card */}
          <div className="w-full lg:w-96 sticky top-24">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="bg-brand-900 p-6 text-white text-center">
                <h3 className="text-2xl font-serif">Booking Summary</h3>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Package</p>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="text-lg text-gray-800 font-medium">{selectedPackage.name}</span>
                    <span className="text-lg text-gray-900 font-bold">{formatCurrency(selectedPackage.price)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-gray-300">
                  <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold">Discount Applied</p>
                  <div className="flex justify-between items-baseline mt-1">
                     <span className={`text-sm ${selectedDiscount.value > 0 ? 'text-green-600 font-medium' : 'text-gray-400'}`}>
                       {selectedDiscount.label}
                     </span>
                     <span className="text-red-500 font-semibold">
                       - {formatCurrency(selectedDiscount.value)}
                     </span>
                  </div>
                </div>

                <div className="pt-6 border-t-2 border-gray-900">
                  <div className="flex justify-between items-end">
                    <span className="text-gray-600 font-serif text-lg">Total Cost</span>
                    <span className="text-4xl font-bold text-brand-700">
                      {formatCurrency(finalPrice)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 text-right mt-1">*Taxes may apply</p>
                </div>

                <button 
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all mt-4"
                  onClick={() => alert(`Thank you for your interest! Your estimated quote is ${formatCurrency(finalPrice)}. Please call us to confirm.`)}
                >
                  Request Booking
                </button>
                
                <div className="flex items-start gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                  <Info size={16} className="shrink-0 mt-0.5" />
                  <p>Prices are subject to availability and seasonal changes. Contact management for final invoice.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingCalculator;