import { ArrowRight, Check } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Products() {
  const products = [
    {
      name: 'Premium Collection',
      category: 'Signature Series',
      price: '$299',
      image: 'https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      features: ['Handcrafted Quality', 'Limited Edition', 'Premium Materials', 'Lifetime Warranty'],
      description: 'Meticulously crafted with attention to every detail, representing the pinnacle of design excellence.',
    },
    {
      name: 'Executive Line',
      category: 'Professional Series',
      price: '$499',
      image: 'https://images.unsplash.com/photo-1668934803414-010d2231fcde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      features: ['Custom Engraving', 'Premium Packaging', 'Exclusive Design', 'Priority Support'],
      description: 'Designed for professionals who demand nothing but the absolute best in quality and performance.',
    },
    {
      name: 'Luxury Edition',
      category: 'Elite Collection',
      price: '$799',
      image: 'https://images.unsplash.com/photo-1668934803486-a889b539045a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      features: ['Bespoke Customization', 'Concierge Service', 'Rare Materials', 'Certificate of Authenticity'],
      description: 'The ultimate expression of luxury, crafted for those who appreciate the finest things in life.',
    },
  ];

  return (
    <section id="products" className="min-h-screen bg-white text-black py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm tracking-[0.3em] text-black/60">
            OUR PRODUCTS
          </div>
          <h2 className="text-4xl md:text-5xl leading-tight tracking-tight">
            Premium Collections
          </h2>
          <p className="text-lg text-black/60">
            Discover our curated selection of premium products, each designed to deliver exceptional quality and lasting value
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <div
              key={index}
              className="group cursor-default"
            >
              {/* Product Image */}
              <div className="relative h-96 mb-6 overflow-hidden bg-black/5">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-black text-white text-xs tracking-wider">
                  {product.category}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl mb-1">{product.name}</h3>
                    <p className="text-black/60 text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                  <div className="text-2xl whitespace-nowrap ml-4">{product.price}</div>
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-black/70">
                      <Check size={16} className="text-black/40" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button className="group/btn w-full mt-4 px-6 py-3 bg-black text-white hover:bg-black/90 transition-all duration-300 flex items-center justify-center gap-2">
                  View Details
                  <ArrowRight className="group-hover/btn:translate-x-1 transition-transform" size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Product Highlights */}
        <div className="grid md:grid-cols-4 gap-6 pt-12 border-t border-black/10">
          {[
            { label: 'Premium Materials', value: 'Sourced from the finest suppliers worldwide' },
            { label: 'Expert Craftsmanship', value: 'Each piece meticulously crafted by skilled artisans' },
            { label: 'Sustainable', value: 'Environmentally conscious production methods' },
            { label: 'Global Shipping', value: 'Fast, secure delivery to your doorstep' },
          ].map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="font-medium">{item.label}</div>
              <p className="text-sm text-black/60">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
