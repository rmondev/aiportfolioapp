"use client";
import React, { useState, useEffect } from "react";
import { UserAuth } from "@/lib/AuthContext";
import GoogleButton from "react-google-button";
// Move this component out of /public and into /components:
import PageLoadAnimation from "@/public/components/PageLoadAnimation";

export default function Home() {
  const { user, googleSignIn, logOut, loading } = UserAuth();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(mq.matches);
    const handler = (e) => setIsDarkMode(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleClick = async () => {
    try {
      if (user) {
        await logOut();
      } else {
        await googleSignIn();
      }
    } catch (error) {
      console.error("Auth error:", error?.code ?? "", error?.message ?? error);
      alert(`Auth error: ${error?.code ?? "unknown"}`);
    }
  };

  if (loading) {
    return (
      <main className="flex items-center justify-center min-h-[60vh]">
        <PageLoadAnimation isDarkMode={isDarkMode} />
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center gap-6 p-8">
      {user ? (
        <>
          <div className="text-3xl font-semibold">Logged In</div>
          <div className="text-base opacity-70">{user.email}</div>
          <GoogleButton label="Log Out" onClick={handleClick} />
        </>
      ) : (
        <>
          <div className="text-3xl font-semibold">Home</div>
          <GoogleButton
            label="Sign in with Google"
            onClick={handleClick}
          />
        </>
      )}
    </main>
  );
}
