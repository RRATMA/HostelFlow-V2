/**
 * Guard Verification Page
 * 
 * Allows guards to:
 * - Verify gate passes using GPID
 * - View pass details and student information
 * - Check validity status
 */

import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { usePasses } from '../hooks/usePasses';
import Navbar from '../components/Navbar';
import { formatDate, capitalize } from '../utils/formatters';

const Guard = () => {
  const { user } = useAuth();
  const { verifyPass } = usePasses(user?.id, 'guard');
  const [gpid, setGpid] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    
    if (!gpid.trim()) {
      alert('Please enter a Gate Pass ID');
      return;
    }

    setLoading(true);
    setVerificationResult(null);

    const result = await verifyPass(gpid.trim());
    
    if (result.success) {
      setVerificationResult(result.data);
    } else {
      setVerificationResult({ error: 'Gate Pass not found or invalid' });
    }

    setLoading(false);
  };

  const isPassValid = (pass) => {
    if (!pass || pass.status !== 'approved') return false;
    
    const now = new Date();
    const outDate = new Date(pass.out_date);
    const returnDate = new Date(pass.return_date);
    
    return now >= outDate && now <= returnDate;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Gate Pass Verification
          </h2>
          <p className="text-gray-600 mt-2">
            Enter GPID to verify gate pass validity
          </p>
        </div>

        {/* Verification Form */}
        <div className="card mb-8">
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gate Pass ID (GPID)
              </label>
              <input
                type="text"
                value={gpid}
                onChange={(e) => setGpid(e.target.value)}
                className="input-field"
                placeholder="Enter GPID (e.g., GP-20240115-12345)"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50"
            >
              {loading ? 'Verifying...' : '🔍 Verify Gate Pass'}
            </button>
          </form>
        </div>

        {/* Verification Result */}
        {verificationResult && (
          <div className="card">
            {verificationResult.error ? (
              // Error State
              <div className="text-center py-8">
                <div className="inline-block p-4 bg-red-100 rounded-full mb-4">
                  <span className="text-5xl">❌</span>
                </div>
                <h3 className="text-2xl font-bold text-red-600 mb-2">
                  Invalid Gate Pass
                </h3>
                <p className="text-gray-600">
                  {verificationResult.error}
                </p>
              </div>
            ) : (
              // Success State
              <div>
                {/* Validity Status */}
                <div className="text-center py-6 mb-6 border-b border-gray-200">
                  {isPassValid(verificationResult) ? (
                    <>
                      <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
                        <span className="text-5xl">✅</span>
                      </div>
                      <h3 className="text-2xl font-bold text-green-600 mb-2">
                        Valid Gate Pass
                      </h3>
                      <p className="text-gray-600">
                        Student is authorized to exit
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="inline-block p-4 bg-yellow-100 rounded-full mb-4">
                        <span className="text-5xl">⚠️</span>
                      </div>
                      <h3 className="text-2xl font-bold text-yellow-600 mb-2">
                        {verificationResult.status === 'approved' ? 'Pass Expired/Not Active' : 'Pass Not Approved'}
                      </h3>
                      <p className="text-gray-600">
                        {verificationResult.status === 'pending' 
                          ? 'This pass is still pending approval'
                          : verificationResult.status === 'rejected'
                          ? 'This pass has been rejected'
                          : 'This pass is outside the valid date range'
                        }
                      </p>
                    </>
                  )}
                </div>

                {/* Pass Details */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Pass Details
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600">GPID</p>
                      <p className="font-semibold text-lg">{verificationResult.gpid}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <p className="font-semibold text-lg capitalize">
                        {capitalize(verificationResult.status)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">Student Name</p>
                      <p className="font-semibold">{verificationResult.users?.name || 'N/A'}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold">{verificationResult.users?.email || 'N/A'}</p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600">Reason</p>
                      <p className="font-semibold">{verificationResult.reason}</p>
                    </div>

                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-600">Destination</p>
                      <p className="font-semibold">{verificationResult.destination}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">Out Date & Time</p>
                      <p className="font-semibold">
                        {formatDate(verificationResult.out_date)} at {verificationResult.out_time}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">Return Date & Time</p>
                      <p className="font-semibold">
                        {formatDate(verificationResult.return_date)} at {verificationResult.return_time}
                      </p>
                    </div>

                    {verificationResult.remarks && (
                      <div className="md:col-span-2">
                        <p className="text-sm text-gray-600">Remarks</p>
                        <p className="font-semibold">{verificationResult.remarks}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setVerificationResult(null);
                      setGpid('');
                    }}
                    className="w-full btn-secondary"
                  >
                    Verify Another Pass
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        {!verificationResult && (
          <div className="card bg-blue-50 border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">
              📋 Verification Instructions
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Enter the complete GPID from the student's gate pass</li>
              <li>• Check if the pass is approved and within valid dates</li>
              <li>• Verify student identity before allowing exit</li>
              <li>• Record entry and exit times as per protocol</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Guard;