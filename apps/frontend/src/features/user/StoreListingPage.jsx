import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

export function StoreListingPage() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    apiRequest('/api/stores').then((response) => setStores(response.data || response)).catch(() => null);
  }, []);

  const filtered = stores.filter((store) => `${store.name} ${store.address}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <section>
      <h2>Store Listing</h2>
      <input placeholder="Search stores by name or address" value={search} onChange={(event) => setSearch(event.target.value)} />
      <table>
        <thead>
          <tr><th>Name</th><th>Address</th><th>Overall Rating</th><th>My Rating</th></tr>
        </thead>
        <tbody>
          {filtered.map((store) => (
            <tr key={store.id}><td>{store.name}</td><td>{store.address}</td><td>{Number(store.averageRating || 0).toFixed(1)}</td><td>{store.myRating || '-'}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
