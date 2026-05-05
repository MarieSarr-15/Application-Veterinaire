
import React, { useState } from 'react';
import { Plus, Search, Phone, Mail, Edit, Trash2 } from 'lucide-react';
import Layout from '../components/layout/Layout';
import OwnerForm from '../components/owners/OwnerForm';

const Owners = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedOwner, setSelectedOwner] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Données d'exemple avec state
  const [owners, setOwners] = useState([
    {
      id: 1,
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean.dupont@email.com',
      phone: '06 12 34 56 78',
      address: '123 Rue de la Paix, 75001 Paris',
      pets: ['Luna']
    },
    {
      id: 2,
      firstName: 'Marie',
      lastName: 'Martin',
      email: 'marie.martin@email.com',
      phone: '06 98 76 54 32',
      address: '456 Avenue des Champs, 75008 Paris',
      pets: ['Max']
    },
    {
      id: 3,
      firstName: 'Sophie',
      lastName: 'Bernard',
      email: 'sophie.bernard@email.com',
      phone: '06 11 22 33 44',
      address: '789 Boulevard Saint-Germain, 75007 Paris',
      pets: ['Belia']
    }
  ]);

  const filteredOwners = owners.filter(owner => 
    `${owner.firstName} ${owner.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    owner.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddOwner = (ownerData: any) => {
    const newOwner = {
      ...ownerData,
      id: owners.length + 1,
      pets: []
    };
    setOwners([...owners, newOwner]);
    console.log('Nouveau propriétaire ajouté:', newOwner);
  };

  const handleEditOwner = (ownerData: any) => {
    setOwners(owners.map(owner => 
      owner.id === selectedOwner.id 
        ? { ...owner, ...ownerData }
        : owner
    ));
    console.log('Propriétaire modifié:', ownerData);
  };

  const handleDeleteOwner = (ownerId: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce propriétaire ?')) {
      setOwners(owners.filter(owner => owner.id !== ownerId));
      console.log('Propriétaire supprimé:', ownerId);
    }
  };

  const openEditForm = (owner: any) => {
    setSelectedOwner(owner);
    setShowForm(true);
  };

  const closeForm = () => {
    setSelectedOwner(null);
    setShowForm(false);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Propriétaires</h1>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Plus size={20} />
            <span>Ajouter un propriétaire</span>
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Rechercher un propriétaire..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOwners.map((owner) => (
            <div
              key={owner.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {owner.firstName} {owner.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {owner.pets.length} animal{owner.pets.length > 1 ? 'x' : ''}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => openEditForm(owner)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDeleteOwner(owner.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Mail size={14} />
                  <span>{owner.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone size={14} />
                  <span>{owner.phone}</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 mb-2">Animaux:</p>
                <div className="flex flex-wrap gap-1">
                  {owner.pets.length > 0 ? (
                    owner.pets.map((pet, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-teal-100 text-teal-800 text-xs rounded-full"
                      >
                        {pet}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400">Aucun animal</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <OwnerForm
        isOpen={showForm}
        onClose={closeForm}
        onSubmit={selectedOwner ? handleEditOwner : handleAddOwner}
        owner={selectedOwner}
      />
    </Layout>
  );
};

export default Owners;
