import axios from 'axios';

const API_URL = 'https://localhost:44391/api'; // Change this to your API URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all pending comments
export const getPendingComments = async () => {
  try {
    const response = await api.get('/Comment/pending');
    return response.data;
  } catch (error) {
    console.error('Error fetching pending comments:', error);
    throw error;
  }
};

// Get all approved comments
export const getApprovedComments = async () => {
  try {
    const response = await api.get('/comments/approved');
    return response.data;
  } catch (error) {
    console.error('Error fetching approved comments:', error);
    throw error;
  }
};

// Approve a single comment
export const approveComment = async (id) => {
  try {
    const response = await api.post(`/comments/approve/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error approving comment:', error);
    throw error;
  }
};

// Reject/Delete a comment
export const rejectComment = async (id) => {
  try {
    const response = await api.delete(`/comments/reject/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error rejecting comment:', error);
    throw error;
  }
};

// Bulk approve comments
export const bulkApproveComments = async (commentIds) => {
  try {
    const response = await api.post('/comments/bulk-approve', commentIds);
    return response.data;
  } catch (error) {
    console.error('Error bulk approving comments:', error);
    throw error;
  }
};

// Add a new comment
export const addComment = async (comment) => {
  try {
    const response = await api.post('/comments', comment);
    return response.data;
  } catch (error) {
    console.error('Error adding comment:', error);
    throw error;
  }
};

export default api;