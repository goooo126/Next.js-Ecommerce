import { NextResponse } from 'next/server';
import { RegisterFormData, UserProfile } from '@/types/auth';

const FIREBASE_API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

async function createFirebaseUser(
  email: string,
  password: string,
  name: string,
) {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password,
        displayName: name,
        returnSecureToken: true,
      }),
    },
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error?.message || 'Registration failed');
  }

  return res.json(); // returns { localId, idToken, email, ... }
}

async function saveUserToFirestore(uid: string, userProfile: UserProfile) {
  const res = await fetch(
    `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/users/${uid}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          uid: { stringValue: userProfile.uid },
          name: { stringValue: userProfile.name },
          email: { stringValue: userProfile.email },
          createdAt: { stringValue: userProfile.createdAt },
        },
      }),
    },
  );

  if (!res.ok) throw new Error('Failed to save user profile');
  return res.json();
}

export async function POST(request: Request) {
  try {
    const { name, email, password }: RegisterFormData = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 },
      );
    }

    // Create user via Firebase Auth REST API
    const firebaseUser = await createFirebaseUser(email, password, name);

    // Save profile to Firestore via REST API
    const userProfile: UserProfile = {
      uid: firebaseUser.localId,
      name,
      email,
      createdAt: new Date().toISOString(),
    };

    await saveUserToFirestore(firebaseUser.localId, userProfile);

    return NextResponse.json(
      { message: 'User registered successfully', uid: firebaseUser.localId },
      { status: 201 },
    );
  } catch (error: any) {
    if (error.message === 'EMAIL_EXISTS') {
      return NextResponse.json(
        { error: 'Email is already in use' },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { error: error.message || 'Registration failed' },
      { status: 500 },
    );
  }
}
