import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

export function AdminDashboard() {
  const [data, setData] = useState({ totals: { users: 0, stores: 0, ratings: 0 }, recentRatings: [] });

  useEffect(() => {
    apiRequest('/api/users/dashboard/admin').then(setData).catch(() => null);
  }, []);

  return (
    <section>
      <h2>Admin Dashboard</h2>
      <div className="cards">
        <article>Total Users: {data.totals.users}</article>
        <article>Total Stores: {data.totals.stores}</article>
        <article>Total Ratings: {data.totals.ratings}</article>
      </div>
      <div className="panel" style={{ marginTop: 24 }}>
        <h3>Recent Ratings</h3>
        <ul>
          {data.recentRatings.map((rating) => (
            <li key={rating.id}>{rating.user?.name} rated {rating.store?.name}: {rating.rating}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
