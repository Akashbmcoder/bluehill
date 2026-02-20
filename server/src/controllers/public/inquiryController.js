const asyncHandler = require('../../utils/asyncHandler');
const ApiError = require('../../utils/apiError');
const Inquiry = require('../../models/Inquiry');
const Admission = require('../../models/Admission');

const submitContactInquiry = asyncHandler(async (req, res) => {
  const { name, email, message, phone, program } = req.body;

  if (!name || !email || !message) {
    throw new ApiError(400, 'Name, email and message are required');
  }

  const inquiry = await Inquiry.create({
    type: 'contact',
    name,
    email,
    message,
    phone,
    program
  });

  res.status(201).json({ success: true, data: inquiry, message: 'Message received successfully' });
});

const submitAdmissionInquiry = asyncHandler(async (req, res) => {
  const { studentName, parentName, email, phone, program, grade, address, message } = req.body;

  if (!studentName || !parentName || !email || !phone || !program) {
    throw new ApiError(400, 'Required admission details are missing');
  }

  const [admission] = await Promise.all([
    Admission.create({ studentName, parentName, email, phone, program, grade, address, message }),
    Inquiry.create({
      type: 'admission',
      name: parentName,
      email,
      phone,
      program,
      message: message || `Admission request for ${studentName}`
    })
  ]);

  res.status(201).json({
    success: true,
    data: admission,
    message: 'Admission inquiry submitted successfully'
  });
});

module.exports = {
  submitContactInquiry,
  submitAdmissionInquiry
};
