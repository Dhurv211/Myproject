import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import '../dash.css';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
const Dashboard = ({ comment, onSuccess }) => {
  const [approvedEvents, setApprovedEvents] = useState([]);
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentss, setCommentss] = useState([]);
  const [loading, setLoading] = useState(true);
  const [username, setusername] = useState('')
  const [errors, setErrors] = useState({});
  
  const [events, setEvents] = useState([]);
    const [loadingId, setLoadingId] = useState(null);



  const [error, setError] = useState(null);
  const [completedEvents, setCompletedEvents] = useState([]);
const validateForm = () => {
  let newErrors = {};

  if (!newEvent.name.trim()) {
    newErrors.name = "Name is required";
  }

  if (!newEvent.title.trim()) {
    newErrors.title = "Title is required";
  }

  if (!newEvent.capacity) {
    newErrors.capacity = "Capacity is required";
  } else if (isNaN(newEvent.capacity)) {
    newErrors.capacity = "Capacity must be a number";
  }

  if (newEvent.phoneNo && !/^[0-9]{10}$/.test(newEvent.phoneNo)) {
    newErrors.phoneNo = "Phone must be 10 digits";
  }

  if (newEvent.email && !/^\S+@\S+\.\S+$/.test(newEvent.email)) {
    newErrors.email = "Invalid email format";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


  useEffect(() => {
    fetchCompletedEvents();
  }, []);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const reportRef = useRef(null);
  const [newEvent, setNewEvent] = useState({
    name: '',
    title: '',
    capacity: '',
    content: '',
    phoneNo: '',
    email: ''
  });
  useEffect(() => {
    fetchEvents();
    // ← Important
  }, []);

  // Approve Event
  // Function to approve event
  const approveEvent = async (eventId) => {
    try {
      const res = await axios.post('https://localhost:44391/api/Events/api/approve-event', {
        Id: eventId
      });

      if (res.data.statusCode === 200) {
        alert("Event Approved Successfully");
        fetchEvents();        // Refresh the event list
      } else {
        alert(res.data.statusMessage || "Failed to approve event");
      }
    } catch (error) {
      console.error(error);
      alert("Error approving event. Please try again.");
    }
  };
  useEffect(() => {
    const savedName = localStorage.getItem("username");
    if (savedName) {
      setusername(savedName);
    } else {
      // Agar name nahi mila toh user object se nikaalo
      const user = localStorage.getItem("user");
      if (user) {
        const parsedUser = JSON.parse(user);
        setusername(parsedUser.Name || parsedUser.name || "User");
      }
    }
  }, []);
  const handleView = (id) => {
    const event = commentss.find((e) => e.id === id);   // 'events' is your events array
    if (event) {
      setSelectedEvent(event);
      setShowViewModal(true);
    }
  };


  // ✅ Mark as Done

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://localhost:44391/api/Events/EventList');
      const data = await response.json();

      if (data && data.listEvent1 && Array.isArray(data.listEvent1)) {
        setCommentss(data.listEvent1);
      } else {
        setCommentss([]);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Approved Events
  useEffect(() => {
    const fetchApprovedEvents = async () => {
      try {
        const response = await fetch('https://localhost:44391/api/Events/get-approved-Event');
        const data = await response.json();
        setApprovedEvents(data);

      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchApprovedEvents();
  }, []);
  // Add this state


  // Fetch Completed Events
  const fetchCompletedEvents = async () => {
    try {
      const res = await fetch("https://localhost:44391/api/Events/completed-events");
      const data = await res.json();
      setCompletedEvents(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkDone = async (id) => {
    const confirm = window.confirm("Mark this event as completed?");
    if (!confirm) return;

    try {
      setLoadingId(id);

      const res = await fetch(`https://localhost:44391/api/Events/mark-done/${id}`, {
        method: "POST",
      });

      const msg = await res.text();

      alert(msg);

      // remove from UI instantly (smooth UX)
      setEvents((prev) => prev.filter((e) => e.id !== id));

    } catch (err) {
      console.error(err);
      alert("Error occurred");
    } finally {
      setLoadingId(null);
    }
  };


  // Fetch Comments
  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://localhost:44391/api/Comment/CommentList');
      const data = await response.json();

      if (data && data.listComment && Array.isArray(data.listComment)) {
        setComments(data.listComment);
      } else {
        setComments([]);
      }
    } catch (err) {
      console.error('Error fetching comments:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  // Approve Event


  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this event?");
  if (!confirmDelete) return;

  try {
    const res = await fetch(`https://localhost:44391/api/Events/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Delete failed");
    }

    alert(data.message);

    // 🔥 UI se remove karo (no refresh needed)
    setEvents((prev) => prev.filter((e) => e.id !== id));

  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};
  const approveCommentss = async (commentId) => {
    try {
      const res = await axios.post('https://localhost:44391/api/Comment/api/approve-comment', {
        Id: commentId
      });

      if (res.data.statusCode === 200) {
        alert("Comment Approved Successfully");
        fetchComments();        // List refresh ho jayegi
      } else {
        alert(res.data.statusMessage || "Failed to approve");
      }
    } catch (error) {
      console.error(error);
      alert("Error approving comment. Please try again.");
    }
  };

  // Button Style & Text Logic
  const getButtonText = (isApproved) => {
    return isApproved === 1 ? "Approved" : "Not Approved";
  };

  const getButtonColor = (isApproved) => {
    return isApproved === 1 ? "#28a745" : "#dc3545";
  };
  const handleAddEvent = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await axios.post('https://localhost:44391/api/Events/AddEvent', newEvent);
      const dt = response.data;
      if (response.data.statusCode === 200) {
        setShowAddEvent(false);
        setNewEvent({ name: '', title: '', capacity: '', content: '', phoneNo: '', email: '' });
        fetchEvents();
        alert(dt.statusMessage);
      }
    } catch (error) {
      console.error('Error adding event:', error);
      alert('Error adding event');
    }
  };

  useEffect(() => {
    fetchEvents();

    fetchComments();
  }, []);



  if (loading && comments.length === 0 && commentss.length === 0) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>Error: {error}</p>
      </div>
    );
  }
  const downloadPDF = async () => {
    const input = reportRef.current;
    if (!input) return;

    try {
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Monthly_Report_April_2026.pdf`);
    } catch (error) {
      console.error("PDF Error:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  // ====================== EXPORT TO EXCEL ======================
  const exportToExcel = () => {
    if (commentss.length === 0) {
      alert("No events available to export!");
      return;
    }

    const summary = [
      ["Monthly Report - April 2026"],
      ["Generated On", new Date().toLocaleDateString('en-IN')],
      [""],
      ["Total Events", commentss.length],
      ["Approved Events", commentss.filter(e => (e.status || "").toLowerCase() === "approved").length],
      ["Pending Events", commentss.filter(e => (e.status || "").toLowerCase() !== "approved").length],
      ["Total Comments", 7],
      ["Pending Comments", 5],
      [""],
      ["All Events Details"]
    ];

    const eventData = commentss.map(event => ({
      ID: event.id,
      Name: event.name,
      Title: event.title,
      Capacity: event.Capacity,
      Content: event.content,
      Phone: event.phone,
      Email: event.email,
      "Created On": event.createdOn,
      Status: event.status || "Approved"
    }));

    const wb = XLSX.utils.book_new();

    const summaryWS = XLSX.utils.aoa_to_sheet(summary);
    XLSX.utils.book_append_sheet(wb, summaryWS, "Summary");

    const eventsWS = XLSX.utils.json_to_sheet(eventData);
    XLSX.utils.book_append_sheet(wb, eventsWS, "Events");

    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    saveAs(data, `Event_Report_April_2026.xlsx`);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        ☰
      </button>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)} />
      )}

      <div className="dashboard-container">
        {/* Sidebar */}
        <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <h2>EventManager</h2>
            <button className="sidebar-close" onClick={() => setIsSidebarOpen(false)}>×</button>
          </div>

          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('overview');
                setIsSidebarOpen(false);
              }}
            >
              <span className="nav-icon">📊</span>
              <span>Overview</span>
            </button>

            <button
              className={`nav-item ${activeTab === 'events' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('events');
                setIsSidebarOpen(false);
              }}
            >
              <span className="nav-icon">📅</span>
              <span>Events</span>
            </button>

            <button
              className={`nav-item ${activeTab === 'comment' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('comment');
                setIsSidebarOpen(false);
              }}
            >
              <span className="nav-icon">💬</span>
              <span>Comments</span>
            </button>

            <button
              className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('reports');
                setIsSidebarOpen(false);
              }}
            >
              <span className="nav-icon">📈</span>
              <span>Reports</span>
            </button>

            <button
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('settings');
                setIsSidebarOpen(false);
              }}
            >
              <span className="nav-icon">⚙️</span>
              <span>Settings</span>
            </button>
            {/* Completed Events Tab */}
            <button
              className={`nav-item ${activeTab === 'completed' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('completed');
                setIsSidebarOpen(false);
              }}
            >
              <span className="nav-icon">✅</span>
              <span>Completed Events</span>
            </button>
          </nav>

          <div className="sidebar-footer">
            <div className="user-info">
              <div className="user-avatar">👤</div>
              <div className="user-details">
                <p className="user-name">{username}</p>
                <p className="user-role">Event Manager</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Header */}
          <header className="dashboard-header">
            <h1>Event Management Dashboard</h1>
            <div className="header-actions">
              <button className="notification-btn">🔔</button>
              <button className="profile-btn">👤</button>
            </div>
          </header>

          {/* Content Area */}
          <div className="content-area">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <>
                {/* Stats Cards */}
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">📅</div>
                    <div className="stat-content">
                      <h3>Total Events</h3>
                      <p>{commentss.length}</p>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">💬</div>
                    <div className="stat-content">
                      <h3>Total Comments</h3>
                      <p>{comments.length}</p>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-content">
                      <h3>Approved Events</h3>
                      <p>{approvedEvents.length}</p>
                    </div>
                  </div>

                  <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-content">
                      <h3>Active Users</h3>
                      <p>24</p>
                    </div>
                  </div>
                </div>

                {/* Recent Approved Events */}
                <div className="recent-events">
                  <div className="section-header">
                    <h2>Recent Approved Events</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>


                      <button
                        onClick={() => setShowAllEvents(true)}
                        style={{
                          backgroundColor: '#4CAF50',
                          color: 'white',
                          border: 'none',
                          padding: '12px 24px',
                          borderRadius: '8px',
                          fontSize: '16px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        View All
                      </button>
                    </div>
                  </div>

                  <div className="events-table">
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Title</th>
                          <th>Capacity</th>
                          <th>Phone</th>
                          <th>Email</th>
                          <th>Created On</th>
                        </tr>
                      </thead>
                      <tbody>
                        {approvedEvents.length > 0 ? (
                          approvedEvents.map((event, index) => (
                            <tr key={event.id || index}>
                              <td style={tableCell}>{event.name}</td>
                              <td style={tableCell}>{event.title}</td>
                              <td style={tableCell}>
                                {event.capacity || event.Capacity}
                              </td>
                              <td style={tableCell}>{event.phoneNo}</td>
                              <td style={tableCell}>{event.email}</td>
                              <td style={tableCell}>
                                {new Date(
                                  event.createon || event.createOn
                                ).toLocaleDateString()}
                              </td>

                              <td>
                                <button
                                  className="done-btn"
                                  onClick={() => handleMarkDone(event.id)}
                                  disabled={loadingId === event.id}
                                >
                                  {loadingId === event.id ? "Processing..." : "Mark Done"}
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="7" style={{ textAlign: "center" }}>
                              No Events Found
                            </td>
                          </tr>
                        )}
                      </tbody>

                    </table>
                  </div>
                </div>
              </>
            )}
            {showAllEvents && (
              <div style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundAttachment: 'scroll',
                zIndex: 1000,
                padding: '20px'
              }}>
                <div style={{
                  background: 'white',
                  borderRadius: '16px',
                  width: '100%',
                  maxWidth: '1100px',
                  maxHeight: '90vh',
                  overflow: 'hidden',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                }}>
                  {/* Modal Header */}
                  <div style={{
                    padding: '20px 30px',
                    background: '#4CAF50',
                    color: 'white',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <h2 style={{ margin: 0 }}>All Approved Events</h2>
                    <button
                      onClick={() => setShowAllEvents(false)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        fontSize: '28px',
                        cursor: 'pointer'
                      }}
                    >
                      ×
                    </button>
                  </div>

                  {/* Scrollable Table */}
                  <div style={{
                    maxHeight: '75vh',
                    overflow: 'auto',
                    padding: '10px 30px 30px'
                  }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead style={{ position: 'sticky', top: 0, background: 'white', zIndex: 10 }}>
                        <tr style={{ backgroundColor: '#f8f9fa' }}>
                          <th style={tableHeader}>NAME</th>
                          <th style={tableHeader}>TITLE</th>
                          <th style={tableHeader}>PHONE</th>
                          <th style={tableHeader}>EMAIL</th>
                          <th style={tableHeader}>CREATED ON</th>

                        </tr>
                      </thead>
                      <tbody>
                        {approvedEvents.map((event, index) => (
                          <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={tableCell}>{event.name}</td>
                            <td style={tableCell}>{event.title}</td>
                            <td style={tableCell}>{event.capacity || event.Capacity}</td>
                            <td style={tableCell}>{event.phoneNo || 'N/A'}</td>
                            <td style={tableCell}>{event.email}</td>
                            <td>{new Date(event.createon).toLocaleDateString()}</td>
                            <td>
                              <button
                                className="done-btn"
                                onClick={() => handleMarkDone(event.id)}
                              >
                                Mark Done
                              </button>
                            </td>

                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {approvedEvents.length === 0 && (
                      <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        No approved events found.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
            {/* Events Tab */}
            {activeTab === 'events' && (
              <div className="events-section">
                {/* Section Header */}
                <div className="section-header">
                  <h2>All Events / Comments</h2>
                  <button
                    className="add-event-btn"
                    onClick={() => setShowAddEvent(true)}
                  >
                    + Add New Event
                  </button>
                </div>

                {/* Events Table */}
                <div className="events-table-container">
                  <table className="events-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Title</th>
                        <th>Capacity</th>
                        <th>Content</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Created On</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {commentss.length > 0 ? (
                        commentss.map((event) => (
                          <tr key={event.id}>
                            <td>{event.id}</td>
                            <td>{event.name}</td>
                            <td>{event.title}</td>
                            <td>{event.Capacity || event.capacity}</td>
                            <td className="content-cell">{event.content}</td>
                            <td>{event.phoneNo}</td>
                            <td>{event.email}</td>
                            <td>
                              {event.createon
                                ? new Date(event.createon).toLocaleDateString('en-IN')
                                : 'N/A'}
                            </td>
                            <td className="actions-cell">
                              {/* Approve Button */}
                              <button
                                onClick={() => approveEvent(event.id)}
                                disabled={event.isApproved === 1}
                                className={`approve-btn ${event.isApproved === 1 ? 'approved' : ''}`}
                              >
                                {event.isApproved === 1 ? 'Approved' : 'Approve'}
                              </button>

                              {/* View Button */}
                              <button
                                onClick={() => handleView(event.id)}
                                className="view-btn"
                              >
                                👁️ View
                              </button>

                              
        <button
          className="delete-btn"
          onClick={() => handleDelete(event.id)}
        >
          Delete
        </button>
      
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="9" className="no-data">
                            No events found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {/* ====================== COMPLETED EVENTS TAB ====================== */}
            {activeTab === 'completed' && (
              <div className="events-section">
                <div className="section-header">
                  <h2>✅ All Completed Events</h2>
                </div>
                <div className="events-table-container">
                  <table className="events-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Title</th>
                        <th>Capacity</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Completed Date</th>
                        <th>Remarks</th>
                      </tr>
                    </thead>

                    <tbody>
                      {completedEvents.map((event) => (
                        <tr key={event.id}>
                          <td>{event.name}</td>
                          <td>{event.title}</td>
                          <td>{event.capacity}</td>
                          <td>{event.phone}</td>
                          <td>{event.email}</td>
                          <td>{event.completedDate}</td>
                          <td>{event.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}            {/* Comments Tab */}
            {activeTab === 'comment' && (
              <div className="comments-section">
                <div className="section-header">
                  <h2>Comments ({comments.length})</h2>
                </div>

                {comments.length === 0 ? (
                  <div className="no-data">No comments found</div>
                ) : (
                  <div className="comments-grid">
                    {comments.map((comment, index) => (
                      <div key={comment.id || index} className="comment-card">
                        <h3 className="comment-title">
                          {comment.title || `Comment #${index + 1}`}
                        </h3>
                        <p className="comment-content">
                          {comment.content || comment.text || 'No content'}
                        </p>
                        <div className="comment-meta">
                          {comment.isActive === 1 && (
                            <span className="badge active-badge">Active</span>
                          )}
                          <button
                            onClick={() => approveCommentss(comment.id)}
                            disabled={comment.isApproved === 1}
                            style={{
                              padding: '12px 25px',
                              marginTop: '10px',
                              fontSize: '16px',
                              fontWeight: 'bold',
                              border: 'none',
                              borderRadius: '8px',
                              color: 'white',
                              backgroundColor: getButtonColor(comment.isApproved),
                              cursor: comment.isApproved === 1 ? 'not-allowed' : 'pointer'
                            }}
                          >
                            {getButtonText(comment.isApproved)}
                          </button>
                          <button onClick={fetchComments} style={{ marginTop: '20px' }}>
                            Refresh Comments
                          </button>

                          {comment.email && (
                            <span className="email">📧 {comment.email}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'reports' && (
              <div className="p-6 max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Reports & Analytics</h1>

                {/* Report Section - This will be captured in PDF */}
                <div ref={reportRef} className="bg-white rounded-3xl shadow p-10">
                  <div className="text-center mb-10">
                    <h2 className="text-4xl font-bold text-purple-700">Monthly Report</h2>
                    <p className="text-2xl text-gray-600 mt-2">April 2026</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Monthly Report Card */}
                    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-3xl">
                      <h3 className="text-2xl font-semibold mb-6">Monthly Report</h3>
                      <div className="space-y-5 text-lg">
                        <div className="flex justify-between border-b pb-3">
                          <span className="text-gray-600">Total Events</span>
                          <span className="font-bold">{commentss.length}</span>
                        </div>
                        <div className="flex justify-between border-b pb-3">
                          <span className="text-gray-600">Total Comments</span>
                          <span className="font-bold">7</span>
                        </div>
                        <div className="flex justify-between border-b pb-3">
                          <span className="text-gray-600">Approved Events</span>
                          <span className="font-bold text-green-600">
                            {commentss.filter(e => e.isApproved).length}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Event Statistics Card */}
                    <div className="bg-white border p-8 rounded-3xl">
                      <h3 className="text-2xl font-semibold mb-6">Event Statistics</h3>
                      <div className="space-y-5 text-lg">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pending Events</span>
                          <span className="font-bold text-orange-600">
                            {commentss.filter(e => !e.isApproved).length}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pending Comments</span>
                          <span className="font-bold"> {comments.filter(e => !e.isApproved).length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">New Events (Last 30 Days)</span>
                          <span className="font-bold">1</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 text-center text-sm text-gray-500">
                    Generated on: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                </div>

                {/* Download Buttons */}
                <div className="flex flex-wrap gap-4 mt-10">
                  <button
                    onClick={downloadPDF}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-3 hover:shadow-lg transition-all"
                  >
                    📄 Download Monthly PDF Report
                  </button>

                  <button
                    onClick={exportToExcel}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-3 hover:shadow-lg transition-all"
                  >
                    📊 Export Data to Excel
                  </button>
                </div>
              </div>
            )}
            {/* ===================== VIEW EVENT MODAL ===================== */}
            {showViewModal && selectedEvent && (
              <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">

                  {/* Header */}
                  <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-6 text-white flex justify-between items-center">
                    <div>
                      <h2 className="text-2xl font-bold">Event Details</h2>
                      <p className="text-violet-100 text-sm mt-1">ID: #{selectedEvent.id}</p>
                    </div>
                    <button
                      onClick={() => setShowViewModal(false)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white/20 rounded-full transition-all text-2xl"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-8 space-y-7">

                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-500 text-sm font-medium">NAME</p>
                        <p className="text-2xl font-semibold text-gray-900">{selectedEvent.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-500 text-sm font-medium">CREATED ON</p>
                        <p className="font-medium text-gray-700">{selectedEvent.createdOn}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm font-medium mb-1">TITLE</p>
                      <p className="text-xl font-semibold text-gray-800 bg-gray-50 px-4 py-3 rounded-2xl">
                        {selectedEvent.title}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm font-medium mb-2">DESCRIPTION</p>
                      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-gray-700 leading-relaxed min-h-[100px]">
                        {selectedEvent.content}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-gray-500 text-sm font-medium">PHONE</p>
                        <p className="text-lg font-medium mt-1">{selectedEvent.phoneNo}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm font-medium">EMAIL</p>
                        <p className="text-lg font-medium text-blue-600 mt-1 break-all">
                          {selectedEvent.email}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Footer */}
                  <div className="bg-gray-50 px-8 py-5 border-t flex justify-end">
                    <button
                      onClick={() => setShowViewModal(false)}
                      className="bg-gray-800 hover:bg-gray-900 text-white px-10 py-3 rounded-2xl font-semibold transition-all duration-200"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="settings-section">
                <h2>Settings</h2>
                <div className="settings-grid">
                  <div className="settings-card">
                    <h3>Profile Settings</h3>
                    <div className="settings-form">
                      <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" defaultValue="John Doe" />
                      </div>
                      <div className="form-group">
                        <label>Email</label>
                        <input type="email" defaultValue="john@example.com" />
                      </div>
                      <div className="form-group">
                        <label>Role</label>
                        <input type="text" defaultValue="Event Manager" />
                      </div>
                      <button className="save-settings-btn">Save Changes</button>
                    </div>
                  </div>

                  <div className="settings-card">
                    <h3>Notification Settings</h3>
                    <div className="settings-options">
                      <label className="checkbox-label">
                        <input type="checkbox" defaultChecked />
                        Email notifications for new events
                      </label>
                      <label className="checkbox-label">
                        <input type="checkbox" defaultChecked />
                        Push notifications for approvals
                      </label>
                      <label className="checkbox-label">
                        <input type="checkbox" />
                        Weekly report summary
                      </label>
                      <label className="checkbox-label">
                        <input type="checkbox" defaultChecked />
                        Comment moderation alerts
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddEvent && (
        <div className="modal-overlay" onClick={() => setShowAddEvent(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Event</h3>
              <button className="modal-close" onClick={() => setShowAddEvent(false)}>×</button>
            </div>
            <form onSubmit={handleAddEvent}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    value={newEvent.name}
                    onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Capacity</label>
                  <textarea
                    rows="4"
                    value={newEvent.capacity}
                    onChange={(e) => setNewEvent({ ...newEvent, capacity: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Content</label>
                  <textarea
                    rows="4"
                    value={newEvent.content}
                    onChange={(e) => setNewEvent({ ...newEvent, content: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={newEvent.phoneNo}
                    onChange={(e) => setNewEvent({ ...newEvent, phoneNo: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={newEvent.email}
                    onChange={(e) => setNewEvent({ ...newEvent, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowAddEvent(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" onClick={handleAddEvent}>
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
const tableHeader = {
  padding: '16px 12px',
  textAlign: 'left',
  fontWeight: '600',
  color: '#333',
  borderBottom: '2px solid #ddd'
};

const tableCell = {
  padding: '14px 12px',
  color: '#444',
  fontSize: '15px'
};
export default Dashboard;