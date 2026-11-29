import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { getSessionUser, REMEMBER_EMAIL_COOKIE } from "@/lib/cms/auth";
import { safeAdminNext } from "@/lib/cms/session-cookie";
import { pageMetadata } from "@/lib/seo";
import {
  changePasswordAction,
  completeResetAction,
  requestResetAction
} from "@/app/admin/actions";
import { PasswordField } from "./password-field";
import "@/app/admin/admin.css";

export const metadata = pageMetadata({
  title: "Admin sign in",
  description: "Private CMS sign-in.",
  path: "/adminportal",
  noIndex: true
});

export const dynamic = "force-dynamic";

type View = "signin" | "change" | "forgot" | "reset";

function errorText(error?: string) {
  if (error === "invalid") return "That email or password is not right. Try again.";
  if (error === "rate") return "Too many tries. Wait a few minutes, then try again.";
  if (error === "mismatch") return "The new passwords do not match.";
  if (error === "weak") return "The new password must be at least 10 characters.";
  if (error === "reset") return "That reset code is not right, or it has expired. Ask for a new one.";
  if (error === "secret") return "Sign-in is not ready yet. ADMIN_SESSION_SECRET must be set on the server.";
  if (error === "storage") return "Sign-in could not finish because the content store rejected a write. Check that the Vercel Blob store is not paused or over quota.";
  if (error === "mail") return "Password reset email is not set up yet. Ask the site owner to set the email key.";
  return "";
}

export default async function AdminPortalPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string; next?: string; view?: string; email?: string; sent?: string }>;
}) {
  const q = await searchParams;
  const user = await getSessionUser();
  if (user) redirect("/admin/dashboard");
  const rememberedEmail = (await cookies()).get(REMEMBER_EMAIL_COOKIE)?.value || "";
  const view: View =
    q.view === "change" || q.view === "forgot" || q.view === "reset" ? q.view : "signin";
  const next = safeAdminNext(q.next);
  const email = q.email || rememberedEmail;
  const err = errorText(q.error);

  return (
    <div className="admin-login-wrap">
      <div className="admin-login">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <BrandLogo height={36} maxWidth={240} />
          </div>
          {view !== "signin" ? (
            <>
              <h1>
                {view === "change" && "Change password"}
                {view === "forgot" && "Forgot password"}
                {view === "reset" && "Set a new password"}
              </h1>
              <p className="admin-login-lead">
                {view === "change" && "Enter your current password, then choose a new one."}
                {view === "forgot" && "We’ll prepare a short reset code for your login."}
                {view === "reset" && "Enter the reset code, then choose a new password."}
              </p>
            </>
          ) : null}

          {err ? (
            <div className="flash error" role="alert">
              {err}
            </div>
          ) : null}
          {q.sent === "1" ? (
            <div className="flash" role="status">
              If that email is on the team, a reset code is ready for 20 minutes. Enter it below. You can also ask the other
              owner to set a new password in Team.
            </div>
          ) : null}

          {view === "signin" && (
            <form
              method="post"
              action="/adminportal/login"
              autoComplete="on"
              className="admin-login-form"
            >
              <input type="hidden" name="next" value={next} />
              <label htmlFor="admin-email">
                Email
                <input
                  id="admin-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="username"
                  defaultValue={email}
                />
              </label>
              <PasswordField
                id="admin-password"
                name="password"
                label="Password"
                autoComplete="current-password"
                minLength={8}
                forgotHref="/adminportal?view=forgot"
              />
              <label className="admin-login-remember">
                <input type="checkbox" name="remember" value="on" defaultChecked={Boolean(rememberedEmail)} />
                Remember email on this computer
              </label>
              <button className="btn" type="submit">
                Sign in
              </button>
            </form>
          )}

          {view === "change" && (
            <form action={changePasswordAction} className="admin-login-form">
              <label>
                Email
                <input type="email" name="email" required autoComplete="username" defaultValue={email} />
              </label>
              <PasswordField name="currentPassword" label="Current password" autoComplete="current-password" minLength={8} />
              <PasswordField
                name="newPassword"
                label="New password"
                autoComplete="new-password"
                minLength={10}
                hint="At least 10 characters."
              />
              <PasswordField
                name="confirmPassword"
                label="Type the new password again"
                autoComplete="new-password"
                minLength={10}
              />
              <button className="btn" type="submit">
                Save and sign in
              </button>
            </form>
          )}

          {view === "forgot" && (
            <form action={requestResetAction} className="admin-login-form">
              <label>
                Email
                <input type="email" name="email" required autoComplete="username" defaultValue={email} />
              </label>
              <button className="btn" type="submit">
                Send reset code
              </button>
            </form>
          )}

          {view === "reset" && (
            <form action={completeResetAction} className="admin-login-form">
              <label>
                Email
                <input type="email" name="email" required autoComplete="username" defaultValue={email} />
              </label>
              <label>
                Reset code
                <input name="code" required autoComplete="one-time-code" />
              </label>
              <PasswordField
                name="newPassword"
                label="New password"
                autoComplete="new-password"
                minLength={10}
                hint="At least 10 characters."
              />
              <PasswordField
                name="confirmPassword"
                label="Type the new password again"
                autoComplete="new-password"
                minLength={10}
              />
              <button className="btn" type="submit">
                Save and sign in
              </button>
            </form>
          )}

          <div className="admin-login-links">
            {view === "signin" ? (
              <>
                <Link href="/adminportal?view=forgot">Forgot password</Link>
                <span aria-hidden="true">·</span>
                <Link href="/adminportal?view=change">Change password</Link>
              </>
            ) : (
              <>
                <Link href="/adminportal">Back to sign in</Link>
                {view === "reset" ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <Link href="/adminportal?view=forgot">Need a new code?</Link>
                  </>
                ) : null}
                {view === "forgot" ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <Link href="/adminportal?view=change">I know my password</Link>
                  </>
                ) : null}
              </>
            )}
          </div>

          <Link className="admin-login-back" href="/">
            Back to the website
          </Link>
        </div>
      </div>
    </div>
  );
}
