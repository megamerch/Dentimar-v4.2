import { X } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment?: any;
}

export default function AppointmentModal({ isOpen, onClose, appointment }: AppointmentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        />

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

        <div className="inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-2xl">
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 px-6 py-8 sm:px-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Appointment Details
              </h2>
            </div>

            <div className="px-6 py-6 sm:px-10 sm:py-8">
              {appointment ? (
                <div className="space-y-4">
                  <p className="text-gray-600">Patient: {appointment.patient_name}</p>
                  <p className="text-gray-600">Date: {appointment.appointment_date}</p>
                  <p className="text-gray-600">Time: {appointment.appointment_time}</p>
                  <p className="text-gray-600">Service: {appointment.service_type}</p>
                </div>
              ) : (
                <p className="text-gray-600">No appointment data available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
