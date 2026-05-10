'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RegisterFormData } from '@/types/auth';
import { signIn } from 'next-auth/react';

export default function RegisterForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterFormData>({
    name: '',
    email: '',
    password: '',
  });
  const [googleLoading, setGoogleLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    try {
      await signIn('google', { callbackUrl: '/' });
    } catch {
      setError('Google sign in failed. Please try again.');
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }

      // Redirect to login after successful registration
      router.push('/login?registered=true');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-full max-w-md">
      <h1 className="text-2xl font-bold text-[#213a57]">Create Account</h1>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 p-2 rounded">{error}</p>
      )}

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        required
        className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#213a57]"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
        className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#213a57]"
      />
      <input
        type="password"
        name="password"
        placeholder="Password (min. 6 characters)"
        value={formData.password}
        onChange={handleChange}
        required
        className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#213a57]"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-[#213a57] hover:bg-[#e88122] text-white p-2 rounded-lg transition-colors duration-300 disabled:opacity-50">
        {loading ? 'Creating Account...' : 'Register'}
      </button>

      <p className="text-sm text-center">
        Already have an account?{' '}
        <a href="/login" className="text-[#e88122] hover:underline">
          Login
        </a>
      </p>
      <>
        <div className="flex items-center gap-2">
          <hr className="grow border-gray-300" />
          <span className="text-gray-400 text-sm">or</span>
          <hr className="grow border-gray-300" />
        </div>

        <button
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
          className="flex items-center justify-center gap-3 border border-gray-300 hover:bg-gray-50 text-gray-700 p-2 rounded-lg transition-colors duration-300 disabled:opacity-50">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="w-5 h-5">
            <path
              fill="#FFC107"
              d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
            />
            <path
              fill="#FF3D00"
              d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
            />
            <path
              fill="#1976D2"
              d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
            />
          </svg>
          {googleLoading ? 'Redirecting...' : 'Continue with Google'}
        </button>
      </>
    </form>
  );
}
