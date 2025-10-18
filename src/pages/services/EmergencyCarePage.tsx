import { useState } from 'react';
import { Calendar, CheckCircle, ArrowLeft } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ContactFormModal from '../../components/ContactFormModal';

export default function EmergencyCarePage() {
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
                Emergency Dental Care
              </h1>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                When dental emergencies strike, Dentimar in Puerto de Mazarrón is here to help. We provide prompt, professional emergency dental care to relieve pain and address urgent oral health issues.
              </p>
              <button
                onClick={openModal}
                className="inline-flex items-center gap-2 bg-navy-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-navy-800 transition-all transform hover:scale-105 shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                Request Emergency Appointment
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3845653/pexels-photo-3845653.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Emergency Dental Care at Dentimar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Emergency Dental Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Severe Toothache Relief',
                'Broken or Chipped Tooth Repair',
                'Knocked-Out Tooth Treatment',
                'Lost Filling or Crown Replacement',
                'Dental Abscess Treatment',
                'Soft Tissue Injuries',
                'Jaw Pain and TMJ Issues',
                'Broken Braces or Wires',
                'Object Stuck Between Teeth',
                'Post-Treatment Complications'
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
                src="https://images.pexels.com/photos/3845630/pexels-photo-3845630.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Urgent Dental Treatment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Fast, Effective Emergency Care</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Dental emergencies can happen at any time, and when they do, you need immediate professional care. At Dentimar in Puerto de Mazarrón, we prioritize emergency cases to provide rapid relief from pain and prevent further complications.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our experienced emergency dental team is equipped to handle all types of urgent dental situations. We use advanced pain management techniques and state-of-the-art technology to diagnose and treat emergency conditions quickly and effectively.
              </p>
              <p className="text-gray-600 leading-relaxed">
                If you're experiencing a dental emergency in Puerto de Mazarrón, contact Dentimar immediately. We'll work to see you as soon as possible and provide the urgent care you need.
              </p>
            </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 mb-16">
            <h3 className="text-xl font-bold text-red-900 mb-3">When to Seek Emergency Dental Care</h3>
            <ul className="text-red-800 space-y-2">
              <li>• Severe, persistent toothache that doesn't respond to over-the-counter pain medication</li>
              <li>• Knocked-out permanent tooth (bring the tooth with you)</li>
              <li>• Broken or fractured tooth causing pain or sharp edges</li>
              <li>• Facial swelling or signs of infection</li>
              <li>• Uncontrolled bleeding from the mouth</li>
              <li>• Trauma or injury to teeth, jaw, or soft tissues</li>
            </ul>
          </div>

          <div className="bg-navy-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Emergency Dental Care?
            </h2>
            <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
              Contact Dentimar in Puerto de Mazarrón immediately for urgent dental treatment.
            </p>
            <button
              onClick={openModal}
              className="inline-flex items-center gap-2 bg-white text-navy-700 px-8 py-4 rounded-lg font-semibold hover:bg-cyan-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <Calendar className="w-5 h-5" />
              Get Emergency Help Now
            </button>
          </div>
        </div>
      </div>

      <Footer />
      <ContactFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
