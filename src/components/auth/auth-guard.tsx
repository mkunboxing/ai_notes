"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

type AuthGuardProps = {
  children: React.ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading) {
      // If not logged in and not on auth page, redirect to login
      if (!user && 
        !pathname.includes('/login') && 
        !pathname.includes('/signup') &&
        pathname !== '/') {
        router.push('/login');
      }
      
      // If logged in and on auth page, redirect to dashboard
      if (user && 
        (pathname.includes('/login') || 
        pathname.includes('/signup') || 
        pathname === '/')) {
        router.push('/dashboard');
      }
    }
  }, [user, isLoading, router, pathname]);

  // Show nothing while checking auth
  if (isLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return <>{children}</>;
} 