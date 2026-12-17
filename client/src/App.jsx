import { useCallback, useEffect, useState } from 'react';
import * as api from './api/applications.js';
import { STATUSES } from './constants.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';
import StatsBar from './components/StatsBar.jsx';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});
  const [filters, setFilters] = useState({ status: '', search: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0); // bump to reload after a change

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    // Abort stale requests so fast typing cannot show old results.
    const controller = new AbortController();
    Promise.all([
      api.listApplications(filters, controller.signal),
      api.getStats(controller.signal),
    ])
      .then(([list, counts]) => {
        setApplications(list);
        setStats(counts);
        setError('');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [filters, version]);

  async function handleSave(data) {
    if (editing) await api.updateApplication(editing._id, data);
    else await api.createApplication(data);
    setEditing(null);
    reload();
  }

  async function runAction(action) {
    try {
      await action();
      reload();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleStatusChange(application, status) {
    runAction(() => api.updateApplication(application._id, { ...application, status }));
  }

  function handleDelete(application) {
    if (!window.confirm(`Delete the ${application.company} application?`)) return;
    if (editing?._id === application._id) setEditing(null);
    runAction(() => api.deleteApplication(application._id));
  }

  const setFilter = (name) => (event) =>
    setFilters((current) => ({ ...current, [name]: event.target.value }));

  return (
    <main>
      <header>
        <h1>Internship Tracker</h1>
        <p>Keep every application, status and deadline in one place.</p>
      </header>

      <StatsBar stats={stats} />
      {error && <p className="error" role="alert">{error}</p>}

      {/* key resets the form when switching between add and edit */}
      <ApplicationForm
        key={editing?._id ?? 'new'}
        initial={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      <section className="filters">
        <input
          type="search"
          placeholder="Search company or role"
          aria-label="Search"
          value={filters.search}
          onChange={setFilter('search')}
        />
        <select aria-label="Filter by status" value={filters.status} onChange={setFilter('status')}>
          <option value="">All statuses</option>
          {STATUSES.map((status) => <option key={status}>{status}</option>)}
        </select>
      </section>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <ApplicationList
          applications={applications}
          onEdit={setEditing}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </main>
  );
}
