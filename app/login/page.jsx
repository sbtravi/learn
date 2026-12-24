import React from 'react';
import { signIn } from "@/auth";
const LoginPage = async () => {
  console.warn('Login page rendered');
  return  <>
      <h1>Login</h1>

      <form
        action={async () => {
          "use server";

          await signIn("google", {
            redirectTo: "/admin"
          });
        }}
      >
        <button type="submit">
          Login with Google
        </button>
      </form>
    </>;
};
export default LoginPage;