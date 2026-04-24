import React, { useEffect, useState } from 'react';
import { X, Download, Heart } from 'lucide-react';
import '../corpo.css';
import { Menu, ChevronDown, Calendar, Users, Image, Briefcase, Star, Award, Clock, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import axios from 'axios';
const Wedding = () => {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [username, setUsername] = useState("");
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
      const [isGalleryDropdownOpen, setIsGalleryDropdownOpen] = useState(false);
    
      const galleryItems = [
        { id: 'wedding', label: 'Wedding', icon: <Heart size={16} className="mr-2" />, href: '/wedding' },
        { id: 'corporate', label: 'Corporate', icon: <Briefcase size={16} className="mr-2" />, href: '/Corporate' },
        { id: 'all', label: 'All', icon: <Star size={16} className="mr-2" />, href: '/all' }
      ];
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) setUsername(storedUsername);
  }, []);

  // require.context - Images from src/wedding folder
  useEffect(() => {
    try {
      const imageContext = require.context(
        '../wedding/', 
        false, 
        /\.(png|jpe?g|svg|gif|webp)$/i 
      );

      const loadedImages = imageContext.keys().map((path, index) => {
        const imageModule = imageContext(path);
        return {
          id: index,
          src: imageModule.default || imageModule,
          name: path.replace('./', '').split('/').pop().replace(/\.(png|jpe?g|svg|gif|webp)$/i, ''),
          description: "Get maximum exposure and return with an organized and memorable wedding event. A perfect celebration filled with love, joy, and beautiful moments."
        };
      });

      setImages(loadedImages);
    } catch (error) {
      console.error('Error loading images:', error);
    }
  }, []);

  const openModal = (img) => setSelectedImage(img);
  const closeModal = () => setSelectedImage(null);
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
 
    <div className="wedding-page">

      <div className="wedding-header">
        <h1 className="wedding-title">Creating Memorable Wedding Events</h1>
        {username && <p className="welcome-text">Welcome, {username} 💕</p>}
      </div>

      <div className="events-container">
        {images.map((img) => (
          <div key={img.id} className="event-card">
            {/* Left Side - Big Image */}
            <div className="event-image">
              <img src={img.src} alt={img.name} loading="lazy" />
            </div>

            {/* Right Side - Dark Content Box (Exact like screenshot) */}
            <div className="event-content">
              <h2 className="event-title">{img.name}</h2>
              <p className="event-description">
                {img.description}
              </p>
              <button className="view-btn" onClick={() => openModal(img)}>
                View Full Image
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Best Full View Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>
              <X size={36} />
            </button>

            <div className="full-image-wrapper">
              <img 
                src={selectedImage.src} 
                alt={selectedImage.name}
                className="full-modal-image"
              />
            </div>

            <div className="modal-bottom">
              <h3 className="modal-name">{selectedImage.name}</h3>
              <div className="modal-actions">
                <button 
                  className="action-btn"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = selectedImage.src;
                    link.download = selectedImage.name || 'wedding.jpg';
                    link.click();
                  }}
                >
                  <Download size={22} /> Download
                </button>
                <button className="action-btn heart-btn">
                  <Heart size={22} /> Favorite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
};

export default Wedding;