import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Package, Heart, LogOut, Shield, CheckCircle2, User as UserIcon } from 'lucide-react';
import './Profile.css';

const STORAGE_PROFILE_KEY = 'nextgen-profile';
const AUTH_KEY = 'nextgen-auth';

function safeJsonParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

const Profile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('settings');
  const [savedToast, setSavedToast] = useState(false);

  // Default empty fields
  const [profile, setProfile] = useState(() => {
    const existing = safeJsonParse(localStorage.getItem(STORAGE_PROFILE_KEY), null);
    return (
      existing || {
        name: '',
        email: '',
        phone: '',
      }
    );
  });

  const orders = safeJsonParse(localStorage.getItem('nextgen-orders'), []);

  // Redirect if not authenticated
  useEffect(() => {
    if (!localStorage.getItem(AUTH_KEY)) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    if (!savedToast) return;
    const t = window.setTimeout(() => setSavedToast(false), 2000);
    return () => window.clearTimeout(t);
  }, [savedToast]);

  const handleSave = () => {
    setSavedToast(true);
  };

  const handleSignOut = () => {
    localStorage.removeItem(AUTH_KEY);
    // Don't remove profile data so they don't lose it if they log back in, 
    // unless desired, but usually auth and user data are separate.
    navigate('/login');
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* Abstract Glow Behind Card */}
        <div className="profile-glow" />

        <div className="profile-sidebar">
          <div className="profile-sidebar-header">
            <div className="profile-avatar-placeholder">
              <UserIcon size={48} className="avatar-icon" />
            </div>
            <div className="profile-badges">
              <span className="badge pro-badge"><Shield size={14} /> PRO</span>
            </div>
          </div>

          <nav className="profile-nav">
            <button
              className={activeTab === 'settings' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActiveTab('settings')}
            >
              <Settings size={20} /> Personal Info
            </button>
            <button
              className={activeTab === 'orders' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActiveTab('orders')}
            >
              <Package size={20} /> Orders
            </button>
            <button
              className={activeTab === 'wishlist' ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActiveTab('wishlist')}
            >
              <Heart size={20} /> Wishlist
            </button>

            <div className="nav-divider"></div>

            <button className="nav-btn logout-btn" onClick={handleSignOut}>
              <LogOut size={20} /> Sign Out
            </button>
          </nav>
        </div>

        <div className="profile-main-area">
          {savedToast && (
            <div className="profile-toast">
              <CheckCircle2 size={18} /> Settings Saved
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="profile-section fade-in">
              <div className="section-header">
                <h3>Personal Information</h3>
                <p>Update your credentials and details here.</p>
              </div>

              <div className="settings-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    value={profile.phone}
                    onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div className="form-actions">
                  <button className="btn-save" onClick={handleSave}>
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="profile-section fade-in">
              <div className="section-header">
                <h3>Order History</h3>
                <p>Review your past purchases.</p>
              </div>

              {orders.length === 0 ? (
                <div className="profile-empty-state">
                  <Package size={32} />
                  <p>No orders yet. Complete checkout to see your history here.</p>
                </div>
              ) : (
                <div className="profile-orders">
                  {orders.slice(0, 10).map((o) => (
                    <div key={o.id} className="profile-order-card">
                      <div>
                        <div className="profile-order-title">
                          Order <span className="highlight">{o.id}</span>
                        </div>
                        <div className="profile-order-meta">
                          {new Date(o.createdAt).toLocaleString()} • {o.items.length} items
                        </div>
                      </div>
                      <div className="profile-order-total highlight">${Number(o.total).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="profile-section fade-in">
              <div className="section-header">
                <h3>Wishlist</h3>
                <p>Items you've saved for later.</p>
              </div>
              <div className="profile-empty-state">
                <Heart size={32} />
                <p>Your wishlist is currently empty.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
