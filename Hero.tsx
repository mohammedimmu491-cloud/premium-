import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-sm tracking-wider">
                LUXURY REDEFINED
              </div>
              <h1 className="text-5xl md:text-7xl leading-tight tracking-tight">
                Elevate Your
                <br />
                <span className="text-white/60">Experience</span>
              </h1>
              <p className="text-xl text-white/60 max-w-lg">
                Discover premium quality and exceptional design that sets new standards in modern business excellence.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="group px-8 py-4 bg-white text-black hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-105"
              >
                Get Started
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="px-8 py-4 border border-white/20 hover:bg-white/5 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative lg:h-[600px] h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
            <img
              src="https://images.unsplash.com/photo-1668934803452-5a804f020de8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="Premium luxury"
              className="w-full h-full object-cover opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
