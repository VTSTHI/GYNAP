import React, { useState, useEffect } from 'react';
import { invitationAPI } from '../services/api';

// Working Questionnaire Component
const WorkingQuestionnaire = () => {
  const [responses, setResponses] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    nationality: '',
    countryOfResidence: '',
    gender: '',
    nativeLanguage: '',
    germanLevel: '',
    englishLevel: '',
    childcareExperience: '',
    startDate: '',
    duration: '',
    workingHours: '',
    drivingLicense: '',
    swimming: '',
    motivation: ''
  });

  const [currentSection, setCurrentSection] = useState(0);
  const [saved, setSaved] = useState(false);

  const sections = [
    {
      title: 'Personal Information',
      fields: [
        { id: 'firstName', label: 'First Name', type: 'text', required: true },
        { id: 'lastName', label: 'Last Name', type: 'text', required: true },
        { id: 'email', label: 'Email', type: 'email', required: true },
        { id: 'phone', label: 'Phone', type: 'tel', required: true },
        { id: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
        { id: 'nationality', label: 'Nationality', type: 'text', required: true },
        { id: 'countryOfResidence', label: 'Country of Residence', type: 'text', required: true },
        { id: 'gender', label: 'Gender', type: 'select', required: true, options: ['Female', 'Male', 'Other'] }
      ]
    },
    {
      title: 'Language Skills',
      fields: [
        { id: 'nativeLanguage', label: 'Native Language', type: 'text', required: true },
        { id: 'germanLevel', label: 'German Level', type: 'select', required: true, options: ['Beginner', 'Intermediate', 'Advanced', 'Fluent'] },
        { id: 'englishLevel', label: 'English Level', type: 'select', required: true, options: ['Beginner', 'Intermediate', 'Advanced', 'Fluent'] }
      ]
    },
    {
      title: 'Experience & Preferences',
      fields: [
        { id: 'childcareExperience', label: 'Childcare Experience', type: 'select', required: true, options: ['None', 'Little', 'Moderate', 'Extensive'] },
        { id: 'startDate', label: 'Preferred Start Date', type: 'date', required: true },
        { id: 'duration', label: 'Preferred Duration', type: 'select', required: true, options: ['6 months', '12 months', '18 months', '24 months'] },
        { id: 'workingHours', label: 'Preferred Working Hours', type: 'select', required: true, options: ['25 hours/week', '30 hours/week', '35 hours/week', '40 hours/week'] },
        { id: 'drivingLicense', label: 'Driving License', type: 'select', required: true, options: ['Yes', 'No'] },
        { id: 'swimming', label: 'Swimming Skills', type: 'select', required: true, options: ['Yes', 'No'] }
      ]
    },
    {
      title: 'Motivation',
      fields: [
        { id: 'motivation', label: 'Why do you want to become an Au Pair?', type: 'textarea', required: true }
      ]
    }
  ];

  const handleInputChange = (fieldId, value) => {
    setResponses(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleSave = async () => {
    try {
      // Import questionnaireAPI dynamically to avoid circular dependency
      const { questionnaireAPI } = await import('../services/api');
      await questionnaireAPI.saveResponses(responses);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Error saving responses:', error);
      alert('Error saving responses: ' + error.message);
    }
  };

  const renderField = (field) => {
    const value = responses[field.id] || '';

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
      case 'date':
        return (
          <input
            type={field.type}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        );
      
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Please select...</option>
            {field.options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        );
      
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        );
    }
  };

  const currentSectionData = sections[currentSection];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Au Pair Questionnaire</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {currentSection + 1} / {sections.length}
              </span>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-6">{currentSectionData.title}</h2>
          
          <div className="space-y-6">
            {currentSectionData.fields.map(field => (
              <div key={field.id}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </label>
                {renderField(field)}
              </div>
            ))}
          </div>
          
          <div className="flex justify-between items-center mt-8 pt-6 border-t">
            <button
              type="button"
              onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
              disabled={currentSection === 0}
              className={`px-4 py-2 rounded-md ${
                currentSection === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              Previous
            </button>
            
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={handleSave}
                className={`px-6 py-2 rounded-md ${
                  saved ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {saved ? 'Saved!' : 'Save'}
              </button>
              
              {currentSection < sections.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentSection(currentSection + 1)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSave}
                  className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
                >
                  Complete
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const TestQuestionnaire = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const initializeAndLoad = async () => {
      try {
        const urlToken = window.location.pathname.split('/')[2];
        if (!urlToken) {
          setError('Invalid invitation link');
          setLoading(false);
          return;
        }

        console.log('Initializing with token:', urlToken);

        // Initialize au pair with invitation token
        await invitationAPI.initializeAuPair(urlToken);
        console.log('Au pair initialized');
        
        // Login au pair directly
        const loginResponse = await invitationAPI.auPairLogin(urlToken);
        console.log('Login response:', loginResponse.data);
        
        if (loginResponse.data.token) {
          localStorage.setItem('token', loginResponse.data.token);
          localStorage.setItem('user', JSON.stringify(loginResponse.data.user));
          setSuccess(true);
        } else {
          setError('Login failed');
        }
      } catch (error) {
        console.error('Error initializing au pair:', error);
        setError('Error: ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    initializeAndLoad();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-gray-600">Loading questionnaire...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error}</div>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (success) {
    return <WorkingQuestionnaire />;
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center">
        <div className="text-gray-600">Unknown state</div>
      </div>
    </div>
  );
};

export default TestQuestionnaire;
