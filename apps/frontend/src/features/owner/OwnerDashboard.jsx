import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

export function OwnerDashboard() {
  const [data, setData] = useState({ store: null, summary: { total: 0, average: 0 }, recentRatings: [] });

  useEffect(() => {
    apiRequest('/api/stores/dashboard/owner').then(setData).catch(() => null);
  }, []);

  return (
    <section>
      <h2>Store Owner Dashboard</h2>
      <p>{data.store ? `Average rating: ${data.summary.average.toFixed(1)} from ${data.summary.total} ratings.` : 'No store is assigned to this owner yet.'}</p>
      <ul>
        {data.recentRatings.map((rating) => (
          <li key={rating.id}>{rating.user?.name}: {rating.rating}</li>
        ))}
      </ul>
    </section>
  );
}
