import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Search } from 'lucide-react';
import { RoyalDivider } from '../components/DecorativePattern';
import JewelleryCard from '../components/JewelleryCard';
import LightboxModal from '../components/LightboxModal';
import { JEWELLERY_PRODUCTS } from '../data/jewelleryData';

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const metalParam = searchParams.get('metal');

    if (categoryParam === 'mens') setActiveFilter('mens');
    else if (categoryParam === 'womens') setActiveFilter('womens');
    else if (metalParam === 'gold') setActiveFilter('gold');
    else if (metalParam === 'silver') setActiveFilter('silver');
  }, [searchParams]);

  const handleFilterChange = (filterKey) => {
    setActiveFilter(filterKey);
    if (filterKey === 'all') setSearchParams({});
    else if (filterKey === 'mens' || filterKey === 'womens') setSearchParams({ category: filterKey });
    else if (filterKey === 'gold' || filterKey === 'silver') setSearchParams({ metal: filterKey });
  };

  const filteredProducts = JEWELLERY_PRODUCTS.filter(product => {
    const matchesQuery = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.subcategory.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeFilter === 'all') return matchesQuery;
    if (activeFilter === 'mens') return product.category === 'mens' && matchesQuery;
    if (activeFilter === 'womens') return product.category === 'womens' && matchesQuery;
    if (activeFilter === 'gold') return product.metal === 'gold' && matchesQuery;
    if (activeFilter === 'silver') return product.metal === 'silver' && matchesQuery;
    return matchesQuery;
  });

  const mensProducts = filteredProducts.filter(p => p.category === 'mens');
  const womensProducts = filteredProducts.filter(p => p.category === 'womens');

  return (
    <div className="pt-28 pb-20 bg-[#FAF8F5] min-h-screen">
      
      {/* Gallery Header */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl mb-10">
        <RoyalDivider title="Our Jewellery Gallery" subtitle="Handmade Royal Collections" />
        <p className="text-sm sm:text-base text-[#3F3F46] max-w-2xl mx-auto leading-relaxed mt-2 font-light">
          Explore our collection of traditional handmade Rajasthani jewellery in gold and silver. Every ornament reflects 40+ years of heritage and family craftsmanship.
        </p>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-[#FFFFFF] rounded-2xl p-4 border border-[#C5A059]/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-center md:justify-start">
            {[
              { id: 'all', label: 'All Collection' },
              { id: 'mens', label: "Men's Jewellery" },
              { id: 'womens', label: "Women's Jewellery" },
              { id: 'gold', label: 'Gold Jewellery' },
              { id: 'silver', label: 'Silver Jewellery' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => handleFilterChange(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 ${activeFilter === tab.id ? 'bg-[#18181B] text-[#FAF8F5] border border-[#C5A059] shadow-md' : 'bg-[#FAF8F5] text-[#18181B] border border-[#C5A059]/20 hover:bg-[#C5A059]/15'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search (e.g. Payal, Kada, Haar)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-[#FAF8F5] border border-[#C5A059]/30 text-xs text-[#18181B] focus:outline-none focus:border-[#C5A059]"
            />
            <Search className="w-4 h-4 text-[#C5A059] absolute left-3 top-2.5" />
          </div>

        </div>
      </div>

      {/* Main Gallery Grid Container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* SECTION A: MEN'S JEWELLERY */}
        {(activeFilter === 'all' || activeFilter === 'mens' || (mensProducts.length > 0 && activeFilter !== 'womens')) && (
          <div className="space-y-6">
            <div className="border-b-2 border-[#C5A059]/30 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                  Heritage Collection
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18181B]">
                  Men's Jewellery
                </h2>
                <p className="text-xs sm:text-sm text-[#3F3F46] mt-1 font-light">
                  Traditional and contemporary jewellery crafted for men, available in both gold and silver. Includes Rings, Chains, Kada, and Bracelets.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#C5A059] shrink-0">
                {mensProducts.length} Items Available
              </span>
            </div>

            {mensProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {mensProducts.map(item => (
                  <JewelleryCard 
                    key={item.id} 
                    item={item} 
                    onSelect={setSelectedItem} 
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs italic text-gray-500 py-6 text-center">No men's items match the active search query.</p>
            )}
          </div>
        )}

        {/* SECTION B: WOMEN'S JEWELLERY */}
        {(activeFilter === 'all' || activeFilter === 'womens' || (womensProducts.length > 0 && activeFilter !== 'mens')) && (
          <div className="space-y-6 pt-4">
            <div className="border-b-2 border-[#C5A059]/30 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                  Rajwadi Royal Collection
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#18181B]">
                  Women's Jewellery
                </h2>
                <p className="text-xs sm:text-sm text-[#3F3F46] mt-1 font-light">
                  Elegant traditional jewellery inspired by Rajasthani craftsmanship, available in both gold and silver. Includes Payal, Haar, Mangal Sutra, Chains, Rings, Bajuban, and Hathpan.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#C5A059] shrink-0">
                {womensProducts.length} Items Available
              </span>
            </div>

            {womensProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {womensProducts.map(item => (
                  <JewelleryCard 
                    key={item.id} 
                    item={item} 
                    onSelect={setSelectedItem} 
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs italic text-gray-500 py-6 text-center">No women's items match the active search query.</p>
            )}
          </div>
        )}

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-[#FFFFFF] rounded-2xl border border-[#C5A059]/30 max-w-md mx-auto p-8 shadow-sm">
            <Sparkles className="w-10 h-10 text-[#C5A059] mx-auto mb-3" />
            <h3 className="font-heading text-lg font-bold text-[#18181B]">No Items Found</h3>
            <p className="text-xs text-[#3F3F46] mt-1 mb-4 font-light">Try clearing your search query or selecting a different category filter.</p>
            <button
              onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
              className="px-6 py-2 rounded-full bg-[#18181B] text-[#FAF8F5] text-xs uppercase font-bold tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal Component */}
      {selectedItem && (
        <LightboxModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}

    </div>
  );
}
