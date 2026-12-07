import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { FieldError, SubmitHandler } from 'react-hook-form';
import { useHistory, Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { isAxiosError } from 'axios';
import { useAppDispatch } from '../store/hooks';
import { loginUser } from '../store/actions/clientActions';
import type { ApiErrorBody } from '../types/api';

interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

const LoginPage = () => {
  const history = useHistory();
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setIsSubmitting(true);
    try {
      await dispatch(loginUser(data.email, data.password, data.rememberMe));
      toast.success('Successfully logged in!');
      history.goBack();
    } catch (err) {
      const defaultMessage = 'Login failed. Please check your credentials.';
      let message = defaultMessage;

      if (isAxiosError<ApiErrorBody>(err)) {
        if (!err.response) {
          // Yanıt yok: ağ hatası / sunucuya ulaşılamadı ("Network Error")
          message = err.message || defaultMessage;
        } else {
          // Backend hatası: mesaj ErrorResponse'un `message` alanında (ör. 401 "Email veya şifre hatalı")
          message = err.response.data?.message || defaultMessage;
        }
      }

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError?: FieldError) =>
    `w-full px-4 py-3 border rounded-[5px] text-sm text-[#252B42] outline-none transition-all focus:border-[#23A6F0] focus:ring-1 focus:ring-[#23A6F0] ${
      hasError ? 'border-red-400 bg-red-50' : 'border-[#E6E6E6] bg-white'
    }`;

  const labelClass = 'text-[#252B42] font-bold text-sm mb-1.5 block';
  const errorClass = 'text-red-500 text-xs mt-1';

  return (
    <div className="w-full flex flex-col font-['Montserrat'] min-h-screen bg-[#FAFAFA]">
      <div className="flex-1 flex items-center justify-center py-12 px-6">
        <div className="w-full max-w-[420px] bg-white rounded-lg shadow-sm border border-[#E6E6E6] p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-[#252B42] text-2xl md:text-3xl font-bold mb-2">Login</h1>
            <p className="text-[#737373] text-sm">Welcome back! Please sign in to continue</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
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
                placeholder="Enter your password"
                className={inputClass(errors.password)}
                {...register('password', {
                  required: 'Password is required',
                })}
              />
              {errors.password && <p className={errorClass}>{errors.password.message}</p>}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="rememberMe"
                className="w-4 h-4 accent-[#23A6F0] cursor-pointer"
                {...register('rememberMe')}
              />
              <label htmlFor="rememberMe" className="text-[#737373] text-sm cursor-pointer">
                Remember me
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-[#23A6F0] text-white font-bold text-sm rounded-[5px] hover:bg-[#1a8cd1] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>
          </form>
          <p className="text-center text-[#737373] text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#23A6F0] font-bold hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;