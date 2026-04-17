export const apiRoutes = {
  "/api/register": {
    POST: async (req) => {
      const form = await req.formData();
      const username = String(form.get("username") ?? "").trim();

      if (!username) {
        return Response.redirect("/register?error=username_required", 302);
      }

      // TODO: read email, password, confirmPassword, avatar fields.
      // TODO: later steps will validate and create the user.

      return Response.redirect("/register?success=step1", 302);
    },
  },
};
