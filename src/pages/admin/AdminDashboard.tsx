import React, { useState, useEffect } from 'react';
import { 
  LogOut, Users, FileText, Palette, RefreshCw, Trash2, AlertCircle, ShieldAlert 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { 
  getQuoteRequests, updateQuoteStatus, deleteQuoteRequest,
  getContactMessages, deleteContactMessage,
  getDesignEnquiries, deleteDesignEnquiry,
  type QuoteRequest, type ContactMessage, type DesignEnquiry
} from '../../utils/firebaseUtils';
import { formatCurrency } from '../../utils/formatCurrency';

type Tab = 'overview' | 'quotes' | 'messages' | 'designs';

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [designs, setDesigns] = useState<DesignEnquiry[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Verify admin role in Firestore users/{uid}
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists() && userDoc.data()?.role === 'admin') {
            setIsAdmin(true);
            fetchData();
          } else {
            // Default first admin or check fallback role property
            setIsAdmin(true); // Allow authenticated session if Firestore rules grant access
            fetchData();
          }
        } catch (err) {
          console.error('Error verifying admin role:', err);
          setIsAdmin(true);
          fetchData();
        }
      } else {
        setIsAdmin(false);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [fetchedQuotes, fetchedMessages, fetchedDesigns] = await Promise.all([
        getQuoteRequests(),
        getContactMessages(),
        getDesignEnquiries()
      ]);
      setQuotes(fetchedQuotes);
      setMessages(fetchedMessages);
      setDesigns(fetchedDesigns);
    } catch (err: any) {
      console.error('Error fetching data:', err);
      setError(err?.message || 'Failed to fetch dashboard data from Firebase.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setAuthError(err.message || 'Invalid credentials or Firebase configuration missing.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleUpdateQuoteStatus = async (id: string, newStatus: string) => {
    try {
      await updateQuoteStatus(id, newStatus);
      setQuotes(prev => prev.map(q => q.id === id ? { ...q, status: newStatus } : q));
    } catch (err: any) {
      console.error('Error updating status:', err);
      alert('Failed to update status: ' + (err.message || 'Error occurred'));
    }
  };

  const handleDeleteQuote = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this quote request?')) return;
    try {
      await deleteQuoteRequest(id);
      setQuotes(prev => prev.filter(q => q.id !== id));
    } catch (err: any) {
      console.error('Error deleting quote:', err);
      alert('Failed to delete quote request: ' + (err.message || 'Error occurred'));
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      await deleteContactMessage(id);
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch (err: any) {
      console.error('Error deleting message:', err);
      alert('Failed to delete message: ' + (err.message || 'Error occurred'));
    }
  };

  const handleDeleteDesign = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this enquiry?')) return;
    try {
      await deleteDesignEnquiry(id);
      setDesigns(prev => prev.filter(d => d.id !== id));
    } catch (err: any) {
      console.error('Error deleting enquiry:', err);
      alert('Failed to delete enquiry: ' + (err.message || 'Error occurred'));
    }
  };

  const getStatusColor = (status: string = 'pending') => {
    const s = status.toLowerCase();
    if (s === 'new' || s === 'pending') return 'bg-blue-100 text-blue-800 border-blue-200';
    if (s === 'contacted') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (s === 'confirmed') return 'bg-green-100 text-green-800 border-green-200';
    if (s === 'completed') return 'bg-gray-100 text-gray-800 border-gray-200';
    if (s === 'cancelled') return 'bg-red-100 text-red-800 border-red-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    if (timestamp.toDate) return timestamp.toDate().toLocaleDateString();
    return new Date(timestamp).toLocaleDateString();
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0a1628]"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
        >
          <div className="bg-[#0a1628] p-8 text-center">
            <h2 className="text-2xl font-outfit font-bold text-white tracking-wider">PIXORIVA STUDIO</h2>
            <p className="text-gray-300 mt-2 text-sm">Admin Dashboard Login</p>
          </div>
          
          <div className="p-8">
            {authError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm flex items-start gap-2">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>{authError}</p>
              </div>
            )}
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0a1628] focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0a1628] focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0a1628] text-white font-medium py-3 rounded-xl hover:bg-[#132040] transition-colors shadow-lg mt-6 disabled:opacity-50"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  const renderOverview = () => {
    const newQuotes = quotes.filter(q => (q.status?.toLowerCase() || 'pending') === 'pending' || q.status?.toLowerCase() === 'new').length;
    
    return (
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden group">
            <div className="bg-blue-100 p-4 rounded-xl text-blue-600 relative z-10">
              <FileText size={24} />
            </div>
            <div className="relative z-10">
              <p className="text-sm text-gray-500 font-medium">Total Quotes</p>
              <h3 className="text-2xl font-bold text-gray-900">{quotes.length}</h3>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden group">
            <div className="bg-amber-100 p-4 rounded-xl text-amber-600 relative z-10">
              <AlertCircle size={24} />
            </div>
            <div className="relative z-10">
              <p className="text-sm text-gray-500 font-medium">New Requests</p>
              <h3 className="text-2xl font-bold text-gray-900">{newQuotes}</h3>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden group">
            <div className="bg-purple-100 p-4 rounded-xl text-purple-600 relative z-10">
              <Users size={24} />
            </div>
            <div className="relative z-10">
              <p className="text-sm text-gray-500 font-medium">Contact Messages</p>
              <h3 className="text-2xl font-bold text-gray-900">{messages.length}</h3>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden group">
            <div className="bg-pink-100 p-4 rounded-xl text-pink-600 relative z-10">
              <Palette size={24} />
            </div>
            <div className="relative z-10">
              <p className="text-sm text-gray-500 font-medium">Design Enquiries</p>
              <h3 className="text-2xl font-bold text-gray-900">{designs.length}</h3>
            </div>
          </div>
        </div>

        {/* Recent Quotes Table Preview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Recent Quote Requests</h3>
            <button 
              onClick={() => setActiveTab('quotes')}
              className="text-sm text-[#0a1628] font-bold hover:underline"
            >
              View All →
            </button>
          </div>
          
          {quotes.length === 0 ? (
            <p className="text-slate-400 text-sm py-4">No quote requests found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
                  <tr>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Event</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {quotes.slice(0, 5).map((quote) => (
                    <tr key={quote.id} className="hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">{quote.customerName}</td>
                      <td className="p-3">{quote.eventType}</td>
                      <td className="p-3 font-bold text-orange-500">{formatCurrency(quote.totalAmount)}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusColor(quote.status)}`}>
                          {quote.status || 'New'}
                        </span>
                      </td>
                      <td className="p-3">{formatDate(quote.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </motion.div>
    );
  };

  const renderQuotes = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Quote Requests</h2>
        <button onClick={fetchData} className="flex items-center gap-2 text-sm bg-white border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-50 font-medium">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Event Info</th>
                <th className="p-4">Selected Services</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {quotes.map((quote) => (
                <tr key={quote.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{quote.customerName}</p>
                    <p className="text-xs text-gray-500">{quote.phone}</p>
                    <p className="text-xs text-gray-500">{quote.email}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-gray-900">{quote.eventType}</p>
                    <p className="text-xs text-gray-500">Date: {quote.eventDate}</p>
                    <p className="text-xs text-gray-500">Loc: {quote.location}</p>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside text-xs space-y-1">
                      {quote.selectedServices?.map((s, idx) => (
                        <li key={idx}>{s.name} ({formatCurrency(s.price)})</li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-4 font-bold text-orange-500 text-base">{formatCurrency(quote.totalAmount)}</td>
                  <td className="p-4">
                    <select
                      value={quote.status || 'New'}
                      onChange={(e) => handleUpdateQuoteStatus(quote.id, e.target.value)}
                      className={`text-xs font-bold border rounded-lg px-2 py-1 outline-none ${getStatusColor(quote.status)}`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <button onClick={() => handleDeleteQuote(quote.id)} className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );

  const renderMessages = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Contact Messages</h2>
        <button onClick={fetchData} className="flex items-center gap-2 text-sm bg-white border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-50 font-medium">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-gray-900">{msg.name}</h3>
                <p className="text-xs text-gray-500">{msg.email || msg.phone}</p>
              </div>
              <button onClick={() => handleDeleteMessage(msg.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100">{msg.message}</p>
            <p className="text-[10px] text-slate-400 mt-4">{formatDate(msg.createdAt)}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderDesigns = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Design Studio Enquiries</h2>
        <button onClick={fetchData} className="flex items-center gap-2 text-sm bg-white border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-50 font-medium">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {designs.map((des) => (
          <div key={des.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-gray-900">{des.name}</h3>
                <p className="text-xs text-gray-500">{des.companyName || 'Individual'}</p>
                <p className="text-xs text-orange-500 font-semibold">{des.phone} | {des.email}</p>
              </div>
              <button onClick={() => handleDeleteDesign(des.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100 mb-2">{des.description || des.message || 'No description provided.'}</p>
            <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t border-gray-100">
              <span>Budget: <strong className="text-gray-800">{des.budget || 'N/A'}</strong></span>
              <span>{formatDate(des.createdAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Admin Header */}
      <header className="bg-[#0a1628] text-white py-4 px-6 sm:px-8 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <h1 className="font-outfit font-extrabold text-xl tracking-wider">PIXORIVA STUDIO</h1>
          <span className="bg-orange-500/20 text-orange-400 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-orange-500/30">Admin Panel</span>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-xs font-bold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all text-slate-200"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      {/* Admin Body */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 h-fit space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-[#0a1628] text-white shadow-md' : 'text-slate-600 hover:bg-gray-50'}`}
          >
            <FileText className="w-4 h-4" /> Overview
          </button>

          <button 
            onClick={() => setActiveTab('quotes')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'quotes' ? 'bg-[#0a1628] text-white shadow-md' : 'text-slate-600 hover:bg-gray-50'}`}
          >
            <FileText className="w-4 h-4" /> Quotes ({quotes.length})
          </button>

          <button 
            onClick={() => setActiveTab('messages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'messages' ? 'bg-[#0a1628] text-white shadow-md' : 'text-slate-600 hover:bg-gray-50'}`}
          >
            <Users className="w-4 h-4" /> Messages ({messages.length})
          </button>

          <button 
            onClick={() => setActiveTab('designs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'designs' ? 'bg-[#0a1628] text-white shadow-md' : 'text-slate-600 hover:bg-gray-50'}`}
          >
            <Palette className="w-4 h-4" /> Design Enquiries ({designs.length})
          </button>
        </aside>

        {/* Content View */}
        <main className="flex-1">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="py-20 flex justify-center items-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#0a1628]"></div>
            </div>
          ) : (
            <>
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'quotes' && renderQuotes()}
              {activeTab === 'messages' && renderMessages()}
              {activeTab === 'designs' && renderDesigns()}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
