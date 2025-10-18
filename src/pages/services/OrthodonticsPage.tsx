import { useState } from 'react';
import { Calendar, CheckCircle, ArrowLeft } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ContactFormModal from '../../components/ContactFormModal';

export default function OrthodonticsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const goBack = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-navy-700 hover:text-cyan-500 font-medium mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Services
          </button>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Orthodontics
              </h1>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Achieve the perfectly aligned smile you've always wanted with orthodontic treatments at Dentimar in Puerto de Mazarrón. We offer modern solutions for straightening teeth and correcting bite issues.
              </p>
              <button
                onClick={openModal}
                className="inline-flex items-center gap-2 bg-navy-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-navy-800 transition-all transform hover:scale-105 shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                Book Orthodontic Consultation
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3845622/pexels-photo-3845622.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Orthodontics at Dentimar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Orthodontic Treatments</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Traditional Metal Braces',
                'Ceramic Braces',
                'Clear Aligners',
                'Lingual Braces',
                'Bite Correction',
                'Early Intervention Treatment',
                'Adult Orthodontics',
                'Retainers',
                'Orthognathic Surgery Coordination',
                'Orthodontic Emergency Care'
              ].map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 text-lg">{service}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/6528864/pexels-photo-6528864.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Orthodontic Treatment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Modern Orthodontic Solutions</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Dentimar in Puerto de Mazarrón offers comprehensive orthodontic treatments for patients of all ages. Whether you need traditional braces or prefer discreet clear aligners, we have the perfect solution to straighten your teeth.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our orthodontic specialists use advanced digital imaging and treatment planning software to create customized plans that deliver optimal results in the shortest time possible. We monitor your progress closely throughout treatment to ensure your smile develops beautifully.
              </p>
              <p className="text-gray-600 leading-relaxed">
                At our Puerto de Mazarrón clinic, we make orthodontic treatment affordable with flexible payment plans that work with your budget.
              </p>
            </div>
          </div>

          <div className="bg-navy-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Straighten Your Smile?
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Schedule your free orthodontic consultation at Dentimar in Puerto de Mazarrón.
            </p>
            <button
              onClick={openModal}
              className="inline-flex items-center gap-2 bg-white text-navy-700 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <Calendar className="w-5 h-5" />
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>

      <Footer />
      <ContactFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
