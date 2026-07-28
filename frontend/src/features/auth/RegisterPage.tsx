import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { authApi } from '../../api/authApi';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { motion } from 'framer-motion';

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_STAFF']),
});

type RegisterForm = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'ROLE_STAFF'
    }
  });

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);
    try {
      await authApi.register(data);
      toast.success('Registration successful! Please sign in.');
      navigate('/login');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center mesh-bg relative overflow-hidden py-12">
      
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/30 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10 mx-4"
      >
        <div className="glass rounded-3xl p-8 sm:p-10 shadow-2xl border-white/50 backdrop-blur-xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-2">
              Join IMS Pro
            </h1>
            <p className="text-slate-500 font-medium">Create a new account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-slate-600 font-semibold">Username</Label>
              <Input 
                id="username" 
                placeholder="johndoe" 
                className="bg-white/50 border-white/40 focus-visible:ring-primary h-11 rounded-xl"
                {...register('username')} 
              />
              {errors.username && <p className="text-xs text-destructive font-medium">{errors.username.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-600 font-semibold">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="john@example.com" 
                className="bg-white/50 border-white/40 focus-visible:ring-primary h-11 rounded-xl"
                {...register('email')} 
              />
              {errors.email && <p className="text-xs text-destructive font-medium">{errors.email.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-600 font-semibold">Password</Label>
              <Input 
                id="password" 
                type="password" 
                className="bg-white/50 border-white/40 focus-visible:ring-primary h-11 rounded-xl"
                {...register('password')} 
              />
              {errors.password && <p className="text-xs text-destructive font-medium">{errors.password.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="role" className="text-slate-600 font-semibold">Role</Label>
              <select 
                id="role" 
                className="flex h-11 w-full rounded-xl border border-white/40 bg-white/50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                {...register('role')}
              >
                <option value="ROLE_STAFF">Staff</option>
                <option value="ROLE_MANAGER">Manager</option>
                <option value="ROLE_ADMIN">Admin</option>
              </select>
              {errors.role && <p className="text-xs text-destructive font-medium">{errors.role.message}</p>}
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 mt-4 rounded-xl text-md font-bold bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity shadow-lg shadow-primary/30" 
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Register'}
            </Button>
            
            <div className="text-sm text-center text-slate-500 font-medium pt-4 border-t border-slate-200/50">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:text-primary/80 font-bold hover:underline transition-colors">
                Sign in here
              </Link>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
