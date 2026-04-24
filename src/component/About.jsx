import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../AboutUs.css';

import { Menu, X, ChevronDown, Calendar, Users, Image, Briefcase, Heart, Star, Award, Clock, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';



import axios from 'axios';
const AboutUs = () => {
     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
      const [isGalleryDropdownOpen, setIsGalleryDropdownOpen] = useState(false);
    
      const galleryItems = [
        { id: 'wedding', label: 'Wedding', icon: <Heart size={16} className="mr-2" />, href: '/wedding' },
        { id: 'corporate', label: 'Corporate', icon: <Briefcase size={16} className="mr-2" />, href: '/Corporate' },
        { id: 'all', label: 'All', icon: <Star size={16} className="mr-2" />, href: '/all' }
      ];
        const [isOpen, setIsOpen] = useState(false);
        const[username,setUsername] = useState("");
        
        const [approvedComments, setApprovedComments] = useState([]);
          const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
      
    
      
     useEffect(() => {
        fetchApprovedComments();
    }, []);
useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) setUsername(storedUsername);
  }, []);
    const fetchApprovedComments = async () => {
        try {
            const response = await axios.get('https://localhost:44391/api/Comment/get-approved-comments');
            setApprovedComments(response.data);
        } catch (error) {
            console.error('Error fetching approved comments:', error);
        }
    };
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        email: ''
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
    const [formStatus, setFormStatus] = useState({
        submitting: false,
        success: false,
        error: null
    });

    const [companyInfo, setCompanyInfo] = useState({
        name: 'TechInnovate Solutions',
        founded: '2020',
        mission: 'Empowering businesses through innovative technology solutions',
        vision: 'To be the leading provider of digital transformation services worldwide',
        stats: {
            projects: 150,
            clients: 85,
            team: 45,
            satisfaction: 98
        }
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus({ submitting: true, success: false, error: null });
 setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form submitted:', formData);
      setSubmitStatus('success');
      setFormData({ title: '', content: '', email: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
        try {
            const response = await fetch('https://localhost:44391/api/Comment/Comment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
                
            });

            if (!response.ok) {
                throw new Error('Failed to submit form');
            }

            const result = await response.json();
            
            setFormStatus({ submitting: false, success: true, error: null });
            setFormData({ title: '', content: '', email: '' });
            
            setTimeout(() => {
                setFormStatus({ submitting: false, success: false, error: null });
            }, 3000);
            
        } catch (error) {
            setFormStatus({ submitting: false, success: false, error: error.message });
        }
    };
    

    return (
        <div className="about-us">
            <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <div className="logo-icon">
              <Calendar size={20} strokeWidth={1.8} />
            </div>
            <span className="logo-text">PandyaVibe<span>Events</span></span>
          </a>

          <div className="nav-links desktop">
            <a href="/Home" className="nav-link">Home</a>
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
            {username && <p className="welcome-text">Welcome, {username} 💕</p>}
            <button className="cta-button" onClick={logoutUser}>Log Out</button>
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
            
            <button className="mobile-cta-button" onClick={() => setIsMobileMenuOpen(false)}>Book Now</button>
          </div>
        )}
      </nav>
 

               <div className="simple-container">
      {/* Simple Header */}
      <header className="simple-header">
        <h1>Event management</h1>
        <p className="header-tagline">Making moments memorable since 2015</p>
      </header>

      {/* Hero Section */}
      <section className="simple-hero">
        <div className="hero-content">
          <h2>We Plan, You Celebrate</h2>
          <p>Professional event management for weddings, corporate events, birthdays, and more.</p>
          <button className="hero-btn" onClick={() => window.location.pathname='/Home'}>
            Plan Your Event
          </button>
        </div>
      </section>


      {/* About Story */}
      <section className="simple-story">
        <div className="story-container">
          <h2 className="section-title">Our Story</h2>
          <div className="story-content">
            <p>Started in a small coffee shop in Mumbai, we had one dream: to create events that people remember forever. Today, we're a team of 20+ event specialists across India.</p>
            <p>From intimate birthdays to grand weddings, we handle everything so you can enjoy your special moments stress-free.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="simple-services">
        <h2 className="section-title">What We Do</h2>
        <div className="services-grid">
          <div className="service-card">
            <span className="service-icon">💍</span>
            <h3>Weddings</h3>
            <p>Complete wedding planning & execution</p>
          </div>
          <div className="service-card">
            <span className="service-icon">💼</span>
            <h3>Corporate</h3>
            <p>Conferences, meetings & team parties</p>
          </div>
          <div className="service-card">
            <span className="service-icon">🎂</span>
            <h3>Birthdays</h3>
            <p>Kids & adult birthday celebrations</p>
          </div>
          <div className="service-card">
            <span className="service-icon">🎪</span>
            <h3>Social Events</h3>
            <p>Anniversaries, festivals & gatherings</p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="simple-team">
        <h2 className="section-title">Meet The Team</h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-avatar">👦</div>
            <h3>Dhruv Pandya</h3>
            <p className="team-role">Founder & Lead Planner</p>
            <p className="team-desc">10 years of event experience</p>
          </div>
          <div className="team-card">
            <div className="team-avatar">👨‍💼</div>
            <h3>Rahul Mehta</h3>
            <p className="team-role">Operations Head</p>
            <p className="team-desc">Makes sure everything runs smooth</p>
          </div>
          <div className="team-card">
            <div className="team-avatar">👩‍🎨</div>
            <h3>Mayur Pandya</h3>
            <p className="team-role">Creative Director</p>
            <p className="team-desc">Designs beautiful experiences</p>
          </div>
        </div>
      </section>

      {/* Simple Contact Form */}
      <section id="contact-form" className="simple-form-section">
        <h2 className="section-title">FeedBack</h2>
        <div className="form-container">
          <form onSubmit={handleSubmit} className="simple-form">
            <div className="form-group">
              <label htmlFor="title">Name</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter Your Name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="content">Event Details</label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Tell us about your event, date, guest count..."
                rows="4"
                required
              />
            </div>

            <button 
              type="submit" 
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Comment'}
            </button>

            {submitStatus === 'success' && (
              <div className="success-msg">
                Thanks for FeedBack
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="error-msg">
                Something went wrong. Please try again.
              </div>
            )}
          </form>

         
        </div>
      </section>

      
     
    </div>

   <div style={{ padding: '10px' }}>
            <h1>Approved Comments</h1>
            
            {approvedComments.length === 0 ? (
                <p>No approved comments yet</p>
            ) : (
                <div className="approved-comments-grid">
    {approvedComments.map(comment => (
        <div key={comment.Id} className="comment-card">
            <h3 className="comment-title">{comment.title}</h3>
            <p className="comment-content">{comment.content}</p>
            
            <div className="approval-badge">
                ✓ Approved
            </div>
        </div>
    ))}
</div>
            )}
        </div>
             <div className="contact-info">
            <p><span>📞</span> +91 96284 xxxx</p>
            <p><span>✉️</span> pandya@gmail.com.com</p>
            <p><span>📍</span> Ahemedabad | Morbi | Amreli</p>
          </div>
            <footer className="footer">
                <div className="container">
                    <p>&copy; 2024 Event Management. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};


export default AboutUs;