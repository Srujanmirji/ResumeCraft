import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { AuthLayout } from '../components/AuthLayout';

interface LoginFormValues {
  email: string;
  password: string;
}

export function LoginPage() {
  const { isConfigured } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: { email: '', password: '' },
  });

  function onSubmit(_values: LoginFormValues) {
    // Wired to Supabase Auth in Phase 1.
  }

  return (
    <AuthLayout
      title="Log in"
      subtitle="Access your private resumes and saved drafts."
      footer={
        <p>
          New to ResumeCraft?{' '}
          <Link
            to="/register"
            className="font-semibold text-aubergine underline underline-offset-2"
          >
            Create an account
          </Link>
        </p>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4"
      >
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-aubergine"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-control-border bg-paper px-3 py-2 text-base text-aubergine"
            {...register('email', {
              required: 'Enter your email address.',
            })}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-sm text-error">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-aubergine"
          >
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-control-border bg-paper px-3 py-2 text-base text-aubergine"
            {...register('password', {
              required: 'Enter your password.',
            })}
          />
          {errors.password && (
            <p role="alert" className="mt-1 text-sm text-error">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={!isConfigured}
          className="w-full min-h-[44px] rounded-[10px] bg-coral px-4 py-2.5 text-base font-semibold text-aubergine hover:opacity-95 disabled:opacity-60"
        >
          Log in
        </button>
      </form>
    </AuthLayout>
  );
}
