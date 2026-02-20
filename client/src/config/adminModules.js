const adminModules = {
  programs: {
    title: 'Programs',
    endpoint: '/programs',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      {
        name: 'level',
        label: 'Level',
        type: 'select',
        required: true,
        options: ['Pre Primary', 'Primary', 'Secondary', 'Senior Secondary', 'Extracurricular']
      },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'highlights', label: 'Highlights (comma separated)', type: 'array' },
      { name: 'heroImage', label: 'Hero Image URL', type: 'text' },
      { name: 'isFeatured', label: 'Featured', type: 'boolean' },
      { name: 'sortOrder', label: 'Sort Order', type: 'number' }
    ]
  },
  blogs: {
    title: 'Blogs',
    endpoint: '/blogs',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'excerpt', label: 'Excerpt', type: 'textarea', required: true },
      { name: 'content', label: 'Content (HTML/Text)', type: 'textarea', required: true },
      { name: 'coverImage', label: 'Cover Image URL', type: 'text' },
      { name: 'categories', label: 'Categories (comma separated)', type: 'array' },
      { name: 'tags', label: 'Tags (comma separated)', type: 'array' },
      { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published'] },
      { name: 'publishedAt', label: 'Publish Date', type: 'date' }
    ]
  },
  events: {
    title: 'Events',
    endpoint: '/events',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'location', label: 'Location', type: 'text', required: true },
      { name: 'startDate', label: 'Start Date', type: 'date', required: true },
      { name: 'endDate', label: 'End Date', type: 'date' },
      { name: 'heroImage', label: 'Hero Image URL', type: 'text' },
      { name: 'isFeatured', label: 'Featured', type: 'boolean' }
    ]
  },
  gallery: {
    title: 'Gallery',
    endpoint: '/gallery',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'imageUrl', label: 'Image URL', type: 'text', required: true },
      { name: 'altText', label: 'Alt Text', type: 'text' },
      { name: 'category', label: 'Category', type: 'text' }
    ]
  },
  faculty: {
    title: 'Faculty',
    endpoint: '/faculty',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'text', required: true },
      { name: 'bio', label: 'Bio', type: 'textarea' },
      { name: 'photo', label: 'Photo URL', type: 'text' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'phone', label: 'Phone', type: 'text' },
      { name: 'displayOrder', label: 'Display Order', type: 'number' }
    ]
  },
  testimonials: {
    title: 'Testimonials',
    endpoint: '/testimonials',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text', required: true },
      { name: 'message', label: 'Message', type: 'textarea', required: true },
      { name: 'rating', label: 'Rating', type: 'number' },
      { name: 'avatar', label: 'Avatar URL', type: 'text' },
      { name: 'isFeatured', label: 'Featured', type: 'boolean' }
    ]
  },
  notices: {
    title: 'Notices',
    endpoint: '/notices',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'body', label: 'Body', type: 'textarea', required: true },
      { name: 'category', label: 'Category', type: 'text' },
      { name: 'attachmentUrl', label: 'Attachment URL', type: 'text' },
      { name: 'isPinned', label: 'Pinned', type: 'boolean' },
      { name: 'expiresAt', label: 'Expires At', type: 'date' }
    ]
  },
  inquiries: {
    title: 'Contact Inquiries',
    endpoint: '/inquiries',
    readOnly: true,
    fields: []
  },
  admissions: {
    title: 'Admissions',
    endpoint: '/admissions',
    fields: [
      { name: 'studentName', label: 'Student Name', type: 'text', required: true },
      { name: 'parentName', label: 'Parent Name', type: 'text', required: true },
      { name: 'email', label: 'Email', type: 'text', required: true },
      { name: 'phone', label: 'Phone', type: 'text', required: true },
      { name: 'program', label: 'Program', type: 'text', required: true },
      { name: 'grade', label: 'Grade', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea' },
      { name: 'message', label: 'Message', type: 'textarea' },
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        options: ['pending', 'reviewing', 'accepted', 'rejected']
      }
    ]
  }
};

export default adminModules;
