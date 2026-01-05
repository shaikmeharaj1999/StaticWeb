import { FaCode, FaMobile, FaCloud, FaPalette, FaChartLine, FaShieldAlt } from 'react-icons/fa';

const services = [
  {
    icon: FaCode,
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies for optimal performance and user experience.',
  },
  {
    icon: FaMobile,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications that engage users and drive business growth.',
  },
  {
    icon: FaCloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services to power your digital transformation.',
  },
  {
    icon: FaPalette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive designs that create memorable user experiences and strengthen your brand.',
  },
  {
    icon: FaChartLine,
    title: 'Digital Marketing',
    description: 'Data-driven marketing strategies that increase visibility and drive qualified leads to your business.',
  },
  {
    icon: FaShieldAlt,
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets and ensure business continuity.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to meet your unique business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
