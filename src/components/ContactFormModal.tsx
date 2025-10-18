import { useState, useEffect } from 'react';
import { User, Mail, Phone, Calendar, CreditCard, Clock, MessageSquare, X } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { getTreatments, getAvailableTimeSlots, Treatment, AvailableTimeSlot } from '../lib/timeSlots';

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactFormModal({ isOpen, onClose }: ContactFormModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    existingPatient: '',
    dateOfBirth: '',
    idType: 'NIE',
    idNumber: '',
    phoneNumber: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    additionalInfo: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [availableSlots, setAvailableSlots] = useState<AvailableTimeSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadTreatments();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (formData.serviceType && formData.preferredDate) {
      loadAvailableSlots();
    } else {
      setAvailableSlots([]);
    }
  }, [formData.serviceType, formData.preferredDate]);

  const loadTreatments = async () => {
    const data = await getTreatments();
    setTreatments(data);
  };

  const loadAvailableSlots = async () => {
    if (!formData.serviceType || !formData.preferredDate) return;

    setLoadingSlots(true);
    const slots = await getAvailableTimeSlots(formData.preferredDate, formData.serviceType);
    setAvailableSlots(slots);
    setLoadingSlots(false);
  };

  const handleTreatmentChange = (treatmentId: string) => {
    const treatment = treatments.find(t => t.id === treatmentId);
    setSelectedTreatment(treatment || null);
    setFormData({ ...formData, serviceType: treatmentId, preferredTime: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    if (!isSupabaseConfigured || !supabase) {
      setStatus('error');
      setErrorMessage('Database connection not configured. Please contact us directly via WhatsApp at 635 80 32 53.');
      return;
    }

    try {
      const { error } = await supabase
        .from('appointment_requests')
        .insert([
          {
            full_name: formData.fullName,
            patient_name: formData.fullName,
            email: formData.email,
            patient_email: formData.email,
            existing_patient: formData.existingPatient,
            date_of_birth: formData.dateOfBirth,
            id_type: formData.idType,
            id_number: formData.idNumber,
            phone_number: formData.phoneNumber,
            patient_phone: formData.phoneNumber,
            service_type: selectedTreatment?.name || formData.serviceType,
            preferred_date: formData.preferredDate,
            appointment_date: formData.preferredDate,
            preferred_time: formData.preferredTime,
            appointment_time: formData.preferredTime,
            additional_info: formData.additionalInfo,
            notes: formData.additionalInfo,
            duration_minutes: selectedTreatment?.duration_minutes || 30
          }
        ]);

      if (error) throw error;

      setStatus('success');
      setFormData({
        fullName: '',
        email: '',
        existingPatient: '',
        dateOfBirth: '',
        idType: 'NIE',
        idNumber: '',
        phoneNumber: '',
        serviceType: '',
        preferredDate: '',
        preferredTime: '',
        additionalInfo: ''
      });

      setTimeout(() => {
        setStatus('idle');
        onClose();
      }, 3000);
    } catch (error) {
      setStatus('error');
      setErrorMessage('Failed to submit request. Please try contacting us via WhatsApp.');
      console.error('Error submitting form:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        />

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

        <div className="inline-block w-full max-w-4xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-2xl">
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 px-6 py-8 sm:px-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Book Your Appointment
              </h2>
              <p className="text-lg text-gray-600">
                Fill out the form below and we'll get back to you shortly
              </p>
            </div>

            <div className="px-6 py-6 sm:px-10 sm:py-8 max-h-[70vh] overflow-y-auto">
              {!isSupabaseConfigured && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-800 text-center">
                    Online booking is temporarily unavailable. Please contact us directly via WhatsApp at{' '}
                    <a href="https://wa.me/34635803253" className="font-semibold underline hover:text-yellow-900">
                      635 80 32 53
                    </a>
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <User className="w-4 h-4 mr-1.5 text-navy-600" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <Mail className="w-4 h-4 mr-1.5 text-navy-600" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="existingPatient" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      Are you an existing patient?
                    </label>
                    <select
                      id="existingPatient"
                      name="existingPatient"
                      required
                      value={formData.existingPatient}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                    >
                      <option value="">Please select</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="dateOfBirth" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <Calendar className="w-4 h-4 mr-1.5 text-navy-600" />
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      required
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="idType" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <CreditCard className="w-4 h-4 mr-1.5 text-navy-600" />
                      ID Type
                    </label>
                    <select
                      id="idType"
                      name="idType"
                      required
                      value={formData.idType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                    >
                      <option value="NIE">NIE</option>
                      <option value="DNI">DNI</option>
                      <option value="Passport">Passport</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="idNumber" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <CreditCard className="w-4 h-4 mr-1.5 text-navy-600" />
                      ID Number
                    </label>
                    <input
                      type="text"
                      id="idNumber"
                      name="idNumber"
                      required
                      value={formData.idNumber}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                      placeholder="Enter your ID number"
                    />
                  </div>

                  <div>
                    <label htmlFor="phoneNumber" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <Phone className="w-4 h-4 mr-1.5 text-navy-600" />
                      Phone Number
                    </label>
                    <div className="flex">
                      <div className="flex items-center px-3 bg-cyan-50 rounded-l-lg border-r border-cyan-200">
                        <span className="text-2xl mr-2">🇪🇸</span>
                        <span className="text-sm font-medium text-navy-700">+34</span>
                      </div>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        required
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        className="flex-1 px-4 py-3 bg-cyan-50 border-0 rounded-r-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                        placeholder="123 456 789"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="serviceType" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      Service Type
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      required
                      value={formData.serviceType}
                      onChange={(e) => handleTreatmentChange(e.target.value)}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                    >
                      <option value="">Select a service</option>
                      {treatments.map((treatment) => (
                        <option key={treatment.id} value={treatment.id}>
                          {treatment.name} ({treatment.duration_minutes} min)
                        </option>
                      ))}
                    </select>
                    {selectedTreatment && (
                      <p className="text-xs text-navy-600 mt-1">
                        Duration: {selectedTreatment.duration_minutes} minutes
                        {selectedTreatment.buffer_minutes > 0 && ` (+ ${selectedTreatment.buffer_minutes} min buffer)`}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="preferredDate" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <Calendar className="w-4 h-4 mr-1.5 text-navy-600" />
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      required
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferredTime" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                      <Clock className="w-4 h-4 mr-1.5 text-navy-600" />
                      Preferred Time
                    </label>
                    {loadingSlots ? (
                      <div className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg text-navy-600">
                        Loading available times...
                      </div>
                    ) : (
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        required
                        value={formData.preferredTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all"
                        disabled={!formData.serviceType || !formData.preferredDate}
                      >
                        <option value="">
                          {!formData.serviceType || !formData.preferredDate
                            ? 'Select service and date first'
                            : 'Select a time'}
                        </option>
                        {availableSlots.map((slot) => (
                          <option
                            key={slot.time}
                            value={slot.time}
                            disabled={!slot.available}
                          >
                            {slot.time} {!slot.available && '(Unavailable)'}
                          </option>
                        ))}
                      </select>
                    )}
                    {availableSlots.length === 0 && formData.serviceType && formData.preferredDate && !loadingSlots && (
                      <p className="text-xs text-red-600 mt-1">
                        No available time slots for this date. Please select a different date.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="additionalInfo" className="flex items-center text-sm font-medium text-navy-700 mb-2">
                    <MessageSquare className="w-4 h-4 mr-1.5 text-navy-600" />
                    Additional Information
                  </label>
                  <textarea
                    id="additionalInfo"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-cyan-50 border-0 rounded-lg focus:ring-2 focus:ring-navy-500 focus:bg-white transition-all resize-none"
                    placeholder="Any additional details we should know..."
                  />
                </div>

                <p className="text-sm text-red-500 mt-4">
                  Note: Weekend appointments are not available
                </p>

                {status === 'success' && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-medium">Request submitted successfully! We'll contact you soon to confirm your appointment.</p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800">{errorMessage}</p>
                  </div>
                )}

                <div className="flex gap-4 mt-6">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex-1 bg-navy-700 text-white py-4 rounded-lg font-semibold hover:bg-navy-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Submitting...
                      </span>
                    ) : (
                      'Submit Request'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
