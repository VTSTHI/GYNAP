import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { questionnaireAPI, invitationAPI } from '../services/api';

const SimpleQuestionnaire = () => {
  const { t, i18n } = useTranslation();
  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [responses, setResponses] = useState({});
  const [currentSection, setCurrentSection] = useState(0);
  const [sections, setSections] = useState([]);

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
          
          // Load questions
          const response = await questionnaireAPI.getStructure();
          console.log('Questions loaded:', response.data);
          setQuestions(response.data);
          
          // Convert questions object to sections array
          const sectionsArray = Object.keys(response.data).map(key => ({
            id: key,
            ...response.data[key]
          }));
          setSections(sectionsArray);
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

  const handleSave = async (data) => {
    try {
      console.log('Saving responses:', data);
      const response = await questionnaireAPI.saveResponses(data);
      console.log('Save response:', response.data);
      alert('Responses saved successfully!');
    } catch (error) {
      console.error('Error saving responses:', error);
      alert('Error saving responses: ' + error.message);
    }
  };

  const handleInputChange = (fieldId, value) => {
    setResponses(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleSectionSave = async () => {
    const currentSectionData = sections[currentSection];
    const sectionResponses = {};
    
    currentSectionData.fields.forEach(field => {
      if (responses[field.id] !== undefined) {
        sectionResponses[field.id] = responses[field.id];
      }
    });

    await handleSave(sectionResponses);
  };

  const renderField = (field) => {
    const currentLanguage = i18n.language || 'en';
    const label = field.label[currentLanguage] || field.label.en;
    const value = responses[field.id] || '';

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
        return (
          <input
            type={field.type}
            name={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        );
      
      case 'date':
        return (
          <input
            type="date"
            name={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        );
      
      case 'select':
        return (
          <select
            name={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">{t('common.selectOption')}</option>
            {field.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label[currentLanguage] || option.label.en}
              </option>
            ))}
          </select>
        );
      
      case 'textarea':
        return (
          <textarea
            name={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        );
      
      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options.map(option => (
              <label key={option.value} className="flex items-center">
                <input
                  type="checkbox"
                  value={option.value}
                  checked={Array.isArray(value) ? value.includes(option.value) : false}
                  onChange={(e) => {
                    const currentValues = Array.isArray(value) ? value : [];
                    const newValues = e.target.checked
                      ? [...currentValues, option.value]
                      : currentValues.filter(v => v !== option.value);
                    handleInputChange(field.id, newValues);
                  }}
                  className="mr-2"
                />
                <span>{option.label[currentLanguage] || option.label.en}</span>
              </label>
            ))}
          </div>
        );
      
      default:
        return (
          <input
            type="text"
            name={field.id}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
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
            className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!questions || sections.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-gray-600">No questions available</div>
        </div>
      </div>
    );
  }

  const currentSectionData = sections[currentSection];
  const currentLanguage = i18n.language || 'en';
  const sectionTitle = currentSectionData.title[currentLanguage] || currentSectionData.title.en;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              {t('questionnaire.title')}
            </h1>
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
          <h2 className="text-xl font-semibold mb-6">{sectionTitle}</h2>
          
          <div className="space-y-6">
            {currentSectionData.fields.map(field => {
              const currentLanguage = i18n.language || 'en';
              const label = field.label[currentLanguage] || field.label.en;
              
              return (
                <div key={field.id}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                  {renderField(field)}
                </div>
              );
            })}
          </div>
          
          <div className="flex justify-between items-center mt-8 pt-6 border-t">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentSection === 0}
              className={`px-4 py-2 rounded-md ${
                currentSection === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              {t('common.previous')}
            </button>
            
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={handleSectionSave}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
              >
                {t('common.save')}
              </button>
              
              {currentSection < sections.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700"
                >
                  {t('common.next')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSectionSave}
                  className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
                >
                  {t('common.complete')}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SimpleQuestionnaire;

