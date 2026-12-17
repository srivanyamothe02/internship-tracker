import { STATUSES } from '../constants.js';
function toDateString(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return ${date.getFullYear()}-${month}-${day};
}

// True if the deadline is today or in the next 3 days (local time).
function isDueSoon({ deadline, status }) {
  if (!deadline || status === 'Offer' || status === 'Rejected') return false;
  const today = new Date();
  const limit = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);
  return deadline >= toDateString(today) && deadline <= toDateString(limit);
}
export default function ApplicationList({ applications, onEdit, onDelete, onStatusChange }) {
  if (!applications.length) return <p>No applications found.</p>;

  return (
    <ul className="list">
      {applications.map((application) => (
        <li key={application._id} className={isDueSoon(application) ? 'card due-soon' : 'card'}>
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
