import React, { useState } from 'react';
import './App.css';
import logoImg from './assets/Depth 3, Frame 0.png';
import dashboardIcon from './assets/dashbord.png';
import earningsIcon from './assets/Earnings.png';
import contentIcon from './assets/content.png';
import notYetEligibleIcon from './assets/timer.png';
import bellIcon from './assets/bell.png';

const App = () => {
  const [currentView, setCurrentView] = useState('eligibility');
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {/* Background Shapes */}
        <div className="background-shapes">
          <svg className="bg-ribbon" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <polygon points="0,60 600,0 1440,900 840,900" fill="#EDE5F7" opacity="0.55"/>
          </svg>
        </div>

        {/* Header */}
        <header className="header">
          <div className="logo-container">
            <img src={logoImg} alt="AstroCure Logo" className="logo-img" />
          </div>
          
          <nav className="nav-links">
            <a href="#" className="nav-link">
              <img src={dashboardIcon} alt="Dashboard" className="menu-icon" />
              Dashboard
            </a>
            <a href="#" className="nav-link">
              <img src={contentIcon} alt="Content" className="menu-icon" />
              Content
            </a>
            <a href="#" className="nav-link active-link">
              <img src={earningsIcon} alt="Earnings" className="menu-icon" />
              Earnings
            </a>
          </nav>

          <div className="header-actions">
            <button className="icon-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="#4B5563" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="profile-img">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80" alt="Profile" />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          {currentView === 'eligibility' ? (
            <>
              <div className="page-header">
                <h1 className="page-title">Monetization Eligibility</h1>
                <p className="page-subtitle">Complete the following Layers to unlock professional financial services and earnings payouts.</p>
              </div>

              <div className="content-grid">
                {/* Left Column */}
                <div className="left-column">
                  <div className="card progress-card">
                    <div className="card-header">
                      <div>
                        <h2 className="card-title">Current Progress</h2>
                        <p className="card-description">You are 65% of the way to becoming a verified creator.</p>
                      </div>
                      <div className="status-pill">IN PROGRESS</div>
                    </div>

                    <div className="progress-list">
                      {/* Item 1 */}
                      <div className="progress-item">
                        <div className="progress-header">
                          <div className="progress-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Follower Count
                          </div>
                          <div className="progress-value">850 / 1,000</div>
                        </div>
                        <div className="progress-bar-container">
                          <div className="progress-bar-fill" style={{ width: '85%', backgroundColor: '#7E22CE' }}></div>
                        </div>
                        <p className="progress-helper">150 more followers needed to meet the threshold.</p>
                      </div>

                      {/* Item 2 */}
                      <div className="progress-item">
                        <div className="progress-header">
                          <div className="progress-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <circle cx="12" cy="12" r="10" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <polyline points="12 6 12 12 16 14" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Public Watch Hours
                          </div>
                          <div className="progress-value">2,400 / 4,000</div>
                        </div>
                        <div className="progress-bar-container">
                          <div className="progress-bar-fill" style={{ width: '60%', backgroundColor: '#7E22CE' }}></div>
                        </div>
                        <p className="progress-helper">Focus on longer video formats to accelerate watch time.</p>
                      </div>

                      {/* Item 3 */}
                      <div className="progress-item">
                        <div className="progress-header">
                          <div className="progress-label green-label">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98233 16.07 2.86" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M22 4L12 14.01L9 11.01" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Account Maturity
                          </div>
                          <div className="progress-value green-value">90 Days (Completed)</div>
                        </div>
                        <div className="progress-bar-container">
                          <div className="progress-bar-fill" style={{ width: '100%', backgroundColor: '#059669' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="right-column">
                  <div className="card notify-card">
                    <div className="background-shape-notify">
                      <img src={bellIcon} alt="" className="notify-bg-img" />
                    </div>
                    <h2 className="notify-title">Get Notified</h2>
                    <p className="notify-description">
                      Don't check back every day. We'll send you a secure notification as soon as your account is eligible for monetization and payouts.
                    </p>
                    <button className="notify-btn">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M22 6L12 13L2 6" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Notify Me via Email
                    </button>
                  </div>

                  <div className="card security-card">
                    <div className="security-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22S8 18 8 12V5L12 2L16 5V12C16 18 12 22 12 22Z" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 22S8 18 8 12V5L12 2L16 5V12C16 18 12 22 12 22Z" fill="#111827" fillOpacity="0.2"/>
                      </svg>
                    </div>
                    <div className="security-content">
                      <h3 className="security-title">Financial Security</h3>
                      <p className="security-description">Your future earnings are protected by institution-grade encryption and tax compliance automation.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Card */}
              <div className="card eligible-card">
                <div className="eligible-bg-icon">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#EFE8FA" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5.8 11.3 2 22l10.7-3.79" />
                    <path d="M4 3h.01" />
                    <path d="M22 8h.01" />
                    <path d="M15 2h.01" />
                    <path d="M22 20h.01" />
                    <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" />
                    <path d="m22 13-.82-.33c-.86-.36-1.86.06-2.26.88L18 15" />
                    <path d="m11 2-.33.82c-.36.86.06 1.86.88 2.26L13 6" />
                  </svg>
                </div>
                
                <div className="eligible-icon-container">
                  <img src={notYetEligibleIcon} alt="Not Yet Eligible" className="eligible-img" />
                </div>
                <h2 className="eligible-title">Not Yet Eligible</h2>
                <p className="eligible-description">
                  You're on your way to becoming a verified earner. Complete the requirements below to unlock monetization and start receiving secure payments directly to your bank account.
                </p>
                <button className="eligible-btn" onClick={() => setCurrentView('kyc')}>Start KYC Verification</button>
              </div>
            </>
          ) : (
            <>
              <div className="payout-banner">
                <div className="payout-banner-header">
                  <h1 className="payout-title">Your Path to Payouts</h1>
                  <p className="payout-subtitle">
                    Track your journey from a growing creator to a fully monetized partner. Complete each milestone to unlock secure, automated financial tools.
                  </p>
                </div>
                
                <div className="payout-stepper">
                  {/* Step 1 */}
                  <div className="step-item">
                    <div className="step-icon-wrapper active">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <div className="step-checkmark">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 6L9 17L4 12" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                    <div className="step-label">IDENTITY</div>
                    <div className="step-status">Completed</div>
                  </div>
                  
                  <div className="step-connector active"></div>
                  
                  {/* Step 2 */}
                  <div className="step-item">
                    <div className="step-icon-wrapper current">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22S8 18 8 12V5L12 2L16 5V12C16 18 12 22 12 22Z" fill="#059669"/>
                        <path d="M9 12L11 14L15 9" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="step-label">KYC CHECK</div>
                    <div className="step-status">In Progress</div>
                  </div>
                  
                  <div className="step-connector half-active"></div>
                  
                  {/* Step 3 */}
                  <div className="step-item">
                    <div className="step-icon-wrapper locked">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 21H21" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 10H21" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M5 6L12 3L19 6" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4 10V21" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M20 10V21" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 14V17" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 14V17" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16 14V17" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="step-label">BANK LINK</div>
                    <div className="step-status locked-text">Next Step</div>
                  </div>
                  
                  <div className="step-connector"></div>
                  
                  {/* Step 4 */}
                  <div className="step-item">
                    <div className="step-icon-wrapper locked">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 12V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19H14" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M18 16V14" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M15 16V14" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M21 16V14" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 10H21" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M18 20V22" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="step-label">PAYOUTS</div>
                    <div className="step-status locked-text">Locked</div>
                  </div>
                </div>
              </div>

              <div className="kyc-content-grid">
                {/* Left Column: Form */}
                <div className="kyc-form-card">
                  {/* Aadhaar Section */}
                  <div className="kyc-section">
                    <div className="kyc-section-header">
                      <div className="kyc-section-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 6C13.66 6 15 7.34 15 9C15 10.66 13.66 12 12 12C10.34 12 9 10.66 9 9C9 7.34 10.34 6 12 6ZM12 20C9.33 20 6.33 18.34 5.34 16C6.73 14.54 8.87 13.5 12 13.5C15.13 13.5 17.27 14.54 18.66 16C17.67 18.34 14.67 20 12 20Z" fill="#8B5CF6"/>
                        </svg>
                      </div>
                      <h2 className="kyc-section-title">Aadhaar Verification</h2>
                    </div>
                    
                    <div className="kyc-input-group">
                      <label className="kyc-label">Aadhaar Number</label>
                      <div className="kyc-input-wrapper">
                        <input type="text" className="kyc-input" placeholder="XXXX XXXX XXXX" />
                        <button className="kyc-verify-btn">
                          Verify
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="#FFFFFF" strokeWidth="2"/>
                            <path d="M8 12L11 15L16 9" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      </div>
                      <p className="kyc-helper-text">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="12" r="10" stroke="#6B7280" strokeWidth="1.5"/>
                          <path d="M12 16V12" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
                          <path d="M12 8H12.01" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                        We will send an OTP to your Aadhaar-linked mobile number.
                      </p>
                    </div>
                  </div>

                  {/* PAN Section */}
                  <div className="kyc-section pan-section">
                    <div className="kyc-section-header">
                      <div className="kyc-section-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="3" y="4" width="18" height="16" rx="2" stroke="#8B5CF6" strokeWidth="2"/>
                          <path d="M7 8H11" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M7 12H17" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M7 16H13" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </div>
                      <h2 className="kyc-section-title">PAN Card Details</h2>
                    </div>
                    
                    <div className="kyc-input-group">
                      <label className="kyc-label">Permanent Account Number (PAN)</label>
                      <div className="kyc-input-wrapper">
                        <input type="text" className="kyc-input" placeholder="XXX XXXX XXXX" />
                        <button className="kyc-verify-btn">
                          Verify
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="#FFFFFF" strokeWidth="2"/>
                            <path d="M8 12L11 15L16 9" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="kyc-actions">
                    <button className="kyc-cancel-btn" onClick={() => setCurrentView('eligibility')}>Cancel</button>
                    <button className="kyc-next-btn" onClick={() => setShowModal(true)}>Next</button>
                  </div>
                </div>

                {/* Right Column: Info Cards */}
                <div className="kyc-info-column">
                  <div className="info-card">
                    <div className="info-card-header">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="#7E22CE" strokeWidth="2"/>
                        <path d="M9 9C9 7.34315 10.3431 6 12 6C13.6569 6 15 7.34315 15 9C15 10.9888 12 12 12 12" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M12 16H12.01" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <h3 className="info-card-title">Why we need this</h3>
                    </div>
                    <div className="info-card-content">
                      <div className="info-list-item">
                        <div className="info-list-icon">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 22L19 12H13V2L5 12H11V22Z" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <p>Regulatory compliance as per Indian Income Tax and RBI guidelines for digital creators.</p>
                      </div>
                      <div className="info-list-item">
                        <div className="info-list-icon">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 12V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19H14" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M18 16V14" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M15 16V14" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <p>Ensures seamless and large-volume fund transfers directly to your verified bank account.</p>
                      </div>
                    </div>
                  </div>

                  <div className="info-card">
                    <div className="info-card-header">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22S8 18 8 12V5L12 2L16 5V12C16 18 12 22 12 22Z" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M9 12L11 14L15 9" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <h3 className="info-card-title safety-title">Safety First</h3>
                    </div>
                    <div className="info-card-content">
                      <p className="safety-text">
                        Your data is encrypted using banking-grade AES-256 encryption. We never share your sensitive PII (Personally Identifiable Information) with third parties.
                      </p>
                      <a href="#" className="privacy-link">
                        READ OUR PRIVACY POLICY
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M18 13V19C18 20.1046 17.1046 21 16 21H5C3.89543 21 3 20.1046 3 19V8C3 6.89543 3.89543 6 5 6H11" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M15 3H21V9" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M10 14L21 3" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Modal Overlay */}
      {showModal && currentView === 'kyc' && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-progress-square">
                <div className="progress-square-borders">
                  <div className="border-top"></div>
                  <div className="border-right"></div>
                  <div className="border-bottom"></div>
                  <div className="border-left"></div>
                </div>
                <span className="progress-percentage">75%</span>
              </div>
              <h3 className="modal-title">Verifying your identity...</h3>
              <p className="modal-description">
                We are cross-referencing your Aadhaar and PAN details with government databases. This usually takes less than 60 seconds.
              </p>
              <div className="modal-progress-bar-container">
                <div className="modal-progress-bar-fill" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
