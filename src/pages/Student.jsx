/**
 * Student Dashboard Page
 * 
 * Allows students to:
 * - Request new gate passes
 * - View their pass history
 * - Check status of requests
 * - Download approved passes as PDF
 */

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { usePasses } from '../hooks/usePasses';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import RequestForm from '../components/RequestForm';
import DownloadButton from '../components/DownloadButton';
import { getStatusColor, formatDate, capitalize } from '../utils/formatters';

const Student = () => {
  const { user, userProfile } = useAuth();
  const { passes, loading, stats, createPass } = usePasses(user?.id, 'student');
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitRequest = async (formData) => {
    setSubmitting(true);
    const result = await createPass(formData);
    
    if (result.success) {
      alert('Gate pass request submitted successfully!');
      setShowRequestForm(false);
    } else {
      alert(`Error: ${result.error}`);
    }
    
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome, {userProfile?.name}!
          </h2>
          <p className="text-gray-600 mt-2">
            Manage your gate pass requests and view your history
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Total Requests"
            value={stats.total}
            icon="📋"
            color="blue"
          />
          <StatCard
            title="Pending"
            value={stats.pending}
            icon="⏳"
            color="yellow"
          />
          <StatCard
            title="Approved"
            value={stats.approved}
            icon="✅"
            color="green"
          />
        </div>

        {/* New Request Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowRequestForm(!showRequestForm)}
            className="btn-primary"
          >
            {showRequestForm ? '❌ Cancel' : '➕ New Gate Pass Request'}
          </button>
        </div>

        {/* Request Form */}
        {showRequestForm && (
          <div className="card mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Request New Gate Pass
            </h3>
            <RequestForm onSubmit={handleSubmitRequest} loading={submitting} />
          </div>
        )}

        {/* Pass History */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Your Gate Pass History
          </h3>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-2">Loading...</p>
            </div>
          ) : passes.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No gate pass requests yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      GPID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Reason
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Destination
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Out Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {passes.map((pass) => (
                    <tr key={pass.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {pass.gpid}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {pass.reason}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {pass.destination}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(pass.out_date)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getStatusColor(pass.status)}`}>
                          {capitalize(pass.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <DownloadButton pass={pass} studentName={userProfile?.name} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Student;