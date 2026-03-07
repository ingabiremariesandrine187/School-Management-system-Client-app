import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { feeAPI, academicAPI } from '../services/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [grades, setGrades] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      const [balanceRes, transactionsRes, gradesRes, attendanceRes, timetableRes] = await Promise.all([
        feeAPI.getBalance(),
        feeAPI.getTransactions(),
        academicAPI.getGrades(),
        academicAPI.getAttendance(),
        academicAPI.getTimetable()
      ]);

      setBalance(balanceRes.data.balance);
      setTransactions(transactionsRes.data.transactions);
      setGrades(gradesRes.data.grades);
      setAttendance(attendanceRes.data.attendance);
      setTimetable(timetableRes.data.timetable);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = async (e) => {
    e.preventDefault();
    try {
      await feeAPI.deposit({ amount: Number(depositAmount), description: 'Fee payment' });
      setMessage('Deposit successful!');
      setDepositAmount('');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Deposit failed');
    }
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    try {
      await feeAPI.withdraw({ amount: Number(withdrawAmount), description: 'Refund request' });
      setMessage('Withdrawal request submitted!');
      setWithdrawAmount('');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Withdrawal failed');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">School Portal</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {message && (
          <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-lg">
            {message}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-gray-500 text-sm font-medium">Fee Balance</h3>
            <p className="text-3xl font-bold text-yellow-600 mt-2">RWF {balance.toLocaleString()}</p>
            {balance < 5000 && (
              <p className="text-red-500 text-sm mt-2">⚠️ Low balance</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-gray-500 text-sm font-medium">Total Grades</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{grades.length}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-gray-500 text-sm font-medium">Attendance Rate</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {attendance.length > 0
                ? Math.round((attendance.filter(a => a.status === 'present').length / attendance.length) * 100)
                : 0}%
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {['overview', 'fees', 'grades', 'attendance', 'timetable'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-yellow-500 text-yellow-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold">Recent Transactions</h2>
                {transactions.length === 0 ? (
                  <p className="text-gray-500">No transactions yet</p>
                ) : (
                  <div className="space-y-3">
                    {transactions.slice(0, 5).map((t) => (
                      <div key={t._id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium capitalize">{t.type}</p>
                          <p className="text-sm text-gray-500">{new Date(t.createdAt).toLocaleDateString()}</p>
                        </div>
                        <p className={`font-bold ${t.type === 'deposit' ? 'text-green-600' : 'text-red-600'}`}>
                          {t.type === 'deposit' ? '+' : '-'}RWF {t.amount.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Fees Tab */}
            {activeTab === 'fees' && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-bold mb-4">Deposit Fees</h2>
                  <form onSubmit={handleDeposit} className="space-y-4">
                    <input
                      type="number"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="Amount"
                      required
                      className="w-full px-4 py-3 border rounded-lg"
                    />
                    <button
                      type="submit"
                      className="w-full bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600"
                    >
                      Deposit
                    </button>
                  </form>
                </div>

                <div>
                  <h2 className="text-xl font-bold mb-4">Request Refund</h2>
                  <form onSubmit={handleWithdraw} className="space-y-4">
                    <input
                      type="number"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="Amount"
                      required
                      className="w-full px-4 py-3 border rounded-lg"
                    />
                    <button
                      type="submit"
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700"
                    >
                      Request Refund
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Grades Tab */}
            {activeTab === 'grades' && (
              <div>
                <h2 className="text-xl font-bold mb-4">My Grades</h2>
                {grades.length === 0 ? (
                  <p className="text-gray-500">No grades available</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left">Subject</th>
                          <th className="px-4 py-3 text-left">Score</th>
                          <th className="px-4 py-3 text-left">Term</th>
                          <th className="px-4 py-3 text-left">Year</th>
                        </tr>
                      </thead>
                      <tbody>
                        {grades.map((grade) => (
                          <tr key={grade._id} className="border-b">
                            <td className="px-4 py-3">{grade.subject}</td>
                            <td className="px-4 py-3 font-bold">{grade.score}%</td>
                            <td className="px-4 py-3">{grade.term}</td>
                            <td className="px-4 py-3">{grade.academicYear}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Attendance Tab */}
            {activeTab === 'attendance' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Attendance Record</h2>
                {attendance.length === 0 ? (
                  <p className="text-gray-500">No attendance records</p>
                ) : (
                  <div className="space-y-2">
                    {attendance.map((record) => (
                      <div key={record._id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span>{new Date(record.date).toLocaleDateString()}</span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          record.status === 'present' ? 'bg-green-100 text-green-800' :
                          record.status === 'absent' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {record.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Timetable Tab */}
            {activeTab === 'timetable' && (
              <div>
                <h2 className="text-xl font-bold mb-4">Class Timetable</h2>
                {timetable.length === 0 ? (
                  <p className="text-gray-500">No timetable available</p>
                ) : (
                  <div className="space-y-4">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => {
                      const daySchedule = timetable.filter(t => t.dayOfWeek === day);
                      return daySchedule.length > 0 && (
                        <div key={day}>
                          <h3 className="font-bold text-lg mb-2">{day}</h3>
                          <div className="space-y-2">
                            {daySchedule.map((item) => (
                              <div key={item._id} className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                                <div>
                                  <p className="font-medium">{item.subject}</p>
                                  <p className="text-sm text-gray-600">{item.teacher || 'TBA'}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-medium">{item.startTime} - {item.endTime}</p>
                                  <p className="text-sm text-gray-600">{item.room}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
