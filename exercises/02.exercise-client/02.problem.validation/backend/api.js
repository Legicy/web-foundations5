import { getUserByUsername } from "./db.js";

export const apiRoutes = {
  "/api/register": {
    POST: async (req) => {
      const form = await req.formData();
      const username = String(form.get("username") ?? "").trim();
      const email = String(form.get("email") ?? "").trim();
      const password = String(form.get("password") ?? "");
      const confirmPassword = String(form.get("confirmPassword") ?? "");

      if (!username || !email || !password || !confirmPassword) {
        return Response.redirect("/register?error=missing_fields", 302);
      }
      if (password !== confirmPassword) {
        return Response.redirect("/register?error=password_mismatch", 302);
      }

      // TODO: if getUserByUsername(username) exists, redirect with username_taken
      void getUserByUsername;

      return Response.redirect("/register?success=step2", 302);
    },
  },
};
