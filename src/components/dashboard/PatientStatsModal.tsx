
import React from 'react';
import { X } from 'lucide-react';

interface PatientStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  patients: any[];
}

const PatientStatsModal: React.FC<PatientStatsModalProps> = ({ isOpen, onClose, patients }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Détails des Patients</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          <div className="mb-4">
            <p className="text-lg font-medium text-gray-900">Total: {patients.length} patients</p>
          </div>
          <div className="space-y-3">
            {patients.map((patient) => (
              <div
                key={patient.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                    {patient.type === 'Chat' ? '🐱' : patient.type === 'Chien' ? '🐶' : '🐰'}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{patient.name}</h4>
                    <p className="text-sm text-gray-600">{patient.type} • {patient.owner}</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{patient.lastVisit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientStatsModal;
