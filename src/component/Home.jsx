import React, { useEffect, useState } from 'react';
import { Menu, X, ChevronDown, Calendar, Users, Briefcase, Heart, Star, Award, Clock, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import '../home.css'
import { ArrowRight } from 'lucide-react'; 
import { motion } from 'framer-motion';
import axios from 'axios';
const EventManagementWebsite = ({children}) => {
  const [username, setUsername] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGalleryDropdownOpen, setIsGalleryDropdownOpen] = useState(false);
const handleInputChange = (e) => {
        setNewEvent({
            ...newEvent,
            [e.target.name]: e.target.value
        });
    };
    
  const galleryItems = [
    { id: 'wedding', label: 'Wedding', icon: <Heart size={16} className="mr-2" />, href: '/wedding' },
    { id: 'corporate', label: 'Corporate', icon: <Briefcase size={16} className="mr-2" />, href: '/Corporate' },
    { id: 'all', label: 'All', icon: <Star size={16} className="mr-2" />, href: '/all' }
  ];

  const services = [
    { icon: '🎨', title: 'Creative Design', desc: 'Stunning themes and decor that bring your vision to life' },
    { icon: '📋', title: 'Full Planning', desc: 'End-to-end coordination from concept to execution' },
    { icon: '🎤', title: 'Entertainment', desc: 'Curated performers, DJs, and live entertainment' },
    { icon: '🍽️', title: 'Catering', desc: 'Exquisite menus tailored to your taste' },
    { icon: '📸', title: 'Photography', desc: 'Capturing every precious moment' },
    { icon: '💡', title: 'Lighting & AV', desc: 'Professional sound and visual setup' }
  ];

  const testimonials = [
    { name: 'Sarah & Michael', event: 'Wedding', text: 'Absolutely magical! They made our dream wedding come true. Every detail was perfect.', rating: 5 },
    { name: 'TechCorp Inc.', event: 'Corporate Gala', text: 'Professional, organized, and creative. Best event management team we have worked with.', rating: 5 },
    { name: 'Priya Sharma', event: 'Birthday Party', text: 'Incredible attention to detail. Our guests are still talking about the event!', rating: 5 }
  ];

  const stats = [
    { number: '500+', label: 'Events Completed', icon: <Award size={24} /> },
    { number: '50+', label: 'Expert Team', icon: <Users size={24} /> },
    { number: '98%', label: 'Happy Clients', icon: <Heart size={24} /> },
  { number: '10+', label: 'Years Experience', icon: <Clock size={24} /> }
  ];
const [events, setEvents] = useState([]); // your existing events/comments
    const [showForm, setShowForm] = useState(false);
    
    const [newEvent, setNewEvent] = useState({
        Name: '',
        Title: '',
        Content: '',
        Email: '',
        PhoneNo: '',
        Capacity:''
        // IsActive and IsApproved will be handled by backend
    });

    
const logoutUser = async () => {
    const token = localStorage.getItem('token');
    const sessionId = localStorage.getItem('sessionId');

    try {
        if (sessionId) {
            await axios.post(`https://localhost:44391/api/Registration/Logout`, 
                { sessionId },
                { headers: { Authorization: `Bearer ${token}` } }
            );
        }
    } catch (error) {
        console.error("Logout API error:", error);
    } finally {
        // Clear all stored data
        localStorage.removeItem('token');
        localStorage.removeItem('sessionId');
        localStorage.removeItem('user');
        sessionStorage.clear();

        window.location.href = '/EventCandidate';   // Redirect to login page
    }
};
useEffect(() => {
        const savedName = localStorage.getItem("username");
        if (savedName) {
            setUsername(savedName);
        } else {
            // Agar name nahi mila toh user object se nikaalo
            const user = localStorage.getItem("user");
            if (user) {
                const parsedUser = JSON.parse(user);
                setUsername(parsedUser.Name || parsedUser.name || "User");
            }
        }
    }, []);
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!newEvent.Name || !newEvent.Title || !newEvent.Content || !newEvent.Email) {
            alert("Please fill all required fields!");
            return;
        }

        try {
            const response = await fetch('https://localhost:44391/api/Events/AddEvent', {  // ← Change this URL
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newEvent),
            });

            if (response.ok) {
                const savedEvent = await response.json();
                
                setEvents([...events, savedEvent]);
                setNewEvent({ Name: '', Title: '',Capacity:'', Content: '', Email: '', PhoneNo: '' });
                setShowForm(false);
                
                alert("Our Management Team Contact You Soon... ✅");
            } else {
                alert("Failed to save event");
            }
        } catch (error) {
            console.error(error);
            alert("Error connecting to server");
        }
    };
    const gallry = () =>{
      window.location.pathname="/gallary"
    }
  return (
    <>
     <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <div className="logo-icon">
              <Calendar size={20} strokeWidth={1.8} />
            </div>
            <span className="logo-text">PandyaVibe<span>Events</span></span>
          </a>

          <div className="nav-links desktop">
            <a href="/home" className="nav-link">Home</a>
            <a href="/about" className="nav-links">About</a>
            
            <div 
              className="dropdown"
              onMouseEnter={() => setIsGalleryDropdownOpen(true)}
              onMouseLeave={() => setIsGalleryDropdownOpen(false)}
            >
              <a href="/gallary"><button className="dropdown-trigger">
                Gallery
                <ChevronDown size={16} className={`dropdown-icon ${isGalleryDropdownOpen ? 'rotate' : ''}`} />
              </button>
              </a>
              {isGalleryDropdownOpen && (
                <div className="dropdown-menu">
                  {galleryItems.map((item) => (
                    <a key={item.id} href={item.href} className="dropdown-item">
                      {item.icon}
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            <h2>Welcome, <span style={{ color: '#6366f1' }}>{username || 'User'}</span> 👋</h2>
            <button className='button' onClick={logoutUser}>Log Out</button>
          </div>

          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <a href="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="/about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
            
            <div className="mobile-dropdown">
              <button className="mobile-dropdown-trigger" onClick={() => setIsGalleryDropdownOpen(!isGalleryDropdownOpen)}>
                Gallery
                <ChevronDown size={16} className={`dropdown-icon ${isGalleryDropdownOpen ? 'rotate' : ''}`} />
              </button>
              
              {isGalleryDropdownOpen && (
                <div className="mobile-dropdown-menu">
                  {galleryItems.map((item) => (
                    <a key={item.id} href={item.href} className="mobile-dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>
                      {item.icon}
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            <a href="/EventCandidate" className="mobile-cta-button" >Log out</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">✨ Creating Magical Moments Since 2015</span>
          <h1>Transform Your <span>Vision</span><br />Into Reality</h1>
          <p>From intimate weddings to grand corporate galas, we craft extraordinary experiences that leave lasting impressions. Your perfect event starts here.</p>
          <div className="hero-buttons">
            
                <h1 style={{ margin: 0, color: '#1b5e20', fontSize: '32px', fontWeight: '700' }}>
                    Event Management
                </h1>
<div className="flex items-center gap-4">
      <span className="text-lg font-medium text-gray-700">
        Click Here
      </span>

      <motion.div
        animate={{
          x: [0, 15, 0],           // Moves right and comes back
          // y: [0, -8, 0],        // Uncomment for up-down movement
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="text-4xl text-blue-600"
      >
        <ArrowRight size={48} strokeWidth={3} />
      </motion.div>
    </div>
                <button
                    onClick={() => setShowForm(true)}
                    style={{
                        background: 'linear-gradient(135deg, #4CAF50, #66bb6a)',
                        color: 'white',
                        border: 'none',
                        padding: '14px 20px',
                        borderRadius: '50px',
                        fontSize: '17px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        boxShadow: '0 6px 20px rgba(76, 175, 80, 0.3)',
                        transition: '0.3s'
                    }}
                >
                    + Add New Event
                </button>
                
            <button className="btn-secondary1" onClick={gallry}>View Gallery</button>
            </div>
          </div>
        
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-container">
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle">Comprehensive event solutions tailored to your unique needs</p>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {showForm && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.75)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 9999,
                    padding: '20px'
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '20px',
                        width: '100%',
                        maxWidth: '560px',
                        maxHeight: '95vh',
                        overflow: 'auto',
                        boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
                    }}>
                        {/* Modal Header */}
                        <div style={{
                            background: 'linear-gradient(135deg, #2e7d32, #4CAF50)',
                            color: 'white',
                            padding: '28px 30px',
                            borderTopLeftRadius: '20px',
                            borderTopRightRadius: '20px'
                        }}>
                            <h2 style={{ margin: 0, fontSize: '26px' }}>Add New Event</h2>
                            <p style={{ margin: '8px 0 0 0', opacity: 0.85 }}>Please fill the event details</p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} style={{ padding: '35px 40px' }}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={labelStyle}>Full Name <span style={{ color: 'red' }}>*</span></label>
                                <input
                                    type="text"
                                    name="Name"
                                    value={newEvent.Name}
                                    onChange={handleInputChange}
                                    required
                                    style={inputStyle}
                                    placeholder="Enter full name"
                                />
                            </div>

                            <div style={{ marginBottom: '20px' }}>
    <label style={labelStyle}>
        Event Title <span style={{ color: 'red' }}>*</span>
    </label>
    
    <select
        name="Title"
        value={newEvent.Title}
        onChange={handleInputChange}
        required
        style={{
            ...inputStyle,
            cursor: 'pointer',
            appearance: 'none',           // Removes default arrow
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' stroke='%23666' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
            backgroundPosition: 'right 12px center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '20px',
            paddingRight: '40px'          // Space for arrow
        }}
    >
        <option value="">Select Event Title</option>
        <option value="Wedding Ceremony">Wedding Ceremony</option>
        <option value="Birthday Party">Birthday Party</option>
        <option value="Corporate Meeting">Corporate Meeting</option>
        <option value="Engagement">Engagement</option>
        <option value="Anniversary Celebration">Anniversary Celebration</option>
        <option value="Conference">Conference</option>
        <option value="Workshop">Workshop</option>
        <option value="Product Launch">Product Launch</option>
        <option value="Farewell Party">Farewell Party</option>
        <option value="Other">Other</option>
    </select>
</div>
<div style={{ marginBottom: '20px' }}>
                                <label style={labelStyle}>Capacity <span style={{ color: 'red' }}>*</span></label>
                                <input
                                    type="text"
                                    name="Capacity"
                                    value={newEvent.Capacity}
                                    onChange={handleInputChange}
                                    required
                                    style={inputStyle}
                                    placeholder="Enter full Capacity"
                                />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={labelStyle}>Description / Content <span style={{ color: 'red' }}>*</span></label>
                                <textarea
                                    name="Content"
                                    value={newEvent.Content}
                                    onChange={handleInputChange}
                                    required
                                    rows="5"
                                    style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                                    placeholder="Write complete event details..."
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={labelStyle}>Email <span style={{ color: 'red' }}>*</span></label>
                                    <input
                                        type="email"
                                        name="Email"
                                        value={newEvent.Email}
                                        onChange={handleInputChange}
                                        required
                                        style={inputStyle}
                                        placeholder="example@gmail.com"
                                    />
                                </div>
                                <div>
                                    <label style={labelStyle}>Phone Number</label>
                                    <input
                                        type="tel"
                                        name="PhoneNo"
                                        value={newEvent.PhoneNo}
                                        onChange={handleInputChange}
                                        style={inputStyle}
                                        placeholder="9876543210"
                                    />
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div style={{ marginTop: '35px', display: 'flex', gap: '15px' }}>
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    style={cancelButtonStyle}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    style={submitButtonStyle}
                                >
                                    Save Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
      {/* Gallery Preview */}
      <section className="gallery-preview">
        <div className="section-container">
          <h2 className="section-title">Our Event Gallery</h2>
          <p className="section-subtitle">Explore some of our most memorable events</p>
          <div className="gallery-grid">
            {[
              { id: 1, img: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop', title: 'Luxury Wedding' },
              { id: 2, img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=400&fit=crop', title: 'Corporate Gala' },
              { id: 3, img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop', title: 'Birthday Bash' },
              { id: 4, img: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&h=400&fit=crop', title: 'Music Festival' }
            ].map((item) => (
              <div key={item.id} className="gallery-item">
                <img src={item.img} alt={item.title} />
                <div className="gallery-overlay">
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-container">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Don't just take our word for it</p>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-name">{testimonial.name}</div>
                <div className="testimonial-event">{testimonial.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Create Something Extraordinary?</h2>
        <p>Let's bring your dream event to life. Contact us today for a free consultation.</p>
        <button className="btn-primary">Get in Touch →</button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Elite Events</h4>
            <p>Creating unforgettable experiences that last a lifetime.</p>
            <div className="social-icons">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram size={20} /></a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><Facebook size={20} /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter size={20} /></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <p>Home<br />About Us<br />Gallery<br />Contact</p>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p><Phone size={16} style={{display: 'inline', marginRight: '8px'}} /> +1 (555) 123-4567<br />
            <Mail size={16} style={{display: 'inline', marginRight: '8px'}} /> hello@eliteevents.com<br />
            <MapPin size={16} style={{display: 'inline', marginRight: '8px'}} /> New York, NY 10001</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Elite Events Management. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};
const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#333',
    fontSize: '15px'
};

const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    fontSize: '16px',
    outline: 'none',
    transition: 'border 0.3s'
};

const submitButtonStyle = {
    flex: 1,
    padding: '16px',
    background: 'linear-gradient(135deg, #4CAF50, #66bb6a)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '17px',
    fontWeight: '600',
    cursor: 'pointer'
};

const cancelButtonStyle = {
    flex: 1,
    padding: '16px',
    background: '#d32f2f',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '17px',
    fontWeight: '600',
    cursor: 'pointer'
};
export default EventManagementWebsite;