import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { AuthLayout } from '../components/AuthLayout';

interface RegisterFormValues {
  email: string;
  password: string;
}

export function RegisterPage() {
  const { isConfigured } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: { email: '', password: '' },
  });

  function onSubmit(_values: RegisterFormValues) {
    // Wired to Supabase Auth in Phase 1.
  }

  return (
    <AuthLayout
      title="Create account"
      subtitle="Save private resume versions and download A4 PDFs."
      footer={
        <p>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-aubergine underline underline-offset-2"
          >
            Log in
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
            htmlFor="register-email"
            className="block text-sm font-medium text-aubergine"
          >
            Email
          </label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-control-border bg-paper px-3 py-2 text-base text-aubergine"
            {...register('email', {
              required: 'Enter an email address.',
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
            htmlFor="register-password"
            className="block text-sm font-medium text-aubergine"
          >
            Password
          </label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-control-border bg-paper px-3 py-2 text-base text-aubergine"
            {...register('password', {
              required: 'Choose a password (at least 6 characters).',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters.',
              },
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
          Create account
        </button>
      </form>
    </AuthLayout>
  );
}
