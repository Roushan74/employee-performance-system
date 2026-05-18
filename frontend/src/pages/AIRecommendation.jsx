import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import { BrainCircuit, Star, TrendingUp, BookOpen, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const AIRecommendation = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    const idFromUrl = searchParams.get('employeeId');
    if (idFromUrl && employees.length > 0) {
      setSelectedEmployeeId(idFromUrl);
    }
  }, [searchParams, employees]);

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (error) {
      toast.error('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!selectedEmployeeId) return toast.error('Please select an employee');
    
    setAnalyzing(true);
    setRecommendation(null);
    try {
      const res = await api.post('/ai/recommend', { employeeId: selectedEmployeeId });
      setRecommendation(res.data);
      toast.success('AI Analysis Complete');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate AI recommendation');
    } finally {
      setAnalyzing(false);
    }
  };

  const selectedEmployee = employees.find(e => e._id === selectedEmployeeId);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-100 rounded-xl text-purple-600 shadow-sm border border-purple-200">
          <BrainCircuit size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">AI Employee Analysis</h1>
          <p className="text-gray-500 text-sm font-medium">Powered by OpenRouter & GPT-5.2</p>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 mb-8 max-w-3xl transform transition-all hover:shadow-md">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Select Employee to Analyze</label>
        <div className="flex gap-4 flex-col sm:flex-row">
          <select
            className="flex-1 block w-full pl-4 pr-10 py-3 border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-xl appearance-none bg-gray-50 hover:bg-white transition-all cursor-pointer border shadow-sm font-medium text-gray-700"
            value={selectedEmployeeId}
            onChange={(e) => {
              setSelectedEmployeeId(e.target.value);
              setRecommendation(null);
            }}
          >
            <option value="" disabled>Select an employee</option>
            {employees.map(e => (
              <option key={e._id} value={e._id}>{e.name} - {e.department} (Score: {e.performanceScore})</option>
            ))}
          </select>
          <button
            onClick={handleGenerate}
            disabled={!selectedEmployeeId || analyzing}
            className="inline-flex justify-center items-center py-3 px-8 border border-transparent shadow-sm text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 focus:outline-none disabled:opacity-75 transition-all transform hover:-translate-y-0.5"
          >
            {analyzing ? (
              <>
                <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" />
                Analyzing...
              </>
            ) : (
              <>
                <BrainCircuit className="-ml-1 mr-2 h-5 w-5" /> Generate Insights
              </>
            )}
          </button>
        </div>
        
        {selectedEmployee && !analyzing && !recommendation && (
          <div className="mt-6 p-5 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-start gap-4">
             <AlertCircle className="h-6 w-6 text-indigo-400 mt-0.5" />
             <div>
                <p className="font-semibold text-indigo-900">Ready to Analyze {selectedEmployee.name}</p>
                <p className="text-sm text-indigo-700/80 mt-1 leading-relaxed">The AI will review their performance score of {selectedEmployee.performanceScore}, {selectedEmployee.experience} years of experience, and skill set ({selectedEmployee.skills.join(', ')}) to generate actionable HR insights.</p>
             </div>
          </div>
        )}
      </div>

      {recommendation && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
          {/* Promotion Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-5 flex items-center gap-3">
              <TrendingUp className="text-white h-6 w-6" />
              <h3 className="text-lg font-bold text-white">Promotion Analysis</h3>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-gray-700 text-lg leading-relaxed font-medium">{recommendation.promotionRecommendation}</p>
            </div>
          </div>

          {/* Ranking Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-5 flex items-center gap-3">
              <Star className="text-white h-6 w-6" />
              <h3 className="text-lg font-bold text-white">Performance Ranking</h3>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-gray-700 text-lg leading-relaxed font-medium">{recommendation.rankingAnalysis}</p>
            </div>
          </div>

          {/* Feedback Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300 md:col-span-2">
             <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-5 flex items-center gap-3">
              <AlertCircle className="text-white h-6 w-6" />
              <h3 className="text-lg font-bold text-white">Constructive AI Feedback</h3>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-gray-700 text-lg leading-relaxed italic border-l-4 border-indigo-300 pl-5 bg-indigo-50/30 py-3 pr-3 rounded-r-lg">{recommendation.feedback}</p>
            </div>
          </div>

          {/* Training Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg transition-all duration-300 md:col-span-2">
             <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-5 flex items-center gap-3">
              <BookOpen className="text-white h-6 w-6" />
              <h3 className="text-lg font-bold text-white">Recommended Training Programs</h3>
            </div>
            <div className="p-6 md:p-8">
              <ul className="space-y-4">
                {recommendation.trainingSuggestions?.map((suggestion, idx) => (
                  <li key={idx} className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <span className="flex-shrink-0 h-8 w-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-sm font-bold mt-0.5 shadow-sm">{idx + 1}</span>
                    <span className="text-gray-700 text-lg">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRecommendation;
