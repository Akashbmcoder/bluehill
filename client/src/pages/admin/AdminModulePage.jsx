import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import adminModules from '../../config/adminModules';
import { adminApi } from '../../api/adminApi';

function buildInitialForm(fields = []) {
  return fields.reduce((acc, field) => {
    acc[field.name] = field.type === 'boolean' ? false : '';
    return acc;
  }, {});
}

function coercePayload(form, fields = []) {
  return fields.reduce((payload, field) => {
    const rawValue = form[field.name];

    if (field.type === 'boolean') {
      payload[field.name] = Boolean(rawValue);
      return payload;
    }

    if (rawValue === '' || rawValue === null || rawValue === undefined) {
      return payload;
    }

    if (field.type === 'array') {
      payload[field.name] = String(rawValue)
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
      return payload;
    }

    if (field.type === 'number') {
      payload[field.name] = Number(rawValue);
      return payload;
    }

    if (field.type === 'date') {
      payload[field.name] = new Date(rawValue).toISOString();
      return payload;
    }

    payload[field.name] = rawValue;
    return payload;
  }, {});
}

function displayLabel(item) {
  return item.title || item.name || item.studentName || item.parentName || item.email || item._id;
}

function AdminModulePage() {
  const { module } = useParams();
  const config = adminModules[module];

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState({});

  const initialForm = useMemo(() => buildInitialForm(config?.fields), [config]);

  const loadItems = async () => {
    if (!config) {
      return;
    }

    setLoading(true);
    try {
      const response = await adminApi.list(config.endpoint, { limit: 100 });
      setItems(response.data.data || []);
    } catch (error) {
      setItems([]);
      setMessage(error.response?.data?.message || 'Unable to load module data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setForm(initialForm);
    setEditingId('');
    setMessage('');
    loadItems();
  }, [module, config]);

  if (!config) {
    return <p className="text-sm text-danger">Unknown module: {module}</p>;
  }

  const onFieldChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      const payload = coercePayload(form, config.fields);

      if (editingId) {
        await adminApi.update(config.endpoint, editingId, payload);
        setMessage('Record updated successfully.');
      } else {
        await adminApi.create(config.endpoint, payload);
        setMessage('Record created successfully.');
      }

      setForm(initialForm);
      setEditingId('');
      await loadItems();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to save this record.');
    } finally {
      setSubmitting(false);
    }
  };

  const onEdit = (item) => {
    const nextForm = (config.fields || []).reduce((acc, field) => {
      let value = item[field.name];

      if (field.type === 'array') {
        value = Array.isArray(value) ? value.join(', ') : '';
      }

      if (field.type === 'date') {
        value = value ? new Date(value).toISOString().slice(0, 10) : '';
      }

      if (field.type === 'boolean') {
        value = Boolean(value);
      }

      acc[field.name] = value ?? '';
      return acc;
    }, {});

    setEditingId(item._id);
    setForm(nextForm);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onDelete = async (itemId) => {
    const confirmed = window.confirm('Delete this record? This action cannot be undone.');
    if (!confirmed) {
      return;
    }

    try {
      await adminApi.remove(config.endpoint, itemId);
      setMessage('Record deleted successfully.');
      await loadItems();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-3xl font-bold text-ink">Manage {config.title}</h1>
      </header>

      {!config.readOnly ? (
        <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 shadow-soft">
          <h2 className="font-heading text-2xl font-bold text-ink">
            {editingId ? 'Edit Record' : 'Add New Record'}
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {(config.fields || []).map((field) => {
              const commonClass = 'w-full rounded-xl border border-slate-200 px-4 py-3';

              if (field.type === 'textarea') {
                return (
                  <textarea
                    key={field.name}
                    className="md:col-span-2 rounded-xl border border-slate-200 px-4 py-3"
                    rows="4"
                    required={field.required}
                    placeholder={field.label}
                    value={form[field.name] ?? ''}
                    onChange={(event) => onFieldChange(field.name, event.target.value)}
                  />
                );
              }

              if (field.type === 'select') {
                return (
                  <select
                    key={field.name}
                    className={commonClass}
                    required={field.required}
                    value={form[field.name] ?? ''}
                    onChange={(event) => onFieldChange(field.name, event.target.value)}
                  >
                    <option value="">Select {field.label}</option>
                    {(field.options || []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                );
              }

              if (field.type === 'boolean') {
                return (
                  <label key={field.name} className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={Boolean(form[field.name])}
                      onChange={(event) => onFieldChange(field.name, event.target.checked)}
                    />
                    <span className="text-sm font-medium text-slate-700">{field.label}</span>
                  </label>
                );
              }

              if (field.type === 'array') {
                return (
                  <input
                    key={field.name}
                    className={commonClass}
                    placeholder={field.label}
                    value={form[field.name] ?? ''}
                    onChange={(event) => onFieldChange(field.name, event.target.value)}
                  />
                );
              }

              return (
                <input
                  key={field.name}
                  type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                  className={commonClass}
                  required={field.required}
                  placeholder={field.label}
                  value={form[field.name] ?? ''}
                  onChange={(event) => onFieldChange(field.name, event.target.value)}
                />
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : editingId ? 'Update' : 'Create'}
            </button>
            {editingId ? (
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setEditingId('');
                  setForm(initialForm);
                }}
              >
                Cancel Edit
              </button>
            ) : null}
          </div>

          {message ? <p className="mt-3 text-sm text-primary">{message}</p> : null}
        </form>
      ) : (
        <div className="rounded-2xl bg-white p-5 text-sm text-slate-600 shadow-soft">
          This module is read-only. Use actions in the list to update or delete records.
        </div>
      )}

      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="font-heading text-2xl font-bold">Records</h2>
        {loading ? <p className="mt-3 text-sm text-slate-500">Loading records...</p> : null}

        <div className="mt-4 grid gap-4">
          {items.map((item) => (
            <article key={item._id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-ink">{displayLabel(item)}</h3>
                  <p className="mt-2 text-xs text-slate-500">ID: {item._id}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" className="btn-outline" onClick={() => onEdit(item)}>
                    Edit
                  </button>
                  <button type="button" className="rounded-xl bg-danger px-4 py-2 text-sm font-semibold text-white" onClick={() => onDelete(item._id)}>
                    Delete
                  </button>
                </div>
              </div>

              <pre className="mt-3 overflow-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                {JSON.stringify(item, null, 2)}
              </pre>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminModulePage;
