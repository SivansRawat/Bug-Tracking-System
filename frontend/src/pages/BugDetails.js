import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { bugAPI } from '../services/api';
import { toast } from 'react-toastify';

const BugDetails = () => {
  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBug();
  }, [id]);

  const fetchBug = async () => {
    try {
      const response = await bugAPI.getBug(id);
      setBug(response.data);
    } catch (error) {
      toast.error('Failed to fetch bug details');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true);
    try {
      const response = await bugAPI.updateBug(id, { status: newStatus });
      setBug(response.data.bug);
      toast.success('Bug status updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update bug status');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this bug?')) {
      try {
        await bugAPI.deleteBug(id);
        toast.success('Bug deleted successfully!');
        navigate('/dashboard');
      } catch (error) {
        toast.error('Failed to delete bug');
      }
    }
  };

  const getSeverityBadge = (severity) => {
    const colors = {
      Low: 'bg-green-100 text-green-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      High: 'bg-red-100 text-red-800'
    };
    return colors[severity] || 'bg-gray-100 text-gray-800';
  };

  const getStatusBadge = (status) => {
    const colors = {
      Open: 'bg-blue-100 text-blue-800',
      'In Progress': 'bg-orange-100 text-orange-800',
      Closed: 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const canEdit = user?.role === 'admin' || bug?.reporter?._id === user?._id;
  const canDelete = user?.role === 'admin';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!bug) {
    return (
      <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Bug not found</h2>
          <Link to="/dashboard" className="mt-4 text-blue-600 hover:text-blue-500">Return to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link to="/dashboard" className="text-blue-600 hover:text-blue-500 text-sm font-medium">← Back to Dashboard</Link>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{bug.title}</h1>
              <div className="flex items-center space-x-4">
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusBadge(bug.status)}`}>
                  {bug.status}
                </span>
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getSeverityBadge(bug.severity)}`}>
                  {bug.severity} Priority
                </span>
              </div>
            </div>

            {(canEdit || canDelete) && (
              <div className="flex space-x-2">
                {canEdit && (
                  <Link to={`/bugs/${id}/edit`} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">Edit</Link>
                )}
                {canDelete && (
                  <button onClick={handleDelete} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium">Delete</button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Reporter</h3>
              <p className="text-sm text-gray-900">{bug.reporter?.username} ({bug.reporter?.email})</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Created Date</h3>
              <p className="text-sm text-gray-900">{new Date(bug.createdAt).toLocaleString()}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Last Updated</h3>
              <p className="text-sm text-gray-900">{new Date(bug.updatedAt).toLocaleString()}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-2">Bug ID</h3>
              <p className="text-sm text-gray-900 font-mono">{bug._id}</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Description</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 whitespace-pre-wrap">{bug.description}</p>
            </div>
          </div>

          {canEdit && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Update Status</h3>
              <div className="flex space-x-3">
                {['Open', 'In Progress', 'Closed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusUpdate(status)}
                    disabled={updating || bug.status === status}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      bug.status === status
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {updating ? 'Updating...' : `Mark as ${status}`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BugDetails;