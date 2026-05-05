
import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import Layout from '../components/layout/Layout';
import PatientCard from '../components/patients/PatientCard';
import PatientForm from '../components/patients/PatientForm';
import { useToast } from '@/hooks/use-toast';

const Patients = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [editingPatient, setEditingPatient] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('Tous');
  const { toast } = useToast();

  // Données d'exemple
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: 'Luna',
      type: 'Chat' as const,
      breed: 'Persan',
      owner: 'Jean Dupont',
      lastVisit: '15/12/2024',
      nextAppointment: '22/12/2024',
      birthDate: '2018-04-12',
      weight: '4.2',
      gender: 'Femelle'
    },
    {
      id: 2,
      name: 'Max',
      type: 'Chien' as const,
      breed: 'Golden Retriever',
      owner: 'Marie Martin',
      lastVisit: '10/12/2024',
      birthDate: '2020-07-15',
      weight: '28.5',
      gender: 'Mâle'
    },
    {
      id: 3,
      name: 'Belia',
      type: 'Lapin' as const,
      breed: 'Nain Hollandais',
      owner: 'Sophie Bernard',
      lastVisit: '18/12/2024',
      nextAppointment: '25/12/2024',
      birthDate: '2021-02-20',
      weight: '1.8',
      gender: 'Femelle'
    }
  ]);

  const handleAddPatient = (patientData: any) => {
    const newPatient = {
      ...patientData,
      id: patients.length + 1,
      lastVisit: new Date().toLocaleDateString('fr-FR'),
    };
    setPatients([...patients, newPatient]);
    toast({
      title: "Patient ajouté",
      description: `${newPatient.name} a été ajouté avec succès.`,
    });
    console.log('Nouveau patient ajouté:', newPatient);
  };

  const handleEditPatient = (patientData: any) => {
    setPatients(patients.map(patient => 
      patient.id === editingPatient.id 
        ? { ...patientData, id: editingPatient.id, lastVisit: patient.lastVisit }
        : patient
    ));
    toast({
      title: "Patient modifié",
      description: `${patientData.name} a été modifié avec succès.`,
    });
    setEditingPatient(null);
  };

  const handleDeletePatient = (patientId: number) => {
    const patientToDelete = patients.find(p => p.id === patientId);
    setPatients(patients.filter(patient => patient.id !== patientId));
    toast({
      title: "Patient supprimé",
      description: `${patientToDelete?.name} a été supprimé avec succès.`,
    });
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'Tous' || patient.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Plus size={20} />
            <span>Ajouter un patient</span>
          </button>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Rechercher un patient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          >
            <option value="Tous">Tous les animaux</option>
            <option value="Chat">Chats</option>
            <option value="Chien">Chiens</option>
            <option value="Lapin">Lapins</option>
          </select>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.map((patient) => (
            <div key={patient.id} className="relative group">
              <PatientCard
                patient={patient}
                onClick={() => setSelectedPatient(patient)}
              />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex space-x-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingPatient(patient);
                  }}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  title="Modifier"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${patient.name} ?`)) {
                      handleDeletePatient(patient.id);
                    }
                  }}
                  className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  title="Supprimer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🐾</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun patient trouvé</h3>
            <p className="text-gray-600">Essayez de modifier vos critères de recherche ou ajoutez un nouveau patient.</p>
          </div>
        )}
      </div>
      
      <PatientForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleAddPatient}
      />
      
      <PatientForm
        isOpen={!!editingPatient}
        onClose={() => setEditingPatient(null)}
        onSubmit={handleEditPatient}
        patient={editingPatient}
      />
      
      {selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Détails du patient</h2>
            <div className="space-y-3">
              <div>
                <span className="font-medium">Nom:</span> {selectedPatient.name}
              </div>
              <div>
                <span className="font-medium">Type:</span> {selectedPatient.type}
              </div>
              <div>
                <span className="font-medium">Race:</span> {selectedPatient.breed}
              </div>
              <div>
                <span className="font-medium">Propriétaire:</span> {selectedPatient.owner}
              </div>
              <div>
                <span className="font-medium">Dernière visite:</span> {selectedPatient.lastVisit}
              </div>
            </div>
            <button
              onClick={() => setSelectedPatient(null)}
              className="w-full mt-6 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Patients;
