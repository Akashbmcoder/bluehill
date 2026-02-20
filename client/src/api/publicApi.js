import { publicClient } from './client';

export const publicApi = {
  getHome: () => publicClient.get('/home'),
  getPrograms: () => publicClient.get('/programs'),
  getProgram: (slug) => publicClient.get(`/programs/${slug}`),
  getBlogs: (params = {}) => publicClient.get('/blogs', { params }),
  getBlog: (slug) => publicClient.get(`/blogs/${slug}`),
  getEvents: () => publicClient.get('/events'),
  getGallery: () => publicClient.get('/gallery'),
  getFaculty: () => publicClient.get('/faculty'),
  getNotices: () => publicClient.get('/notices'),
  getTestimonials: () => publicClient.get('/testimonials'),
  postContactInquiry: (payload) => publicClient.post('/inquiries/contact', payload),
  postAdmissionInquiry: (payload) => publicClient.post('/inquiries/admission', payload)
};
