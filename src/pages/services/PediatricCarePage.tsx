import { useState } from 'react';
import { Calendar, CheckCircle, ArrowLeft } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ContactFormModal from '../../components/ContactFormModal';

export default function PediatricCarePage() {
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
                Pediatric Dental Care
              </h1>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Give your child a healthy start with specialized pediatric dental care at Dentimar in Puerto de Mazarrón. We create a fun, comfortable environment where children learn to love taking care of their teeth.
              </p>
              <button
                onClick={openModal}
                className="inline-flex items-center gap-2 bg-navy-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-navy-800 transition-all transform hover:scale-105 shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                Book Child's Appointment
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/8954965/pexels-photo-8954965.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Pediatric Dental Care at Dentimar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Children's Dental Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'First Dental Visits',
                'Pediatric Examinations',
                'Children Teeth Cleaning',
                'Fluoride Treatments',
                'Dental Sealants',
                'Cavity Prevention Education',
                'Baby Tooth Extractions',
                'Early Orthodontic Assessment',
                'Dental Injury Treatment',
                'Habit Counseling'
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
                alt="Happy Child at Dentist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">A Positive Dental Experience</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                At Dentimar in Puerto de Mazarrón, we specialize in making dental visits enjoyable for children. Our gentle, patient-centered approach helps kids feel safe and comfortable, building positive associations with dental care from an early age.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our pediatric dental team has extensive experience working with children of all ages, from infants to teenagers. We use child-friendly language and techniques to explain procedures in ways that are easy for kids to understand.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Parents in Puerto de Mazarrón trust Dentimar to provide compassionate, comprehensive dental care that sets the foundation for a lifetime of healthy smiles.
              </p>
            </div>
          </div>

          <div className="bg-navy-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your Child's Dental Journey
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Schedule your child's first visit at Dentimar in Puerto de Mazarrón today.
            </p>
            <button
              onClick={openModal}
              className="inline-flex items-center gap-2 bg-white text-navy-700 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment Now
            </button>
          </div>
        </div>
      </div>

      <Footer />
      <ContactFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
