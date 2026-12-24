import React from 'react';
import { auth } from "@/auth";
import { redirect } from "next/navigation";
const AdminPage = async () => {
     const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }
  console.warn('Admin page rendered');
  return <div>AdminPage</div>;
};
export default AdminPage;