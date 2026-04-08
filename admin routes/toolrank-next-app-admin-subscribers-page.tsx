export default function SubscribersPage() {
  const subscribers = ['alex@example.com', 'maria@example.com', 'sam@example.com'];
  return (
    <section className="panel">
      <h1>Newsletter Subscribers</h1>
      <div className="table-wrap"><table><thead><tr><th>Email</th><th>Status</th></tr></thead><tbody>{subscribers.map(email => <tr key={email}><td>{email}</td><td>Active</td></tr>)}</tbody></table></div>
    </section>
  );
}
