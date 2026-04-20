import { Award, Users, Target, TrendingUp } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Award, label: 'Years Experience', value: '15+' },
    { icon: Users, label: 'Happy Clients', value: '500+' },
    { icon: Target, label: 'Projects Done', value: '1000+' },
    { icon: TrendingUp, label: 'Success Rate', value: '99%' },
  ];

  return (
    <section id="about" className="min-h-screen bg-white text-black py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative h-[500px]">
            <div className="absolute inset-0 bg-black/5" />
            <img
              src="https://images.unsplash.com/photo-1758518726869-01aff69a56e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="About us"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="text-sm tracking-[0.3em] text-black/60">
                ABOUT US
              </div>
              <h2 className="text-4xl md:text-5xl leading-tight tracking-tight">
                Crafting Excellence Since 2010
              </h2>
              <p className="text-lg text-black/60 leading-relaxed">
                We are a team of passionate professionals dedicated to delivering exceptional results. Our commitment to quality and innovation has made us a trusted partner for businesses worldwide.
              </p>
              <p className="text-lg text-black/60 leading-relaxed">
                Every project we undertake is approached with meticulous attention to detail, ensuring that we exceed expectations and create lasting value.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2 group cursor-default">
                  <stat.icon className="w-8 h-8 text-black/40 group-hover:text-black transition-colors" />
                  <div className="text-3xl">{stat.value}</div>
                  <div className="text-sm text-black/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
