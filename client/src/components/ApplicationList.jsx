import { STATUSES } from '../constants.js';

export default function ApplicationList({ applications, onEdit, onDelete, onStatusChange }) {
  if (!applications.length) return <p>No applications found.</p>;

  return (
    <ul className="list">
      {applications.map((application) => (
        <li key={application._id} className="card">
          <div>
            <h3>{application.role}</h3>
            <p>{application.company}</p>
            <small>
              Applied {application.appliedOn}
              {application.deadline && ` · Deadline ${application.deadline}`}
            </small>
            {application.notes && <p className="notes">{application.notes}</p>}
          </div>
          <div className="actions">
            <select
              aria-label={`Status for ${application.company}`}
              value={application.status}
              onChange={(event) => onStatusChange(application, event.target.value)}
            >
              {STATUSES.map((status) => <option key={status}>{status}</option>)}
            </select>
            <button className="secondary" onClick={() => onEdit(application)}>Edit</button>
            <button className="danger" onClick={() => onDelete(application)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
