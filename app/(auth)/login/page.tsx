  'use client'
import React from 'react'
import { useEffect, useState } from "react";

import { Session } from "@supabase/supabase-js";
import TaskPage, { supabase } from '@/app/task/page';
import LoginPage from '@/components/Login';

const page = () => {

     const [session, setSession] = useState<Session | null>(null);

  const fetchSession = async () => {
    const { data } = await supabase.auth.getSession();
    setSession(data.session);
  };

  useEffect(() => {
    fetchSession();

    // Listen to auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // Cleanup subscription on unmount
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
     <>
          {session ? (
        <>
          <TaskPage />
          <div className='  max-w-[900px] m-auto mt-4 mb-2'>
          <button className='border-2 h-8 w-21 text-sm cursor-pointer bg-black text-white rounded-sm'  onClick={logout}>Logout</button>
          </div>
        </>
      ) : (
        <LoginPage />
      )}
      </>
  )
}

export default page