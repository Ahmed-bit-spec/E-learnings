"use client"
import { useClerk, useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function SignOutButton() {

  const [userInput, setUserInput] = useState('');
  
  const { signOut } = useClerk();

  const router = useRouter();

  const {user} = useUser();

  useEffect( () => {
       if(user){

        router.push('/dashboard')
       }else{

        router.push('/courses')
       }

  }, [user])

  return (
    <button onClick={() => signOut({ redirectUrl: '/' })}>
      Sign out
    </button>
  );
}