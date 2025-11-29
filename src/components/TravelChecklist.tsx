import { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';

interface ChecklistItem {
  id: string;
  text: string;
  category: 'documents' | 'packing' | 'preparation' | 'safety';
}

const checklistItems: ChecklistItem[] = [
  // Documents
  { id: 'passport', text: 'Valid Passport/Visa', category: 'documents' },
  { id: 'id', text: 'Government ID', category: 'documents' },
  { id: 'tickets', text: 'Travel Tickets (Flight/Train/Bus)', category: 'documents' },
  { id: 'insurance', text: 'Travel Insurance', category: 'documents' },
  { id: 'hotel', text: 'Hotel/Accommodation Confirmation', category: 'documents' },
  { id: 'currency', text: 'Local Currency/Cards', category: 'documents' },
  
  // Packing
  { id: 'clothes', text: 'Weather-appropriate Clothing', category: 'packing' },
  { id: 'toiletries', text: 'Toiletries & Personal Care', category: 'packing' },
  { id: 'medications', text: 'Prescription Medications', category: 'packing' },
  { id: 'electronics', text: 'Chargers & Adapters', category: 'packing' },
  { id: 'firstaid', text: 'First Aid Kit', category: 'packing' },
  
  // Preparation
  { id: 'research', text: 'Research Destination & Culture', category: 'preparation' },
  { id: 'maps', text: 'Download Offline Maps', category: 'preparation' },
  { id: 'contacts', text: 'Emergency Contacts', category: 'preparation' },
  { id: 'vaccinations', text: 'Required Vaccinations', category: 'preparation' },
  
  // Safety
  { id: 'copies', text: 'Copies of Important Documents', category: 'safety' },
  { id: 'notify', text: 'Notify Bank of Travel Plans', category: 'safety' },
  { id: 'embassy', text: 'Embassy Contact Information', category: 'safety' },
];

export default function TravelChecklist() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const categories = ['documents', 'packing', 'preparation', 'safety'] as const;
  const categoryLabels = {
    documents: '📄 Documents',
    packing: '🎒 Packing',
    preparation: '📋 Preparation',
    safety: '🔒 Safety',
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Travel Checklist</h2>
      
      <div className="space-y-4">
        {categories.map((category) => {
          const items = checklistItems.filter(item => item.category === category);
          return (
            <div key={category} className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-700 mb-3">{categoryLabels[category]}</h3>
              <div className="space-y-2">
                {items.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={checkedItems.has(item.id)}
                      onChange={() => toggleItem(item.id)}
                      className="hidden"
                    />
                    {checkedItems.has(item.id) ? (
                      <CheckSquare className="w-5 h-5 text-primary-600" />
                    ) : (
                      <Square className="w-5 h-5 text-gray-400" />
                    )}
                    <span className={checkedItems.has(item.id) ? 'line-through text-gray-500' : 'text-gray-700'}>
                      {item.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          Progress: {checkedItems.size} / {checklistItems.length} items completed
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(checkedItems.size / checklistItems.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

