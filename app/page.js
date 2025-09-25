import Link from 'next/link';

export default function Home() {
  return (
    <div className="auth-container">
      <div className="auth-form">
        <h1 className="auth-title">Welcome to Contact Manager</h1>
        <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#666' }}>
          Manage your contacts with ease on any device
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href="/auth/login" className="btn btn-primary">
            Login
          </Link>
          <Link href="/auth/register" className="btn btn-secondary">
            Create Account
          </Link>
          <p>
            Developed by <a style={{textDecoration: "underline"}} href='mailto:bnlimon0@gmail.com'>Mahbub Hasan</a>
          </p>
        </div>
      </div>
    </div>
  );
}
