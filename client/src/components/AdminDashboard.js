import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { adminAPI, invitationAPI } from '../services/api';
import { 
  Users, 
  CheckCircle, 
  Clock, 
  Plus, 
  Copy, 
  Eye, 
  Trash2,
  BarChart3,
  FileText,
  Calendar
} from 'lucide-react';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [auPairs, setAuPairs] = useState([]);
  const [statistics, setStatistics] = useState({});
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAuPair, setSelectedAuPair] = useState(null);
  const [showInvitationModal, setShowInvitationModal] = useState(false);
  const [invitationExpiry, setInvitationExpiry] = useState(30);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [auPairsRes, statsRes, invitationsRes] = await Promise.all([
        adminAPI.getAuPairs(),
        adminAPI.getStatistics(),
        invitationAPI.getAllInvitations()
      ]);
      
      setAuPairs(auPairsRes.data);
      setStatistics(statsRes.data);
      setInvitations(invitationsRes.data.invitations);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateInvitationLink = async () => {
    try {
      const response = await invitationAPI.generateLink(invitationExpiry);
      const { url } = response.data;
      
      // Copy to clipboard
      await navigator.clipboard.writeText(url);
      alert(t('admin.overview.linkCopied'));
      
      // Reload invitations
      const invitationsRes = await invitationAPI.getAllInvitations();
      setInvitations(invitationsRes.data.invitations);
      
      setShowInvitationModal(false);
    } catch (error) {
      console.error('Error generating invitation:', error);
      alert('Error generating invitation link');
    }
  };

  const viewAuPairDetails = async (auPair) => {
    try {
      const response = await adminAPI.getAuPairDetails(auPair.id);
      setSelectedAuPair(response.data);
    } catch (error) {
      console.error('Error loading au pair details:', error);
    }
  };

  const deleteAuPair = async (id) => {
    if (window.confirm('Are you sure you want to delete this Au Pair?')) {
      try {
        await adminAPI.deleteAuPair(id);
        setAuPairs(auPairs.filter(ap => ap.id !== id));
        setSelectedAuPair(null);
      } catch (error) {
        console.error('Error deleting au pair:', error);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusBadge = (isCompleted) => {
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        isCompleted 
          ? 'bg-green-100 text-green-800' 
          : 'bg-yellow-100 text-yellow-800'
      }`}>
        {isCompleted ? t('admin.table.completed') : t('admin.table.incomplete')}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">{t('admin.title')}</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={logout}
                className="text-gray-500 hover:text-gray-700"
              >
                {t('common.logout')}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', label: t('navigation.overview'), icon: Users },
              { id: 'statistics', label: t('navigation.statistics'), icon: BarChart3 },
              { id: 'invitations', label: t('admin.invitations.title'), icon: FileText }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <div className="px-4 py-6 sm:px-0">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Users className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {t('admin.overview.totalAuPairs')}
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {statistics.totalAuPairs || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-green-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {t('admin.overview.completedQuestionnaires')}
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {statistics.completedQuestionnaires || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Clock className="h-6 w-6 text-blue-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {t('admin.overview.recentRegistrations')}
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {statistics.recentRegistrations || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Plus className="h-6 w-6 text-purple-400" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <button
                        onClick={() => setShowInvitationModal(true)}
                        className="text-sm font-medium text-primary-600 hover:text-primary-500"
                      >
                        {t('admin.overview.generateInvitation')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Au Pairs Table */}
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  {t('admin.overview.title')}
                </h3>
              </div>
              <ul className="divide-y divide-gray-200">
                {auPairs.map((auPair) => (
                  <li key={auPair.id}>
                    <div className="px-4 py-4 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-700">
                              {auPair.first_name?.[0]}{auPair.last_name?.[0]}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {auPair.first_name} {auPair.last_name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {auPair.nationality} • {auPair.country_of_residence}
                            {auPair.age && ` • ${auPair.age} years old`}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {getStatusBadge(auPair.is_completed)}
                        <div className="text-sm text-gray-500">
                          {formatDate(auPair.created_at)}
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => viewAuPairDetails(auPair)}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteAuPair(auPair.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'statistics' && (
          <div className="px-4 py-6 sm:px-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* By Nationality */}
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {t('admin.statistics.byNationality')}
                </h3>
                <div className="space-y-2">
                  {statistics.byNationality?.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-sm text-gray-600">{item.nationality}</span>
                      <span className="text-sm font-medium">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* By Country */}
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  {t('admin.statistics.byCountry')}
                </h3>
                <div className="space-y-2">
                  {statistics.byCountryOfResidence?.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-sm text-gray-600">{item.country_of_residence}</span>
                      <span className="text-sm font-medium">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'invitations' && (
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  {t('admin.invitations.title')}
                </h3>
                <button
                  onClick={() => setShowInvitationModal(true)}
                  className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
                >
                  {t('admin.invitations.generateNew')}
                </button>
              </div>
              <ul className="divide-y divide-gray-200">
                {invitations.map((invitation) => (
                  <li key={invitation.id}>
                    <div className="px-4 py-4 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {invitation.first_name} {invitation.last_name || 'Not used'}
                        </div>
                        <div className="text-sm text-gray-500">
                          Created: {formatDate(invitation.created_at)}
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          invitation.is_used 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {invitation.is_used ? t('admin.invitations.used') : t('admin.invitations.unused')}
                        </span>
                        <button
                          onClick={() => navigator.clipboard.writeText(`${window.location.origin}/questionnaire/${invitation.token}`)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Invitation Modal */}
      {showInvitationModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {t('admin.overview.generateInvitation')}
              </h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('admin.invitations.expiresIn')} (days)
                </label>
                <input
                  type="number"
                  value={invitationExpiry}
                  onChange={(e) => setInvitationExpiry(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  min="1"
                  max="365"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowInvitationModal(false)}
                  className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  {t('common.cancel')}
                </button>
                <button
                  onClick={generateInvitationLink}
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {t('admin.overview.generateInvitation')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Au Pair Details Modal */}
      {selectedAuPair && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {t('admin.details.title')}
                </h3>
                <button
                  onClick={() => setSelectedAuPair(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    {t('admin.details.personalInfo')}
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {selectedAuPair.auPair.first_name} {selectedAuPair.auPair.last_name}</div>
                    <div><strong>Email:</strong> {selectedAuPair.auPair.email}</div>
                    <div><strong>Phone:</strong> {selectedAuPair.auPair.phone}</div>
                    <div><strong>Nationality:</strong> {selectedAuPair.auPair.nationality}</div>
                    <div><strong>Country:</strong> {selectedAuPair.auPair.country_of_residence}</div>
                    <div><strong>Created:</strong> {formatDate(selectedAuPair.auPair.created_at)}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    {t('admin.details.questionnaireResponses')}
                  </h4>
                  <div className="text-sm text-gray-600">
                    {Object.keys(selectedAuPair.responses).length} sections completed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

