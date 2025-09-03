import React, { useState, useEffect } from 'react';
import { Mail, Server, Clock, ChevronRight, RefreshCw } from 'lucide-react';
import  useFetchUserEmail  from './hooks/useFetchUserEmail';

function App() {
  const [emailData, setEmailData] = useState(null);
  const [from, setFrom] = useState("");
  const [userEmail, setUserEmail] = useState("test-analysis@yourdomain.com");
  const [loading, setLoading] = useState(false);
  const [emails, setEmails] = useState([]);
  const [subjectFilter, setSubjectFilter] = useState('Test Email Analysis');


  const { data, error, fetchData } = useFetchUserEmail()
  useEffect(()=>{
  setUserEmail(data)
  const fetchEmail = async () => {
      const result = await fetchData("http://localhost:3001/api/create-test-account", { method: "GET" });
      setUserEmail(result); 
    };

    fetchEmail();
},[])
  const fetchEmail = async () => {
    setLoading(true);
    try {
      const result = await fetchData("http://localhost:3001/api/fetch-email", {method: "POST"},{subject:subjectFilter});
        setTimeout(() => {
        const mockResponse = {
          success: true,
          data: {
            subject: result?.data?.subject,
            receivingChain:result?.data?.receivingChain,
            espType: result?.data?.espType,
            createdAt: result?.data?.createdAt
          }
        };
        setFrom(result?.data?.from)
        setEmailData(mockResponse.data);
        setEmails(prev => [mockResponse.data, ...prev.slice(0, 4)]);
        setLoading(false);
      },2000)
    } catch (error) {
      console.error('Error fetching email:', error);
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
            <div className="bg-blue-600 p-2 rounded-lg">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Email Analysis Tool</h1>
              <p className="text-gray-600">Analyze email routing and ESP detection</p>
            </div>
          </div>
        </div>
      </div>  

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Server className="h-5 w-5 mr-2 text-blue-600" />
            Test Configuration
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Test Email Address
              </label>
              <div className="bg-gray-50 p-3 rounded-lg border">
                <code className="text-sm text-blue-600">{userEmail?.user}</code>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Send test emails to this address for analysis
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject Line Filter
              </label>
              <input
                type="text"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="Enter subject line to filter emails"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <button
              onClick={fetchEmail}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-all duration-200 hover:shadow-lg hover:scale-105 disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Analyzing Email...</span>
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  <span>Fetch & Analyze Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Current Analysis Results */}
        {emailData && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8 transform transition-all duration-500 hover:shadow-md">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Latest Analysis Results</h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Email Info */}
              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <div className="bg-gray-50 p-3 rounded-lg border">
                    <p className="text-gray-900 font-medium">{emailData.subject}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">ESP Type</label>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getESPBadgeColor(emailData.espType)}`}>
                    {emailData.espType}
                  </span>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="h-4 w-4 inline mr-1" />
                    Analyzed At
                  </label>
                  <p className="text-sm text-gray-600">
                    {new Date(emailData.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              
              {/* Receiving Chain */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Receiving Chain ({emailData?.receivingChain?.length} hops)
                </label>
                <div className="space-y-2">
                  {emailData && emailData?.receivingChain?.map((hop, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors">
                      <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <code className="text-xs text-gray-700 break-all leading-relaxed">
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

        {emails?.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Analysis History</h2>
            
            <div className="space-y-4">
              {emails && emails?.map((email, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <div className="flex  justify-between items-center ">
                      <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium text-gray-900">{email.subject}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getESPBadgeColor(email?.espType)}`}>
                        {email?.espType}
                      </span>
                      </div>
                      <span className="font-medium text-gray-600" >{from}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 space-x-4">
                      <span className="flex items-center">
                        <Server className="h-4 w-4 mr-1" />
                        {email?.receivingChain?.length} hops
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {new Date(email?.createdAt).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                  {/* <ChevronRight className="h-5 w-5 text-gray-400" /> */}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        {!emailData && (
          <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">How to Use</h3>
            <div className="space-y-2 text-blue-800">
              <p>1. Send an email with the subject line "{subjectFilter}" to {userEmail?.user}</p>
              <p>2. Click "Fetch & Analyze Email" to process the latest email</p>
              <p>3. View the receiving chain and ESP detection results</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;