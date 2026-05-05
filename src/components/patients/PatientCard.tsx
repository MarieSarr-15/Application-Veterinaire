
import React from 'react';
import { Heart, User, Calendar } from 'lucide-react';

interface Patient {
  id: number;
  name: string;
  type: 'Chat' | 'Chien' | 'Lapin';
  breed: string;
  owner: string;
  lastVisit: string;
  nextAppointment?: string;
}

interface PatientCardProps {
  patient: Patient;
  onClick: () => void;
}

const PatientCard = ({ patient, onClick }: PatientCardProps) => {
  const getAnimalIcon = (type: string) => {
    switch (type) {
      case 'Chat':
        return '🐱';
      case 'Chien':
        return '🐶';
      case 'Lapin':
        return '🐰';
      default:
        return '🐾';
    }
  };

  return (
    <div 
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-2xl">
            {getAnimalIcon(patient.type)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{patient.name}</h3>
            <p className="text-sm text-gray-600">{patient.type} • {patient.breed}</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
          {patient.type}
        </span>
      </div>
      
      <div className="mt-4 space-y-2">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <User size={14} />
          <span>{patient.owner}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar size={14} />
          <span>Dernière visite: {patient.lastVisit}</span>
        </div>
        {patient.nextAppointment && (
          <div className="flex items-center space-x-2 text-sm text-teal-600">
            <Heart size={14} />
            <span>Prochain RDV: {patient.nextAppointment}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientCard;
