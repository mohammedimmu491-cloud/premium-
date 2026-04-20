import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'CEO, TechStart Inc.',
      image: 'https://images.unsplash.com/photo-1772987438485-ac832640c8a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      content: 'Working with this team has been transformative for our business. Their attention to detail and commitment to excellence is unmatched.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Founder, Digital Ventures',
      image: 'https://images.unsplash.com/photo-1762341120638-b5b9358ef571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      content: 'The level of professionalism and quality delivered exceeded all expectations. Highly recommend for anyone seeking premium services.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Director, Creative Studio',
      image: 'https://images.unsplash.com/photo-1758518726869-01aff69a56e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      content: 'Outstanding results from start to finish. They truly understand what it takes to create something exceptional.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="min-h-screen bg-white text-black py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-sm tracking-[0.3em] text-black/60">
            TESTIMONIALS
          </div>
          <h2 className="text-4xl md:text-5xl leading-tight tracking-tight">
            What Clients Say
          </h2>
          <p className="text-lg text-black/60">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group p-8 bg-black/5 hover:bg-black/10 transition-all duration-300 cursor-default"
            >
              <div className="space-y-6">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-black text-black" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-lg leading-relaxed text-black/80">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-black/10">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 object-cover rounded-full"
                  />
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-sm text-black/60">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
