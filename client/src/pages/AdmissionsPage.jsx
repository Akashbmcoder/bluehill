import { useEffect, useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_IMAGES, FALLBACK_PROGRAMS } from '../config/fallbackContent';

const initialState = {
  studentName: '',
  parentName: '',
  email: '',
  phone: '',
  program: '',
  grade: '',
  address: '',
  message: ''
};

function AdmissionsPage() {
  const [programs, setPrograms] = useState([]);
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    publicApi
      .getPrograms()
      .then((response) => {
        const apiPrograms = response.data?.data || [];
        setPrograms(apiPrograms.length ? apiPrograms : FALLBACK_PROGRAMS);
      })
      .catch(() => setPrograms(FALLBACK_PROGRAMS));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      await publicApi.postAdmissionInquiry(form);
      setMessage('Your admission request has been submitted successfully.');
      setForm(initialState);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to submit admission request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo title="Admissions" description="Apply to Bluehill International School and begin your child’s future-ready learning journey." />
      <PageHero
        title="Admissions"
        subtitle="Submit your application and our admissions counselors will connect with you for the next steps."
        backgroundImage={FALLBACK_IMAGES.campus}
      />

      <section className="section-shell mt-14 pb-4">
        <form onSubmit={handleSubmit} className="surface-card grid gap-4 p-8 md:grid-cols-2">
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            placeholder="Student Name"
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            name="parentName"
            value={form.parentName}
            onChange={handleChange}
            placeholder="Parent Name"
            required
          />
          <input
            type="email"
            className="rounded-xl border border-slate-200 px-4 py-3"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            required
          />
          <select
            className="rounded-xl border border-slate-200 px-4 py-3"
            name="program"
            value={form.program}
            onChange={handleChange}
            required
          >
            <option value="">Select Program</option>
            {programs.map((program) => (
              <option key={program._id} value={program.title}>
                {program.title}
              </option>
            ))}
          </select>
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            name="grade"
            value={form.grade}
            onChange={handleChange}
            placeholder="Grade Applying For"
          />
          <textarea
            className="rounded-xl border border-slate-200 px-4 py-3 md:col-span-2"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            rows="2"
          />
          <textarea
            className="rounded-xl border border-slate-200 px-4 py-3 md:col-span-2"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Additional Information"
            rows="4"
          />

          <button type="submit" className="btn-primary md:col-span-2" data-magnetic disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Admission Request'}
          </button>

          {message ? <p className="text-sm text-primary md:col-span-2">{message}</p> : null}
        </form>
      </section>
    </>
  );
}

export default AdmissionsPage;
