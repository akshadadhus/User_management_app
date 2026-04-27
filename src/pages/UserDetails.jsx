import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUserById } from '../services/api';
import Loader from '../components/Loader';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserDetails();
  }, [id]);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      const userData = await getUserById(id);
      setUser(userData);
    } catch (err) {
      setError('Failed to fetch user details.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">{error}</div>
        <button
          onClick={() => navigate('/users')}
          className="btn btn-primary"
        >
          Back to Users
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4 d-flex justify-content-center">
      <div className="card shadow" style={{ maxWidth: '600px', width: '100%' }}>
        
        {/* Header */}
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">User Details</h4>
        </div>

        {/* Body */}
        <div className="card-body">

          <div className="mb-3">
            <label className="form-label text-muted">Full Name</label>
            <h5>{`${user.firstName} ${user.lastName}`}</h5>
          </div>

          <div className="mb-3">
            <label className="form-label text-muted">Email</label>
            <p>{user.email}</p>
          </div>

          <div className="mb-3">
            <label className="form-label text-muted">Phone</label>
            <p>{user.phone}</p>
          </div>

          <div className="mb-3">
            <label className="form-label text-muted">Role</label>
            <br />
            <span className={`badge ${
              user.role === 'admin' ? 'bg-danger' : 'bg-success'
            }`}>
              {user.role || 'user'}
            </span>
          </div>

          <button
            onClick={() => navigate('/users')}
            className="btn btn-primary mt-3"
          >
            Back to Users
          </button>

        </div>
      </div>
    </div>
  );
};

export default UserDetails;