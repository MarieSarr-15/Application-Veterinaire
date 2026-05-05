
import React, { useState } from 'react';
import { Plus, Search, Calendar, Clock, User } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../contexts/AuthContext';
import { useSearchParams } from 'react-router-dom';

const Appointments = () => {
  const [searchParams] = useSearchParams();
  const selectedVet = searchParams.get('vet');
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterVet, setFilterVet] = useState(selectedVet || 'tous');

  // Données d'exemple
  const appointments = [
    {
      id: 1,
      patientName: 'Luna',
      patientType: 'Chat',
      ownerName: 'Jean Dupont',
      vetName: 'Dr. Martin',
      vetId: '1',
      date: '2024-12-29',
      time: '14:30',
      type: 'Consultation générale',
      status: 'confirmé'
    },
    {
      id: 2,
      patientName: 'Max',
      patientType: 'Chien',
      ownerName: 'Marie Martin',
      vetName: 'Dr. Martin',
      vetId: '1',
      date: '2024-12-29',
      time: '16:00',
      type: 'Vaccination',
      status: 'confirmé'
    },
    {
      id: 3,
      patientName: 'Belia',
      patientType: 'Lapin',
      ownerName: 'Sophie Bernard',
      vetName: 'Dr. Dubois',
      vetId: '2',
      date: '2024-12-29',
      time: '15:15',
      type: 'Chirurgie',
      status: 'en_attente'
    }
  ];

  const veterinaires = [
    { id: '1', nom: 'Dr. Martin' },
    { id: '2', nom: 'Dr. Dubois' },
    { id: '3', nom: 'Dr. Bernard' }
  ];

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.ownerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVet = filterVet === 'tous' || appointment.vetId === filterVet;
    return matchesSearch && matchesVet;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmé':
        return 'bg-green-100 text-green-800';
      case 'en_attente':
        return 'bg-yellow-100 text-yellow-800';
      case 'annulé':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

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
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Rendez-vous</h1>
          <a
            href="/appointments/new"
            className="flex items-center space-x-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Plus size={20} />
            <span>Nouveau rendez-vous</span>
          </a>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Rechercher un rendez-vous..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterVet}
            onChange={(e) => setFilterVet(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          >
            <option value="tous">Tous les vétérinaires</option>
            {veterinaires.map((vet) => (
              <option key={vet.id} value={vet.id}>{vet.nom}</option>
            ))}
          </select>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getAnimalIcon(appointment.patientType)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{appointment.patientName}</h3>
                    <p className="text-sm text-gray-600">{appointment.patientType}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(appointment.status)}`}>
                  {appointment.status}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <User size={14} />
                  <span>{appointment.ownerName}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar size={14} />
                  <span>{appointment.date}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock size={14} />
                  <span>{appointment.time}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-900">{appointment.vetName}</p>
                <p className="text-xs text-gray-500">{appointment.type}</p>
              </div>
            </div>
          ))}
        </div>
        
        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📅</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun rendez-vous trouvé</h3>
            <p className="text-gray-600">Essayez de modifier vos critères de recherche ou ajoutez un nouveau rendez-vous.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Appointments;
