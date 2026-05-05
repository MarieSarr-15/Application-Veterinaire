
import React from 'react';
import { X, Calendar, Clock } from 'lucide-react';

interface AppointmentStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppointmentStatsModal: React.FC<AppointmentStatsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // Données d'exemple des rendez-vous
  const appointments = [
    { id: 1, patient: 'Luna', owner: 'Jean Dupont', time: '09:00', vet: 'Dr. Martin', type: 'Consultation' },
    { id: 2, patient: 'Max', owner: 'Marie Martin', time: '10:30', vet: 'Dr. Dubois', type: 'Vaccination' },
    { id: 3, patient: 'Belia', owner: 'Sophie Bernard', time: '11:00', vet: 'Dr. Bernard', type: 'Suivi' },
    { id: 4, patient: 'Minou', owner: 'Pierre Dubois', time: '14:00', vet: 'Dr. Martin', type: 'Consultation' },
    { id: 5, patient: 'Rex', owner: 'Paul Durant', time: '15:30', vet: 'Dr. Dubois', type: 'Chirurgie' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Rendez-vous d'aujourd'hui</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          <div className="mb-4">
            <p className="text-lg font-medium text-gray-900">Total: {appointments.length} rendez-vous</p>
          </div>
          <div className="space-y-3">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-teal-600">
                    <Clock size={16} />
                    <span className="font-medium">{appointment.time}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{appointment.patient}</h4>
                    <p className="text-sm text-gray-600">{appointment.owner}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{appointment.vet}</p>
                  <p className="text-sm text-gray-600">{appointment.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentStatsModal;
