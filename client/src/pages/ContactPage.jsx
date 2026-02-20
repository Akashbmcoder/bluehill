import { useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { SITE } from '../config/site';
import { FALLBACK_IMAGES } from '../config/fallbackContent';

const contactInitial = {
  name: '',
  email: '',
  phone: '',
  program: '',
  message: ''
};

const quickAdmissionInitial = {
  studentName: '',
  parentName: '',
  email: '',
  phone: '',
  program: ''
};

function ContactPage() {
  const [contactForm, setContactForm] = useState(contactInitial);
  const [admissionForm, setAdmissionForm] = useState(quickAdmissionInitial);
  const [contactMessage, setContactMessage] = useState('');
  const [admissionMessage, setAdmissionMessage] = useState('');

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setContactMessage('');
    try {
      await publicApi.postContactInquiry(contactForm);
      setContactMessage('Thank you. Our team will respond shortly.');
      setContactForm(contactInitial);
    } catch (error) {
      setContactMessage(error.response?.data?.message || 'Failed to submit contact form.');
    }
  };

  const handleAdmissionSubmit = async (event) => {
    event.preventDefault();
    setAdmissionMessage('');
    try {
      await publicApi.postAdmissionInquiry(admissionForm);
      setAdmissionMessage('Admission inquiry submitted successfully.');
      setAdmissionForm(quickAdmissionInitial);
    } catch (error) {
      setAdmissionMessage(error.response?.data?.message || 'Failed to submit admission inquiry.');
    }
  };

  return (
    <>
      <Seo title="Contact Us" description="Contact Bluehill International School admissions and support team." />
      <PageHero
        title="Contact Us"
        subtitle="Connect with our admissions and support team. We are here to help with your queries."
        backgroundImage={FALLBACK_IMAGES.campus}
      />

      <section className="section-shell mt-14 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <article className="surface-card p-7">
            <h2 className="font-heading text-2xl font-bold">School Contact Details</h2>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p>{SITE.contact.address}</p>
              <p>{SITE.contact.phone}</p>
              <p>{SITE.contact.email}</p>
            </div>
          </article>

          <article className="surface-card overflow-hidden">
            <iframe
              title="Bluehill School Map"
              src="https://www.google.com/maps?q=New+York+Public+Library&output=embed"
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </article>

          <form onSubmit={handleContactSubmit} className="surface-card grid gap-4 p-7 md:grid-cols-2">
            <h2 className="font-heading text-2xl font-bold md:col-span-2">General Contact Form</h2>
            <input
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Full Name"
              value={contactForm.name}
              onChange={(event) => setContactForm((prev) => ({ ...prev, name: event.target.value }))}
              required
            />
            <input
              type="email"
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Email"
              value={contactForm.email}
              onChange={(event) => setContactForm((prev) => ({ ...prev, email: event.target.value }))}
              required
            />
            <input
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Phone"
              value={contactForm.phone}
              onChange={(event) => setContactForm((prev) => ({ ...prev, phone: event.target.value }))}
            />
            <input
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Program of Interest"
              value={contactForm.program}
              onChange={(event) => setContactForm((prev) => ({ ...prev, program: event.target.value }))}
            />
            <textarea
              className="rounded-xl border border-slate-200 px-4 py-3 md:col-span-2"
              placeholder="Message"
              rows="4"
              value={contactForm.message}
              onChange={(event) => setContactForm((prev) => ({ ...prev, message: event.target.value }))}
              required
            />
            <button className="btn-primary md:col-span-2" data-magnetic type="submit">
              Send Message
            </button>
            {contactMessage ? <p className="text-sm text-primary md:col-span-2">{contactMessage}</p> : null}
          </form>
        </div>

        <div>
          <form onSubmit={handleAdmissionSubmit} className="surface-card sticky top-28 grid gap-4 p-7">
            <h2 className="font-heading text-2xl font-bold">Admission Inquiry Form</h2>
            <input
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Student Name"
              value={admissionForm.studentName}
              onChange={(event) => setAdmissionForm((prev) => ({ ...prev, studentName: event.target.value }))}
              required
            />
            <input
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Parent Name"
              value={admissionForm.parentName}
              onChange={(event) => setAdmissionForm((prev) => ({ ...prev, parentName: event.target.value }))}
              required
            />
            <input
              type="email"
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Email"
              value={admissionForm.email}
              onChange={(event) => setAdmissionForm((prev) => ({ ...prev, email: event.target.value }))}
              required
            />
            <input
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Phone"
              value={admissionForm.phone}
              onChange={(event) => setAdmissionForm((prev) => ({ ...prev, phone: event.target.value }))}
              required
            />
            <input
              className="rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Program"
              value={admissionForm.program}
              onChange={(event) => setAdmissionForm((prev) => ({ ...prev, program: event.target.value }))}
              required
            />
            <button className="btn-accent" data-magnetic type="submit">
              Submit Inquiry
            </button>
            {admissionMessage ? <p className="text-sm text-primary">{admissionMessage}</p> : null}
          </form>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
