import { useState, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { FieldError, SubmitHandler } from 'react-hook-form';
import { useHistory, Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { isAxiosError } from 'axios';
import { toast } from 'react-toastify';
import { getRoles } from '../api/roleService';
import { signup } from '../api/authService';
import type { ApiErrorBody, Role, SignupPayload, StorePayload } from '../types/api';
import { logError } from '../utils/logError';

interface SignUpFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role_id: string; // <select> değeri her zaman metin; gönderirken Number() ile çevriliyor
  store: StorePayload;
}

const SignUpPage = () => {
  const history = useHistory();
  const [roles, setRoles] = useState<Role[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role_id: '',
      store: {
        name: '',
        phone: '',
        tax_no: '',
        bank_account: '',
      },
    },
  });

  // useWatch: watch() ile aynı değerler, ama React Compiler ile uyumlu (react-hooks/incompatible-library)
  const watchPassword = useWatch({ control, name: 'password' });
  const watchRoleId = useWatch({ control, name: 'role_id' });

  // Fetch roles on mount
  useEffect(() => {
    getRoles()
      .then((data) => {
        setRoles(data);
        // Set default role_id to Customer (Müşteri)
        const customerRole = data.find(
          (role) => role.code === 'customer'
        );
        if (customerRole) {
          setValue('role_id', String(customerRole.id));
        }
      })
      .catch((err) => {
        logError('Failed to fetch roles', err);
      });
  }, [setValue]);

  // Determine if selected role is "store" (Mağaza)
  const selectedRole = roles.find((r) => String(r.id) === String(watchRoleId));
  const isStoreRole = selectedRole?.code === 'store';

  const onSubmit: SubmitHandler<SignUpFormValues> = async (data) => {
    setIsSubmitting(true);
    setErrorMessage('');

    // Build payload (SignupPayload'da store opsiyonel: aşağıda koşullu ekleniyor)
    const payload: SignupPayload = {
      name: data.name,
      email: data.email,
      password: data.password,
      role_id: Number(data.role_id),
    };

    // If store role, add store object
    if (isStoreRole) {
      payload.store = {
        name: data.store.name,
        phone: data.store.phone,
        tax_no: data.store.tax_no,
        bank_account: data.store.bank_account,
      };
    }

    try {
      await signup(payload);
      toast.success('Your account has been created. You can now log in.');
      history.goBack();
    } catch (err) {
      // err tipi unknown. isAxiosError bir type guard: true ise err'in AxiosError olduğunu biliriz.
      // Cevap gövdesi nesne ({ message } / { error }) ya da düz metin olabilir.
      const data = isAxiosError<ApiErrorBody | string>(err) ? err.response?.data : undefined;
      const body = typeof data === 'object' ? data : undefined;
      const message =
        body?.message ||
        body?.error ||
        (typeof data === 'string' ? data : '') ||
        'An error occurred during sign up. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Input style helper
  const inputClass = (hasError?: FieldError) =>
    `w-full px-4 py-3 border rounded-[5px] text-sm text-[#252B42] outline-none transition-all focus:border-[#23A6F0] focus:ring-1 focus:ring-[#23A6F0] ${
      hasError ? 'border-red-400 bg-red-50' : 'border-[#E6E6E6] bg-white'
    }`;

  const labelClass = 'text-[#252B42] font-bold text-sm mb-1.5 block';
  const errorClass = 'text-red-500 text-xs mt-1';

  return (
    <div className="w-full flex flex-col font-['Montserrat'] min-h-screen bg-[#FAFAFA]">
      <div className="flex-1 flex items-center justify-center py-12 px-6">
        <div className="w-full max-w-[500px] bg-white rounded-lg shadow-sm border border-[#E6E6E6] p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-[#252B42] text-2xl md:text-3xl font-bold mb-2">Sign Up</h1>
            <p className="text-[#737373] text-sm">Create your account to get started</p>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-[5px] px-4 py-3 mb-6">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            {/* Fullname */}
            <div>
              <label className={labelClass}>Fullname</label>
              <input
                type="text"
                placeholder="Your full name"
                className={inputClass(errors.name)}
                {...register('name', {
                  required: 'Name is required',
                  minLength: { value: 3, message: 'Name must be at least 3 characters' },
                })}
              />
              {errors.name && <p className={errorClass}>{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                placeholder="example@mail.com"
                className={inputClass(errors.email)}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Please enter a valid email address',
                  },
                })}
              />
              {errors.email && <p className={errorClass}>{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className={labelClass}>Password</label>
              <input
                type="password"
                placeholder="Min 8 chars, upper, lower, number, special"
                className={inputClass(errors.password)}
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=[\]{};':"\\|,.<>/?-]).{8,}$/,
                    message: 'Password must include uppercase, lowercase, number, and special character',
                  },
                })}
              />
              {errors.password && <p className={errorClass}>{errors.password.message}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className={labelClass}>Confirm Password</label>
              <input
                type="password"
                placeholder="Re-enter your password"
                className={inputClass(errors.confirmPassword)}
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value) => value === watchPassword || 'Passwords do not match',
                })}
              />
              {errors.confirmPassword && <p className={errorClass}>{errors.confirmPassword.message}</p>}
            </div>

            {/* Role */}
            <div>
              <label className={labelClass}>Role</label>
              <select
                className={inputClass(errors.role_id)}
                {...register('role_id', {
                  required: 'Please select a role',
                })}
              >
                <option value="" disabled>Select a role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
              {errors.role_id && <p className={errorClass}>{errors.role_id.message}</p>}
            </div>

            {/* Conditional Store Fields */}
            {isStoreRole && (
              <div className="flex flex-col gap-5 p-5 bg-[#FAFAFA] rounded-lg border border-[#E6E6E6]">
                <h3 className="text-[#252B42] font-bold text-sm">Store Information</h3>

                {/* Store Name */}
                <div>
                  <label className={labelClass}>Store Name</label>
                  <input
                    type="text"
                    placeholder="Your store name"
                    className={inputClass(errors.store?.name)}
                    {...register('store.name', {
                      required: 'Store name is required',
                      minLength: { value: 3, message: 'Store name must be at least 3 characters' },
                    })}
                  />
                  {errors.store?.name && <p className={errorClass}>{errors.store.name.message}</p>}
                </div>

                {/* Store Phone */}
                <div>
                  <label className={labelClass}>Store Phone</label>
                  <input
                    type="tel"
                    placeholder="+90 5XX XXX XX XX"
                    className={inputClass(errors.store?.phone)}
                    {...register('store.phone', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^(\+90|0)?[5][0-9]{9}$/,
                        message: 'Please enter a valid Turkish phone number',
                      },
                    })}
                  />
                  {errors.store?.phone && <p className={errorClass}>{errors.store.phone.message}</p>}
                </div>

                {/* Store Tax ID */}
                <div>
                  <label className={labelClass}>Store Tax ID</label>
                  <input
                    type="text"
                    placeholder="TXXXXVXXXXXX"
                    className={inputClass(errors.store?.tax_no)}
                    {...register('store.tax_no', {
                      required: 'Tax ID is required',
                      pattern: {
                        value: /^T\d{4}V\d{6}$/,
                        message: 'Tax ID must match pattern TXXXXVXXXXXX (X = digit)',
                      },
                    })}
                  />
                  {errors.store?.tax_no && <p className={errorClass}>{errors.store.tax_no.message}</p>}
                </div>

                {/* Store Bank Account (IBAN) */}
                <div>
                  <label className={labelClass}>Store Bank Account (IBAN)</label>
                  <input
                    type="text"
                    placeholder="TRXX XXXX XXXX XXXX XXXX XXXX XX"
                    className={inputClass(errors.store?.bank_account)}
                    {...register('store.bank_account', {
                      required: 'IBAN is required',
                      pattern: {
                        value: /^TR\d{2}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{2}$/,
                        message: 'Please enter a valid Turkish IBAN address',
                      },
                    })}
                  />
                  {errors.store?.bank_account && <p className={errorClass}>{errors.store.bank_account.message}</p>}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#23A6F0] text-white font-bold text-sm rounded-[5px] hover:bg-[#1a8cd1] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Signing up...
                </>
              ) : (
                'Sign Up'
              )}
            </button>

            {/* Login Link */}
            <p className="text-center text-sm text-[#737373]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#23A6F0] font-bold hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;