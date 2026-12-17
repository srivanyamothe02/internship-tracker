import { useState } from 'react';
import { STATUSES } from '../constants.js';

function today() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset()); // local date, not UTC
  return now.toISOString().slice(0, 10);
}

const emptyForm = () => ({
  company: '', role: '', status: 'Applied', appliedOn: today(), deadline: '', notes: '',
});

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => initial ?? emptyForm());
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setErrors({});
    setMessage('');
    try {
      await onSave(form);
      if (!initial) setForm(emptyForm());
    } catch (err) {
      setErrors(err.fields ?? {});
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  }

  const field = (name, label, props = {}) => (
    <label>
      {label}
      <input name={name} value={form[name]} onChange={change} {...props} />
      {errors[name] && <small className="error">{errors[name]}</small>}
    </label>
  );

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{initial ? 'Edit application' : 'Add application'}</h2>
      {message && <p className="error wide" role="alert">{message}</p>}
      {field('company', 'Company', { required: true, maxLength: 100 })}
      {field('role', 'Role', { required: true, maxLength: 100 })}
      {field('appliedOn', 'Applied on', { type: 'date', required: true })}
      {field('deadline', 'Next deadline', { type: 'date' })}
      <label>
        Status
        <select name="status" value={form.status} onChange={change}>
          {STATUSES.map((status) => <option key={status}>{status}</option>)}
        </select>
      </label>
      <label className="wide">
        Notes
        <textarea name="notes" rows="2" maxLength={1000} value={form.notes} onChange={change} />
      </label>
      <div className="wide actions">
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
        {initial && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
