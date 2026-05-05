
import React, { useState } from 'react';
import { Users, Heart, Calendar } from 'lucide-react';
import Layout from '../components/layout/Layout';
import StatsCard from '../components/dashboard/StatsCard';
import PatientStatsModal from '../components/dashboard/PatientStatsModal';
import AppointmentStatsModal from '../components/dashboard/AppointmentStatsModal';
import OwnerStatsModal from '../components/dashboard/OwnerStatsModal';

const Dashboard = () => {
  const [patientModalOpen, setPatientModalOpen] = useState(false);
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);

  // Données d'exemple des patients
  const mockPatients = [
    { id: 1, name: 'Luna', type: 'Chat', owner: 'Jean Dupont', lastVisit: '2024-01-15' },
    { id: 2, name: 'Max', type: 'Chien', owner: 'Marie Martin', lastVisit: '2024-01-14' },
    { id: 3, name: 'Belia', type: 'Chat', owner: 'Sophie Bernard', lastVisit: '2024-01-13' },
    { id: 4, name: 'Minou', type: 'Chat', owner: 'Pierre Dubois', lastVisit: '2024-01-12' },
    { id: 5, name: 'Rex', type: 'Chien', owner: 'Paul Durant', lastVisit: '2024-01-11' },
  ];

  const stats = [
    {
      title: 'Total Patients',
      value: mockPatients.length.toString(),
      change: '+12',
      changeType: 'increase' as const,
      icon: Heart,
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600',
      onClick: () => setPatientModalOpen(true)
    },
    {
      title: 'Rendez-vous Aujourd\'hui',
      value: '23',
      change: '+3',
      changeType: 'increase' as const,
      icon: Calendar,
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
      onClick: () => setAppointmentModalOpen(true)
    },
    {
      title: 'Propriétaires',
      value: '89',
      change: '+5',
      changeType: 'increase' as const,
      icon: Users,
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
      onClick: () => setOwnerModalOpen(true)
    }
  ];

  const recentAppointments = [
    { time: '09:00', patient: 'Max (Chien)', owner: 'Marie Dubois', type: 'Vaccination' },
    { time: '10:30', patient: 'Luna (Chat)', owner: 'Pierre Martin', type: 'Consultation' },
    { time: '14:00', patient: 'Rocky (Chien)', owner: 'Sophie Bernard', type: 'Chirurgie' },
    { time: '15:30', patient: 'Mimi (Chat)', owner: 'Jean Dupont', type: 'Contrôle' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Rendez-vous d'aujourd'hui</h2>
            <div className="space-y-4">
              {recentAppointments.map((appointment, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="bg-teal-100 text-teal-600 px-2 py-1 rounded text-sm font-medium">
                      {appointment.time}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{appointment.patient}</p>
                      <p className="text-sm text-gray-600">{appointment.owner}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{appointment.type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Activité récente</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Nouveau patient ajouté</p>
                  <p className="text-xs text-gray-600">Il y a 2 heures</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Rendez-vous confirmé</p>
                  <p className="text-xs text-gray-600">Il y a 3 heures</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Vaccination effectuée</p>
                  <p className="text-xs text-gray-600">Il y a 5 heures</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PatientStatsModal 
        isOpen={patientModalOpen} 
        onClose={() => setPatientModalOpen(false)}
        patients={mockPatients}
      />
      <AppointmentStatsModal 
        isOpen={appointmentModalOpen} 
        onClose={() => setAppointmentModalOpen(false)}
      />
      <OwnerStatsModal 
        isOpen={ownerModalOpen} 
        onClose={() => setOwnerModalOpen(false)}
      />
    </Layout>
  );
};

export default Dashboard;
