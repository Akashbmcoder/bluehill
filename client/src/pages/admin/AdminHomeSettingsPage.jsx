import { useEffect, useState } from 'react';
import { adminApi } from '../../api/adminApi';
import { resolveMediaUrl } from '../../utils/url';

const initialHero = {
  headline: '',
  subheadline: '',
  primaryCtaLabel: 'Apply for Admissions',
  primaryCtaLink: '/admissions',
  secondaryCtaLabel: 'Contact Us',
  secondaryCtaLink: '/contact',
  backgroundImage: ''
};

const initialAbout = {
  title: '',
  text: ''
};

const initialCta = {
  title: '',
  text: ''
};

function AdminHomeSettingsPage() {
  const [hero, setHero] = useState(initialHero);
  const [about, setAbout] = useState(initialAbout);
  const [cta, setCta] = useState(initialCta);
  const [status, setStatus] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    adminApi
      .getHomeSettings()
      .then((response) => {
        const data = response.data.data || {};
        setHero({ ...initialHero, ...(data['home.hero'] || {}) });
        setAbout({ ...initialAbout, ...(data['home.about'] || {}) });
        setCta({ ...initialCta, ...(data['home.cta'] || {}) });
      })
      .catch(() => {
        setStatus('Unable to load homepage settings.');
      });
  }, []);

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setUploading(true);
    setStatus('');

    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await adminApi.uploadImage(formData);
      const uploadedUrl = resolveMediaUrl(response.data.data.url);
      setHero((current) => ({ ...current, backgroundImage: uploadedUrl }));
      setStatus('Hero image uploaded. Save settings to publish.');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const saveSettings = async () => {
    setStatus('');
    try {
      await adminApi.updateHomeSettings({
        'home.hero': hero,
        'home.about': about,
        'home.cta': cta
      });
      setStatus('Homepage settings updated successfully.');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to save homepage settings.');
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-3xl font-bold text-ink">Homepage Settings</h1>
        <p className="mt-1 text-sm text-slate-600">Update hero content, about preview, and homepage CTA block.</p>
      </header>

      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-heading text-2xl font-bold">Hero Section</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <input
            className="rounded-xl border border-slate-200 px-4 py-3 md:col-span-2"
            value={hero.headline}
            onChange={(event) => setHero((current) => ({ ...current, headline: event.target.value }))}
            placeholder="Headline"
          />
          <textarea
            className="rounded-xl border border-slate-200 px-4 py-3 md:col-span-2"
            rows="3"
            value={hero.subheadline}
            onChange={(event) => setHero((current) => ({ ...current, subheadline: event.target.value }))}
            placeholder="Subheadline"
          />
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            value={hero.primaryCtaLabel}
            onChange={(event) => setHero((current) => ({ ...current, primaryCtaLabel: event.target.value }))}
            placeholder="Primary CTA Label"
          />
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            value={hero.primaryCtaLink}
            onChange={(event) => setHero((current) => ({ ...current, primaryCtaLink: event.target.value }))}
            placeholder="Primary CTA Link"
          />
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            value={hero.secondaryCtaLabel}
            onChange={(event) => setHero((current) => ({ ...current, secondaryCtaLabel: event.target.value }))}
            placeholder="Secondary CTA Label"
          />
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            value={hero.secondaryCtaLink}
            onChange={(event) => setHero((current) => ({ ...current, secondaryCtaLink: event.target.value }))}
            placeholder="Secondary CTA Link"
          />
          <input
            className="rounded-xl border border-slate-200 px-4 py-3 md:col-span-2"
            value={hero.backgroundImage}
            onChange={(event) => setHero((current) => ({ ...current, backgroundImage: event.target.value }))}
            placeholder="Hero Background Image URL"
          />
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700">Upload Hero Banner Image</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="mt-2" />
            {uploading ? <p className="mt-1 text-xs text-slate-500">Uploading image...</p> : null}
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-heading text-2xl font-bold">About Preview</h2>
        <div className="mt-4 grid gap-4">
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            value={about.title}
            onChange={(event) => setAbout((current) => ({ ...current, title: event.target.value }))}
            placeholder="About Title"
          />
          <textarea
            className="rounded-xl border border-slate-200 px-4 py-3"
            rows="3"
            value={about.text}
            onChange={(event) => setAbout((current) => ({ ...current, text: event.target.value }))}
            placeholder="About Text"
          />
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-heading text-2xl font-bold">Homepage CTA Banner</h2>
        <div className="mt-4 grid gap-4">
          <input
            className="rounded-xl border border-slate-200 px-4 py-3"
            value={cta.title}
            onChange={(event) => setCta((current) => ({ ...current, title: event.target.value }))}
            placeholder="CTA Title"
          />
          <textarea
            className="rounded-xl border border-slate-200 px-4 py-3"
            rows="3"
            value={cta.text}
            onChange={(event) => setCta((current) => ({ ...current, text: event.target.value }))}
            placeholder="CTA Text"
          />
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button type="button" className="btn-primary" onClick={saveSettings}>
          Save Homepage Settings
        </button>
        {status ? <p className="text-sm text-primary">{status}</p> : null}
      </div>
    </div>
  );
}

export default AdminHomeSettingsPage;
