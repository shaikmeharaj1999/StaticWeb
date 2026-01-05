import { FaCheckCircle } from 'react-icons/fa';

const values = [
  'Innovation-driven approach to every project',
  'Transparent communication and collaboration',
  'Commitment to quality and excellence',
  'Continuous learning and adaptation',
  'Sustainable and scalable solutions',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About TechVision
            </h2>
            <p className="text-xl text-gray-600">
              Building the future of digital innovation
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Founded in 2009, TechVision has been at the forefront of digital transformation, helping businesses of all sizes leverage technology to achieve their goals. Our team of passionate developers, designers, and strategists work collaboratively to create solutions that make a real difference.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We believe in the power of technology to transform businesses and improve lives. Our mission is to make cutting-edge digital solutions accessible to organizations everywhere, enabling them to compete and thrive in an increasingly digital world.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Our Core Values
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div key={index} className="flex items-center group">
                  <FaCheckCircle className="text-blue-600 text-xl mr-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
