import React, { useState, useEffect } from 'react';
import { Mail, Server, Clock, ChevronRight, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';

function App() {
  const [emailData, setEmailData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [emails, setEmails] = useState([]);
  const [subjectFilter, setSubjectFilter] = useState('Test Email Analysis');
  const [error, setError] = useState(null);

  const testEmailAddress = 'test-analysis@yourdomain.com';

  // Simulate API call with realistic email analysis
  const fetchEmail = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockResponse = {
        success: true,
        data: {
          subject: subjectFilter,
          receivingChain: [
            'from mail-sor-f41.google.com (mail-sor-f41.google.com [209.85.220.41]) by mx.google.com with SMTPS id d9443c01a7336-1f9e5b4e6d9sor123456789pfa.123.2024.01.15.12.34.56',
            'from sender-server.example.com ([192.168.1.100]) by mail-sor-f41.google.com with ESMTPS id abc123def456',
            'from localhost ([127.0.0.1]) by sender-server.example.com with ESMTP id xyz789uvw012'
          ],
          espType: Math.random() > 0.5 ? 'Gmail' : ['Outlook', 'Amazon SES', 'SendGrid', 'Zoho'][Math.floor(Math.random() * 4)],
          createdAt: new Date().toISOString()
        }
      };
      
      setEmailData(mockResponse.data);
      setEmails(prev => [mockResponse.data, ...prev.slice(0, 4)]);
    } catch (err) {
      setError('Failed to fetch email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getESPBadgeColor = (espType) => {
    switch (espType) {
      case 'Gmail':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Outlook':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Zoho':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Amazon SES':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'SendGrid':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Mailgun':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-3 rounded-xl shadow-lg">
              <Mail className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Email Analysis Tool</h1>
              <p className="text-gray-600 text-lg">Analyze email routing and ESP detection</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Test Configuration */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-8 hover:shadow-xl transition-shadow duration-300">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Server className="h-6 w-6 mr-3 text-blue-600" />
            Test Configuration
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Test Email Address
              </label>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                <code className="text-lg text-blue-700 font-mono">{testEmailAddress}</code>
              </div>
              <p className="text-sm text-gray-500 mt-2 flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                Send test emails to this address for analysis
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Subject Line Filter
              </label>
              <input
                type="text"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-lg"
                placeholder="Enter subject line to filter emails"
              />
            </div>
          </div>
          
          <div className="mt-8">
            <button
              onClick={fetchEmail}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-blue-400 disabled:to-indigo-400 text-white px-8 py-4 rounded-lg font-semibold flex items-center space-x-3 transition-all duration-200 hover:shadow-lg hover:scale-105 disabled:hover:scale-100 text-lg"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  <span>Analyzing Email...</span>
                </>
              ) : (
                <>
                  <Mail className="h-5 w-5" />
                  <span>Fetch & Analyze Email</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <span className="text-red-700">{error}</span>
            </div>
          )}
        </div>

        {/* Current Analysis Results */}
        {emailData && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-8 transform transition-all duration-500 hover:shadow-xl">
            <div className="flex items-center space-x-3 mb-6">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Latest Analysis Results</h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Email Info */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Subject</label>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-gray-900 font-semibold text-lg">{emailData.subject}</p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">ESP Type</label>
                  <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border-2 ${getESPBadgeColor(emailData.espType)}`}>
                    {emailData.espType}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    <Clock className="h-4 w-4 inline mr-2" />
                    Analyzed At
                  </label>
                  <p className="text-gray-600 font-mono">
                    {new Date(emailData.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              
              {/* Receiving Chain */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  <Server className="h-4 w-4 inline mr-2" />
                  Receiving Chain ({emailData.receivingChain.length} hops)
                </label>
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {emailData.receivingChain.map((hop, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200 hover:from-gray-100 hover:to-blue-100 transition-all duration-200">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1 shadow-md">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <code className="text-sm text-gray-700 break-all leading-relaxed block bg-white p-2 rounded border">
                          {hop}
                        </code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analysis History */}
        {emails.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Clock className="h-6 w-6 mr-3 text-gray-600" />
              Analysis History
            </h2>
            
            <div className="space-y-4">
              {emails.map((email, index) => (
                <div key={index} className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-gray-200 hover:from-gray-100 hover:to-slate-100 transition-all duration-200 hover:shadow-md">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <h3 className="font-semibold text-gray-900 text-lg">{email.subject}</h3>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getESPBadgeColor(email.espType)}`}>
                        {email.espType}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 space-x-6">
                      <span className="flex items-center">
                        <Server className="h-4 w-4 mr-2" />
                        {email.receivingChain.length} hops
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        {new Date(email.createdAt).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-6 w-6 text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        {!emailData && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200 p-8">
            <h3 className="text-xl font-semibold text-blue-900 mb-4 flex items-center">
              <AlertCircle className="h-6 w-6 mr-3" />
              How to Use This Tool
            </h3>
            <div className="space-y-3 text-blue-800">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">1</div>
                <p>Send an email with the subject line "<strong>{subjectFilter}</strong>" to <code className="bg-blue-100 px-2 py-1 rounded">{testEmailAddress}</code></p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">2</div>
                <p>Click "<strong>Fetch & Analyze Email</strong>" to process the latest email</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">3</div>
                <p>View the receiving chain analysis and ESP detection results</p>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-100 rounded-lg border border-blue-300">
              <p className="text-blue-800 text-sm">
                <strong>Demo Mode:</strong> This tool currently uses simulated data. In production, it connects to real IMAP servers and MongoDB for full email analysis.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;