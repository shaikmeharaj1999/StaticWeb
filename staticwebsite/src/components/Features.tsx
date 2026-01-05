import { FaBolt, FaUsers, FaHeadset, FaTrophy } from 'react-icons/fa';

const features = [
  {
    icon: FaBolt,
    title: 'Fast Delivery',
    description: 'Agile methodology ensures rapid development and deployment without compromising quality.',
  },
  {
    icon: FaUsers,
    title: 'Expert Team',
    description: 'Seasoned professionals with deep expertise across multiple technologies and industries.',
  },
  {
    icon: FaHeadset,
    title: '24/7 Support',
    description: 'Round-the-clock technical support to keep your systems running smoothly at all times.',
  },
  {
    icon: FaTrophy,
    title: 'Proven Results',
    description: 'Track record of successful projects and satisfied clients across various sectors.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose TechVision?
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              We combine technical excellence with business acumen to deliver solutions that not only work flawlessly but also drive measurable results for your organization.
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="text-2xl text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-6 h-full">
                <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center transform hover:scale-105 transition-transform">
                  <div className="text-5xl font-bold text-blue-600 mb-2">15+</div>
                  <div className="text-gray-600 text-center">Years of Excellence</div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center transform hover:scale-105 transition-transform">
                  <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600 text-center">Happy Clients</div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center transform hover:scale-105 transition-transform">
                  <div className="text-5xl font-bold text-blue-600 mb-2">50+</div>
                  <div className="text-gray-600 text-center">Expert Team</div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-center items-center transform hover:scale-105 transition-transform">
                  <div className="text-5xl font-bold text-blue-600 mb-2">98%</div>
                  <div className="text-gray-600 text-center">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
