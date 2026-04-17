import { createUser, getUserByUsername } from "./db.js";

export const apiRoutes = {
  "/api/register": {
    POST: async (req) => {
      const form = await req.formData();
      const username = String(form.get("username") ?? "").trim();
      const email = String(form.get("email") ?? "").trim();
      const password = String(form.get("password") ?? "");
      const confirmPassword = String(form.get("confirmPassword") ?? "");
      const avatar = form.get("avatar");
      const avatarUrl =
        avatar && avatar instanceof File && avatar.size > 0 ? `/uploads/${avatar.name}` : null;

      if (!username || !email || !password || !confirmPassword) {
        return Response.redirect("/register?error=missing_fields", 302);
      }
      if (password !== confirmPassword) {
        return Response.redirect("/register?error=password_mismatch", 302);
      }
      if (getUserByUsername(username)) {
        return Response.redirect("/register?error=username_taken", 302);
      }

      // TODO: hash password with Bun.password.hash(...)
      // TODO: call createUser(username, email, hash, avatarUrl)
      // TODO: redirect to "/"
      void createUser;
      void avatarUrl;

      return Response.redirect("/register?success=step3", 302);
    },
  },
};
