import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

export function AdminStoresPage() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    apiRequest('/api/stores').then((response) => setStores(response.data || response)).catch(() => null);
  }, []);

  return (
    <section>
      <h2>Store Management</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Address</th><th>Rating</th></tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}><td>{store.name}</td><td>{store.email}</td><td>{store.address}</td><td>{store.averageRating?.toFixed?.(1) ?? 0}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
