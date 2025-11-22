import React, { useState, useEffect } from 'react';

interface Requirement {
  id: string;
  description: string;
  status: 'pending' | 'inProgress' | 'completed';
  priority: 'high' | 'medium' | 'low';
}

interface GatherRequirementsProps {
  initialRequirements?: Requirement[];
  onRequirementsChange?: (requirements: Requirement[]) => void;
}

const GatherRequirements: React.FC<GatherRequirementsProps> = ({ initialRequirements = [], onRequirementsChange }) => {
  const [requirements, setRequirements] = useState<Requirement[]>(initialRequirements);
  const [newRequirementDescription, setNewRequirementDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (onRequirementsChange) {
      onRequirementsChange(requirements);
    }
  }, [requirements, onRequirementsChange]);

  const handleAddRequirement = () => {
    if (!newRequirementDescription.trim()) return;

    setIsLoading(true);
    setError(null);

    // Simulate API call (replace with actual API call)
    setTimeout(() => {
      try {
        const newRequirement: Requirement = {
          id: Math.random().toString(36).substring(2, 15),
          description: newRequirementDescription,
          status: 'pending',
          priority: 'medium',
        };

        setRequirements([...requirements, newRequirement]);
        setNewRequirementDescription('');
      } catch (e: any) {
        setError(e.message || 'Failed to add requirement.');
      } finally {
        setIsLoading(false);
      }
    }, 500);
  };

  const handleUpdateRequirement = (id: string, updates: Partial<Requirement>) => {
    setRequirements(
      requirements.map((req) => (req.id === id ? { ...req, ...updates } : req))
    );
  };

  const handleDeleteRequirement = (id: string) => {
    setRequirements(requirements.filter((req) => req.id !== id));
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Content Requirements</h2>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      <div className="mb-4 flex">
        <input
          type="text"
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
          placeholder="Enter requirement description"
          value={newRequirementDescription}
          onChange={(e) => setNewRequirementDescription(e.target.value)}
          aria-label="New requirement description"
        />
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={handleAddRequirement}
          disabled={isLoading}
        >
          {isLoading ? 'Adding...' : 'Add Requirement'}
        </button>
      </div>

      {isLoading && !newRequirementDescription.trim() && <div className="text-gray-500">Loading...</div>}

      {requirements.length === 0 && !isLoading && <div className="text-gray-500">No requirements yet.</div>}

      <ul className="divide-y divide-gray-200">
        {requirements.map((requirement) => (
          <li key={requirement.id} className="py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-800">{requirement.description}</p>
                <div className="flex space-x-2 mt-1">
                  <span className="text-sm text-gray-500">Status: {requirement.status}</span>
                  <span className="text-sm text-gray-500">Priority: {requirement.priority}</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <select
                  className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  value={requirement.status}
                  onChange={(e) => handleUpdateRequirement(requirement.id, { status: e.target.value as Requirement['status'] })}
                  aria-label={`Update status for requirement ${requirement.description}`}
                >
                  <option value="pending">Pending</option>
                  <option value="inProgress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <select
                  className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  value={requirement.priority}
                  onChange={(e) => handleUpdateRequirement(requirement.id, { priority: e.target.value as Requirement['priority'] })}
                  aria-label={`Update priority for requirement ${requirement.description}`}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <button
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                  onClick={() => handleDeleteRequirement(requirement.id)}
                  aria-label={`Delete requirement ${requirement.description}`}
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GatherRequirements;

import React, { useState, useEffect } from 'react';

interface Requirement {
  id: string;
  description: string;
  status: 'pending' | 'inProgress' | 'completed';
  priority: 'high' | 'medium' | 'low';
}

interface GatherRequirementsProps {
  initialRequirements?: Requirement[];
  onRequirementsChange?: (requirements: Requirement[]) => void;
}

const GatherRequirements: React.FC<GatherRequirementsProps> = ({ initialRequirements = [], onRequirementsChange }) => {
  const [requirements, setRequirements] = useState<Requirement[]>(initialRequirements);
  const [newRequirementDescription, setNewRequirementDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (onRequirementsChange) {
      onRequirementsChange(requirements);
    }
  }, [requirements, onRequirementsChange]);

  const handleAddRequirement = () => {
    if (!newRequirementDescription.trim()) return;

    setIsLoading(true);
    setError(null);

    // Simulate API call (replace with actual API call)
    setTimeout(() => {
      try {
        const newRequirement: Requirement = {
          id: Math.random().toString(36).substring(2, 15),
          description: newRequirementDescription,
          status: 'pending',
          priority: 'medium',
        };

        setRequirements([...requirements, newRequirement]);
        setNewRequirementDescription('');
      } catch (e: any) {
        setError(e.message || 'Failed to add requirement.');
      } finally {
        setIsLoading(false);
      }
    }, 500);
  };

  const handleUpdateRequirement = (id: string, updates: Partial<Requirement>) => {
    setRequirements(
      requirements.map((req) => (req.id === id ? { ...req, ...updates } : req))
    );
  };

  const handleDeleteRequirement = (id: string) => {
    setRequirements(requirements.filter((req) => req.id !== id));
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Content Requirements</h2>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      <div className="mb-4 flex">
        <input
          type="text"
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mr-2"
          placeholder="Enter requirement description"
          value={newRequirementDescription}
          onChange={(e) => setNewRequirementDescription(e.target.value)}
          aria-label="New requirement description"
        />
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={handleAddRequirement}
          disabled={isLoading}
        >
          {isLoading ? 'Adding...' : 'Add Requirement'}
        </button>
      </div>

      {isLoading && !newRequirementDescription.trim() && <div className="text-gray-500">Loading...</div>}

      {requirements.length === 0 && !isLoading && <div className="text-gray-500">No requirements yet.</div>}

      <ul className="divide-y divide-gray-200">
        {requirements.map((requirement) => (
          <li key={requirement.id} className="py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-800">{requirement.description}</p>
                <div className="flex space-x-2 mt-1">
                  <span className="text-sm text-gray-500">Status: {requirement.status}</span>
                  <span className="text-sm text-gray-500">Priority: {requirement.priority}</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <select
                  className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  value={requirement.status}
                  onChange={(e) => handleUpdateRequirement(requirement.id, { status: e.target.value as Requirement['status'] })}
                  aria-label={`Update status for requirement ${requirement.description}`}
                >
                  <option value="pending">Pending</option>
                  <option value="inProgress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <select
                  className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  value={requirement.priority}
                  onChange={(e) => handleUpdateRequirement(requirement.id, { priority: e.target.value as Requirement['priority'] })}
                  aria-label={`Update priority for requirement ${requirement.description}`}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                <button
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                  onClick={() => handleDeleteRequirement(requirement.id)}
                  aria-label={`Delete requirement ${requirement.description}`}
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GatherRequirements;