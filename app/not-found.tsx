import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem' }}>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/en/users">Return Home</Link>
    </div>
  );
}
