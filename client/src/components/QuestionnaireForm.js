import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Save, CheckCircle, AlertCircle } from 'lucide-react';
import { questionnaireAPI } from '../services/api';

const QuestionnaireForm = ({ questions, onSave, onComplete }) => {
  const { t } = useTranslation();
  const [currentSection, setCurrentSection] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [responses, setResponses] = useState({});

  const { register, handleSubmit, formState: { errors }, setValue, watch, reset } = useForm();

  const sections = Object.keys(questions);

  useEffect(() => {
    loadResponses();
  }, []);

  const loadResponses = async () => {
    try {
      const response = await questionnaireAPI.getResponses();
      const data = response.data;
      setResponses(data);
      
      // Set form values
      Object.entries(data).forEach(([section, sectionData]) => {
        Object.entries(sectionData).forEach(([fieldId, value]) => {
          setValue(`${section}.${fieldId}`, value);
        });
      });
    } catch (error) {
      console.error('Error loading responses:', error);
    }
  };

  const onSubmit = async (data) => {
    setSaving(true);
    setSaveStatus(null);

    try {
      const response = await questionnaireAPI.saveResponses(data);
      setResponses(data);
      setSaveStatus('success');
      
      if (response.data.isCompleted) {
        onComplete && onComplete();
      }
      
      onSave && onSave(data);
    } catch (error) {
      console.error('Error saving responses:', error);
      setSaveStatus('error');
    } finally {
      setSaving(false);
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const renderField = (field, sectionKey) => {
    const fieldName = `${sectionKey}.${field.id}`;
    const isRequired = field.required;
    const hasError = errors[sectionKey]?.[field.id];

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
        return (
          <div key={field.id} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t(`questionnaire.fields.${field.id}`)}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type={field.type}
              {...register(fieldName, { 
                required: isRequired && t('errors.requiredField'),
                pattern: field.type === 'email' ? {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: t('errors.invalidEmail')
                } : undefined
              })}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                hasError ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {hasError && (
              <p className="text-red-500 text-sm mt-1">{hasError.message}</p>
            )}
          </div>
        );

      case 'date':
        return (
          <div key={field.id} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t(`questionnaire.fields.${field.id}`)}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type="date"
              {...register(fieldName, { 
                required: isRequired && t('errors.requiredField')
              })}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                hasError ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {hasError && (
              <p className="text-red-500 text-sm mt-1">{hasError.message}</p>
            )}
          </div>
        );

      case 'select':
        return (
          <div key={field.id} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t(`questionnaire.fields.${field.id}`)}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <select
              {...register(fieldName, { 
                required: isRequired && t('errors.requiredField')
              })}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                hasError ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">{t('common.select')}</option>
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(`questionnaire.options.${getOptionKey(field.id)}.${option.value}`)}
                </option>
              ))}
            </select>
            {hasError && (
              <p className="text-red-500 text-sm mt-1">{hasError.message}</p>
            )}
          </div>
        );

      case 'checkbox':
        return (
          <div key={field.id} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t(`questionnaire.fields.${field.id}`)}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="space-y-2">
              {field.options?.map((option) => (
                <label key={option.value} className="flex items-center">
                  <input
                    type="checkbox"
                    value={option.value}
                    {...register(fieldName, { 
                      required: isRequired && t('errors.requiredField')
                    })}
                    className="mr-2 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    {t(`questionnaire.options.${getOptionKey(field.id)}.${option.value}`)}
                  </span>
                </label>
              ))}
            </div>
            {hasError && (
              <p className="text-red-500 text-sm mt-1">{hasError.message}</p>
            )}
          </div>
        );

      case 'textarea':
        return (
          <div key={field.id} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t(`questionnaire.fields.${field.id}`)}
              {isRequired && <span className="text-red-500 ml-1">*</span>}
            </label>
            <textarea
              rows={4}
              {...register(fieldName, { 
                required: isRequired && t('errors.requiredField')
              })}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                hasError ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {hasError && (
              <p className="text-red-500 text-sm mt-1">{hasError.message}</p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  const getOptionKey = (fieldId) => {
    const optionMap = {
      gender: 'gender',
      germanLevel: 'languageLevel',
      englishLevel: 'languageLevel',
      childcareExperience: 'experience',
      ageGroups: 'ageGroups',
      duration: 'duration',
      workingHours: 'workingHours',
      specialNeeds: 'specialNeeds',
      drivingLicense: 'yesNo',
      swimming: 'yesNo'
    };
    return optionMap[fieldId] || fieldId;
  };

  const nextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const currentSectionKey = sections[currentSection];
  const currentSectionData = questions[currentSectionKey];

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{t('questionnaire.sections.' + currentSectionKey)}</span>
          <span>{currentSection + 1} / {sections.length}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentSection + 1) / sections.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Section Title */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {t(`questionnaire.sections.${currentSectionKey}`)}
      </h2>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentSectionData.fields.map((field) => renderField(field, currentSectionKey))}
        </div>

        {/* Save Status */}
        {saveStatus && (
          <div className={`flex items-center p-3 rounded-md ${
            saveStatus === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
          }`}>
            {saveStatus === 'success' ? (
              <CheckCircle className="h-5 w-5 mr-2" />
            ) : (
              <AlertCircle className="h-5 w-5 mr-2" />
            )}
            <span className="text-sm">
              {saveStatus === 'success' 
                ? t('questionnaire.messages.saveSuccess')
                : t('questionnaire.messages.saveError')
              }
            </span>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6 border-t">
          <button
            type="button"
            onClick={prevSection}
            disabled={currentSection === 0}
            className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('common.previous')}
          </button>

          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  {t('common.loading')}
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  {t('common.save')}
                </>
              )}
            </button>

            {currentSection < sections.length - 1 && (
              <button
                type="button"
                onClick={nextSection}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
              >
                {t('common.next')}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default QuestionnaireForm;

