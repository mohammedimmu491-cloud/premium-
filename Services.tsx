import { Sparkles, Zap, Shield, Headphones, Palette, Code, ArrowRight, CheckCircle } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'Premium Design',
      description: 'Stunning visual designs that captivate and engage your audience with modern aesthetics.',
      details: [
        'UI/UX Design & Prototyping',
        'Brand Identity Development',
        'Design System Creation',
        'Motion Graphics & Animation',
      ],
      deliverables: '7-14 days',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Cutting-edge web development with the latest technologies and best practices.',
      details: [
        'Custom Web Applications',
        'E-commerce Solutions',
        'Progressive Web Apps (PWA)',
        'API Integration & Development',
      ],
      deliverables: '2-4 weeks',
    },
    {
      icon: Palette,
      title: 'Branding',
      description: 'Complete brand identity solutions that make your business stand out from the competition.',
      details: [
        'Logo Design & Brand Guidelines',
        'Marketing Collateral',
        'Social Media Assets',
        'Brand Strategy Consulting',
      ],
      deliverables: '10-21 days',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Lightning-fast solutions optimized for speed, efficiency, and exceptional user experience.',
      details: [
        'Speed Optimization',
        'SEO & Analytics Setup',
        'Performance Monitoring',
        'Load Testing & Optimization',
      ],
      deliverables: '3-7 days',
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Enterprise-grade security measures to protect your business and customer data.',
      details: [
        'Security Audits & Penetration Testing',
        'SSL/TLS Implementation',
        'Data Encryption',
        'Compliance Consulting (GDPR, CCPA)',
      ],
      deliverables: '5-10 days',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock dedicated support to ensure your business runs smoothly.',
      details: [
        'Technical Support & Troubleshooting',
        'Regular Maintenance & Updates',
        'Performance Monitoring',
        'Priority Bug Fixes',
      ],
      deliverables: 'Ongoing',
    },
  ];

  return (
    <section id="services" className="min-h-screen bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm tracking-[0.3em] text-white/60">
            WHAT WE OFFER
          </div>
          <h2 className="text-4xl md:text-5xl leading-tight tracking-tight">
            Our Services
          </h2>
          <p className="text-lg text-white/60">
            Comprehensive solutions tailored to elevate your business to new heights
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-default"
            >
              <div className="space-y-6">
                <div className="space-y-4">
                  <service.icon className="w-12 h-12 text-white/60 group-hover:text-white transition-colors" />
                  <div>
                    <h3 className="text-2xl mb-2">{service.title}</h3>
                    <p className="text-white/60 leading-relaxed text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Service Details */}
                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="text-sm text-white/40 tracking-wider">WHAT'S INCLUDED</div>
                  <ul className="space-y-2">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-white/70">
                        <CheckCircle size={16} className="text-white/40 mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverables */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-white/40">TIMELINE</div>
                    <div className="text-sm text-white/80">{service.deliverables}</div>
                  </div>
                  <button className="group/btn text-white/60 hover:text-white transition-colors flex items-center gap-1 text-sm">
                    Learn More
                    <ArrowRight className="group-hover/btn:translate-x-1 transition-transform" size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
