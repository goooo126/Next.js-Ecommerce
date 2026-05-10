'use client';
import { useSearchParams } from 'next/navigation';
import LoginForm from '@/components/LoginForm';
import RegisterForm from '@/components/RegisterForm';

export default function LoginPage() {
  const searchParams = useSearchParams();
  const registered = searchParams.get('registered');

  return (
    <div className="flex items-center justify-center min-h-screen">
      {registered && (
        <p className="text-green-600 text-sm bg-green-50 p-2 rounded mb-4">
          Account created successfully! Please log in.
        </p>
      )}
      <RegisterForm />
    </div>
  );
}