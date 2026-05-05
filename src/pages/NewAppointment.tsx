
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Stethoscope, Heart } from 'lucide-react';
import Layout from '../components/layout/Layout';

const NewAppointment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    veterinaire: '',
    typeConsultation: '',
    date: '',
    heure: '',
    proprietaire: '',
    patient: ''
  });

  const veterinaires = [
    { id: '1', nom: 'Dr. Martin' },
    { id: '2', nom: 'Dr. Dubois' },
    { id: '3', nom: 'Dr. Bernard' }
  ];

  const typesConsultation = [
    'Consultation générale',
    'Vaccination',
    'Chirurgie',
    'Urgence',
    'Contrôle',
    'Stérilisation'
  ];

  const proprietaires = [
    { id: '1', nom: 'Jean Dupont', patients: ['Luna', 'Felix'] },
    { id: '2', nom: 'Marie Martin', patients: ['Max'] },
    { id: '3', nom: 'Sophie Bernard', patients: ['Belia'] }
  ];

  const selectedProprietaire = proprietaires.find(p => p.id === formData.proprietaire);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Nouveau rendez-vous:', formData);
    navigate('/appointments');
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/appointments')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Nouveau rendez-vous</h1>
        </div>
        
        <div className="max-w-2xl">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="veterinaire" className="block text-sm font-medium text-gray-700 mb-2">
                  <Stethoscope size={16} className="inline mr-2" />
                  Vétérinaire
                </label>
                <select
                  id="veterinaire"
                  value={formData.veterinaire}
                  onChange={(e) => setFormData({ ...formData, veterinaire: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Sélectionner un vétérinaire</option>
                  {veterinaires.map((vet) => (
                    <option key={vet.id} value={vet.id}>{vet.nom}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="typeConsultation" className="block text-sm font-medium text-gray-700 mb-2">
                  Type de consultation
                </label>
                <select
                  id="typeConsultation"
                  value={formData.typeConsultation}
                  onChange={(e) => setFormData({ ...formData, typeConsultation: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Sélectionner le type</option>
                  {typesConsultation.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar size={16} className="inline mr-2" />
                    Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="heure" className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock size={16} className="inline mr-2" />
                    Heure
                  </label>
                  <input
                    id="heure"
                    type="time"
                    value={formData.heure}
                    onChange={(e) => setFormData({ ...formData, heure: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="proprietaire" className="block text-sm font-medium text-gray-700 mb-2">
                  <User size={16} className="inline mr-2" />
                  Propriétaire
                </label>
                <select
                  id="proprietaire"
                  value={formData.proprietaire}
                  onChange={(e) => setFormData({ ...formData, proprietaire: e.target.value, patient: '' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Sélectionner un propriétaire</option>
                  {proprietaires.map((prop) => (
                    <option key={prop.id} value={prop.id}>{prop.nom}</option>
                  ))}
                </select>
              </div>

              {selectedProprietaire && (
                <div>
                  <label htmlFor="patient" className="block text-sm font-medium text-gray-700 mb-2">
                    <Heart size={16} className="inline mr-2" />
                    Patient
                  </label>
                  <select
                    id="patient"
                    value={formData.patient}
                    onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    <option value="">Sélectionner un patient</option>
                    {selectedProprietaire.patients.map((patient) => (
                      <option key={patient} value={patient}>{patient}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex space-x-4 pt-6">
                <button
                  type="button"
                  onClick={() => navigate('/appointments')}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Créer le rendez-vous
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NewAppointment;
