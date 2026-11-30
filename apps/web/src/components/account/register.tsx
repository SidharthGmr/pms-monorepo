'use client';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { toast } from '@/components/ui/use-toast';
import { container } from '@/config/ioc';
import { TYPES } from '@/config/types';

import { INDIAN_MOBILE_MASK, signupFields } from '@pms/types';
import IUnitOfService from '@/services/interfaces/IUnitOfService';
import { zodResolver } from '@/lib/zod-resolver';
import { ArrowRight, Mail, Phone, User, UserPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AuthAltAction, AuthCard, AuthCardHeader, AuthDivider, AuthFootnote } from './auth-ui';
import { CreateUserModel } from '@pms/types';
import { Input } from '../ui/input';

export default function RegisterModule() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const unitOfService = container.get<IUnitOfService>(TYPES.IUnitOfService);

  const form = useForm<CreateUserModel>({
    resolver: zodResolver(signupFields),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      isRegisteredByShop: true,
    },
  });

  const { handleSubmit, control } = form;

  const submitData = async (data: CreateUserModel) => {
    try {
      setIsLoading(true);

      const response = await unitOfService.AccountService.createUser(data);

      if (response && response.data?.success) {
        form.reset();
        toast({
          title: 'Success',
          description: 'Registered successfully!',
          variant: 'success',
        });
        router.push('/login/');
      } else {
        throw new Error(response?.data?.message || 'Failed to save data');
      }
    } catch (error) {
      console.error('Error saving data:', error);

      toast({
        variant: 'destructive',
        description: error instanceof Error ? error.message : 'Failed to create account. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthCard>
      <AuthCardHeader
        eyebrow="Get started"
        title="Create your account"
        description="A few details and your store workspace is ready to use."
        icon={UserPlus}
      />

      <Form {...form}>
        <form autoComplete="off" onSubmit={handleSubmit(submitData)} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={control}
              name="firstName"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>First name *</FormLabel>
                  <FormControl>
                    <Input icon={User} type="text" placeholder="John" autoComplete="given-name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="lastName"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>Last name*</FormLabel>
                  <FormControl>
                    <Input icon={User} type="text" placeholder="Doe" autoComplete="family-name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={control}
            name="email"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Business email*</FormLabel>
                <FormControl>
                  <Input
                    icon={Mail}
                    type="email"
                    placeholder="name@company.com"
                    autoComplete="email"
                    inputMode="email"

                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="phone"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Phone*</FormLabel>
                <FormControl>
                  <Input icon={Phone} type="phone" placeholder={INDIAN_MOBILE_MASK} autoComplete="tel" {...field} value={field.value ?? ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="password"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel>Password*</FormLabel>
                <FormControl>
                  <>
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      autoComplete="new-password"

                      {...field}
                    />
                    {/* <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button> */}
                  </>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            size="lg"
            className="h-11 w-full gap-2 rounded-xl text-base shadow-lg shadow-primary/25"
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? 'Creating account…' : 'Create account'}
            {!isLoading && <ArrowRight className="h-4 w-4" />}
          </Button>
        </form>
      </Form>

      <AuthDivider label="Already registered" />

      <AuthAltAction href="/login">Sign in instead</AuthAltAction>

      <AuthFootnote>By creating an account you agree to our terms of service and privacy policy.</AuthFootnote>
    </AuthCard>
  );
}
