import { STATUSES } from '../constants.js';

export default function StatsBar({ stats }) {
  return (
    <ul className="stats">
      {STATUSES.map((status) => (
        <li key={status}>
          <strong>{stats[status] ?? 0}</strong>
          <span>{status}</span>
        </li>
      ))}
    </ul>
  );
}
