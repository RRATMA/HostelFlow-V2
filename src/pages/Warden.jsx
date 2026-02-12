/**
 * Warden Dashboard Page
 * 
 * Allows wardens to:
 * - View all pending gate pass requests
 * - Approve or reject requests
 * - Add remarks to requests
 * - View all gate pass history
 */

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { usePasses } from '../hooks/usePasses';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import { getStatusColor, formatDate, formatDateTime, capitalize } from '../utils/formatters';

const Warden = () => {
  const { user, userProfile } = useAuth();
  const { passes, loading, stats, updatePassStatus } = usePasses(user?.id, 'warden');
  const [selectedPass, setSelectedPass] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [processing, setProcessing] = useState(false);
  const [filter, setFilter] = useState('pending'); // pending, all

  const handleApprove = async (passId) => {
    if (!window.confirm('Are you sure you want to approve this gate pass?')) {
      return;
    }

    setProcessing(true);
    const result = await updatePassStatus(passId, 'approved', remarks);
    
    if (result.success) {
      alert('Gate pass approved successfully!');
      setSelectedPass(null);
      setRemarks('');
    } else {
      alert(`Error: ${result.error}`);
    }
    
    setProcessing(false);
  };

  const handleReject = async (passId) => {
    if (!remarks.trim()) {
      alert('Please provide remarks for rejection');
      return;
    }

    if (!window.confirm('Are you sure you want to reject this gate pass?')) {
      return;
    }

    setProcessing(true);
    const result = await updatePassStatus(passId, 'rejected', remarks);
    
    if (result.success) {
      alert('Gate pass rejected!');
      setSelectedPass(null);
      setRemarks('');
    } else {
      alert(`Error: ${result.error}`);
    }
    
    setProcessing(false);
  };

  const filteredPasses = filter === 'pending' 
    ? passes.filter(p => p.status === 'pending')
    : passes;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Warden Dashboard
          </h2>
          <p className="text-gray-600 mt-2">
            Review and manage gate pass requests
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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
          <StatCard
            title="Rejected"
            value={stats.rejected}
            icon="❌"
            color="red"
          />
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setFilter('pending')}
            className={filter === 'pending' ? 'btn-primary' : 'btn-secondary'}
          >
            Pending Requests ({stats.pending})
          </button>
          <button
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'btn-primary' : 'btn-secondary'}
          >
            All Requests ({stats.total})
          </button>
        </div>

        {/* Gate Pass Requests */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            {filter === 'pending' ? 'Pending Requests' : 'All Gate Pass Requests'}
          </h3>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-2">Loading...</p>
            </div>
          ) : filteredPasses.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">
                {filter === 'pending' ? 'No pending requests' : 'No requests found'}
              </p>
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
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Reason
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
                  {filteredPasses.map((pass) => (
                    <tr key={pass.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {pass.gpid}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {pass.users?.name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {pass.reason}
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
                        {pass.status === 'pending' ? (
                          <button
                            onClick={() => setSelectedPass(pass)}
                            className="text-blue-600 hover:text-blue-900 font-medium"
                          >
                            Review →
                          </button>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Review Modal */}
        {selectedPass && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Review Gate Pass Request
              </h3>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">GPID</p>
                    <p className="font-semibold">{selectedPass.gpid}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Student Name</p>
                    <p className="font-semibold">{selectedPass.users?.name}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Reason</p>
                  <p className="font-semibold">{selectedPass.reason}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Destination</p>
                  <p className="font-semibold">{selectedPass.destination}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Out Date & Time</p>
                    <p className="font-semibold">
                      {formatDate(selectedPass.out_date)} at {selectedPass.out_time}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Return Date & Time</p>
                    <p className="font-semibold">
                      {formatDate(selectedPass.return_date)} at {selectedPass.return_time}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Requested On</p>
                  <p className="font-semibold">{formatDateTime(selectedPass.created_at)}</p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remarks (Optional for approval, Required for rejection)
                </label>
                <textarea
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="input-field"
                  rows="3"
                  placeholder="Add remarks..."
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => handleApprove(selectedPass.id)}
                  disabled={processing}
                  className="flex-1 btn-success disabled:opacity-50"
                >
                  ✅ Approve
                </button>
                <button
                  onClick={() => handleReject(selectedPass.id)}
                  disabled={processing}
                  className="flex-1 btn-danger disabled:opacity-50"
                >
                  ❌ Reject
                </button>
                <button
                  onClick={() => {
                    setSelectedPass(null);
                    setRemarks('');
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Warden;