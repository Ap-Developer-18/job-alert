"use client";
import ApplicationsTable from "@/components/admin/application-table";
import LoginForm from "@/components/admin/login-form";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    fetch("/api/admin/applications")
      .then((r) => {
        if (r.ok) setIsLoggedIn(true);
        setChecking(false);
      })
      .catch(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginForm onSuccess={() => setIsLoggedIn(true)} />;
  }

  return <ApplicationsTable onLogout={() => setIsLoggedIn(false)} />;
}
