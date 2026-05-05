
import React from 'react';
import { X, Mail, Phone, MapPin } from 'lucide-react';

interface OwnerStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const OwnerStatsModal: React.FC<OwnerStatsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // Données d'exemple des propriétaires
  const owners = [
    { id: 1, firstName: 'Jean', lastName: 'Dupont', email: 'jean.dupont@email.com', phone: '06 12 34 56 78', address: '123 Rue de la Paix, Paris', pets: ['Luna'] },
    { id: 2, firstName: 'Marie', lastName: 'Martin', email: 'marie.martin@email.com', phone: '06 23 45 67 89', address: '456 Avenue des Champs, Lyon', pets: ['Max'] },
    { id: 3, firstName: 'Sophie', lastName: 'Bernard', email: 'sophie.bernard@email.com', phone: '06 34 56 78 90', address: '789 Boulevard Saint-Germain, Marseille', pets: ['Belia'] },
    { id: 4, firstName: 'Pierre', lastName: 'Dubois', email: 'pierre.dubois@email.com', phone: '06 45 67 89 01', address: '321 Rue du Commerce, Bordeaux', pets: ['Minou'] },
    { id: 5, firstName: 'Paul', lastName: 'Durant', email: 'paul.durant@email.com', phone: '06 56 78 90 12', address: '654 Place de la République, Toulouse', pets: ['Rex'] },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Détails des Propriétaires</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          <div className="mb-4">
            <p className="text-lg font-medium text-gray-900">Total: {owners.length} propriétaires</p>
          </div>
          <div className="space-y-4">
            {owners.map((owner) => (
              <div
                key={owner.id}
                className="p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-semibold text-lg">
                        {owner.firstName.charAt(0)}{owner.lastName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{owner.firstName} {owner.lastName}</h4>
                      <p className="text-sm text-gray-600">Animaux: {owner.pets.join(', ')}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 ml-16">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Mail size={14} />
                    <span>{owner.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Phone size={14} />
                    <span>{owner.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 md:col-span-2">
                    <MapPin size={14} />
                    <span>{owner.address}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerStatsModal;
