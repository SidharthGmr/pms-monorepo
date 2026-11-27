'use client';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';
import { container } from '@/config/ioc';
import { TYPES } from '@/config/types';
import { CONTACT } from '@/data/theme.config';
import { useCreatePublicContactMessage } from '@/hooks/service-hooks/useContactMessageService';
import { zodResolver } from '@/lib/zod-resolver';
import IUnitOfService from '@/services/interfaces/IUnitOfService';
import CharCounter from '@/components/common/char-counter';
import { contactMessageFields, CreateContactMessageModel, INDIAN_MOBILE_MASK } from '@pms/types';
import { Check, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm, type ControllerFieldState } from 'react-hook-form';
import { FORM_ACCESS_COOKIE, storeAccessCookie } from '@/lib/page-access';
import { Card, CardDescription, CardTitle } from '../ui/card';

const DEFAULT_VALUES: CreateContactMessageModel = { name: '', email: '', phone: '', subject: '', message: '' };

// A quiet tick next to the label once the field has been visited and passes its rule, so
// progress through the form is visible without waiting for the submit. `isTouched` gates it:
// validation has not run before the first blur, so an untouched field can look valid mid-word.
function ValidTick({ state }: { state: ControllerFieldState }) {
  if (!state.isTouched || !state.isDirty || state.invalid) return null;
  return <Check aria-hidden className="h-3.5 w-3.5 text-secondary" strokeWidth={3} />;
}

export default function ContactForm() {
  const unitOfService = container.get<IUnitOfService>(TYPES.IUnitOfService);
  const mutation = useCreatePublicContactMessage();
  const [sent, setSent] = useState(false);

  // onTouched: a field is checked when it is left and re-checked on every keystroke after,
  // so mistakes surface early and the error disappears the moment it is fixed.
  const form = useForm<CreateContactMessageModel>({
    resolver: zodResolver(contactMessageFields),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched',
  });

  const subject = form.watch('subject');

  const pickTopic = (topic: string) => {
    if (subject === topic) {
      form.setValue('subject', '', { shouldDirty: true });
      form.clearErrors('subject');
    } else {
      form.setValue('subject', topic, { shouldValidate: true, shouldDirty: true, shouldTouch: true });
    }
  };

  // `isSubmitting` covers the whole handler, not just the request, so the overlay cannot
  // flicker off between the response landing and the thanks panel rendering. HttpService
  // resolves anything under 500, so the catch is for 5xx and a dropped connection - without
  // it a failed send would clear the loader and say nothing.
  const submitting = form.formState.isSubmitting || mutation.isPending;

  const submit = form.handleSubmit(async (model) => {
    try {
      const response = await mutation.mutateAsync(model);

      if (response && response.status === 201) {
        const formToken = (response.data?.data as { formToken?: string } | undefined)?.formToken;
        if (formToken) storeAccessCookie(FORM_ACCESS_COOKIE, formToken);
        setSent(true);
      } else {
        const error = unitOfService.ErrorHandlerService.getErrorMessage(response);
        toast({ variant: 'destructive', title: 'Could not send your message', description: <span>{error}</span> });
      }
    } catch {
      toast({
        variant: 'destructive',
        title: 'Could not send your message',
        description: <span>The server did not respond. Check your connection and try again.</span>,
      });
    }
  });

  // Takes over the same card the form sat in, so the page does not jump and the rail beside
  // it stays put. `role="status"` is what tells a screen reader the send went through.
  if (sent) {
    return (
      <Card className="flex min-h-[420px] flex-col items-center justify-center gap-3 bg-accent text-center" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary/15 text-secondary">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <CardTitle>{CONTACT.form.successTitle}</CardTitle>
        <CardDescription className="max-w-sm">{CONTACT.form.successBody}</CardDescription>
        <Button
          type="button"
          variant="outline"
          className="mt-2 rounded-full"
          onClick={() => {
            form.reset(DEFAULT_VALUES);
            mutation.reset();
            setSent(false);
          }}
        >
          Send another message
        </Button>
      </Card>
    );
  }

  return (
    <Card className="bg-accent">
      <CardTitle>{CONTACT.form.title}</CardTitle>
      <CardDescription>{CONTACT.form.body}</CardDescription>

      {submitting && (
        <div
          aria-hidden
          className="absolute inset-0 z-10 flex items-center justify-center gap-2.5 rounded-lg bg-accent/70 text-sm font-medium text-foreground backdrop-blur-[1px]"
        >
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          Sending your message...
        </div>
      )}

      <Form {...form}>
        <form onSubmit={submit} autoComplete="off" className="mt-6 space-y-4">
          <fieldset disabled={submitting} className="space-y-4">
            {/* One tap fills the subject; tapping the picked one again clears it. The subject
                box stays editable for anything the chips do not cover. */}
            <div>
              <p className="text-xs font-medium text-muted-foreground">{CONTACT.form.topicsLabel}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {CONTACT.form.topics.map((topic) => {
                  const active = subject === topic;
                  return (
                    <Button
                      key={topic}
                      type="button"
                      size="sm"
                      variant={active ? 'default' : 'outline'}
                      aria-pressed={active}
                      onClick={() => pickTopic(topic)}
                      className="h-8 rounded-full px-3.5 text-xs font-medium"
                    >
                      {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                      {topic}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-1.5">
                      Your name * <ValidTick state={fieldState} />
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Priya Sharma" autoComplete="name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-1.5">
                      Email * <ValidTick state={fieldState} />
                    </FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="you@example.com" autoComplete="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="phone"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-1.5">
                      Phone <ValidTick state={fieldState} />
                    </FormLabel>
                    <FormControl>
                      <Input type="phone" placeholder={INDIAN_MOBILE_MASK} autoComplete="tel" {...field} value={field.value ?? ''} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subject"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-1.5">
                      Subject * <ValidTick state={fieldState} />
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="What is this about?" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="message"
              render={({ field, fieldState }) => (
                <FormItem>
                  <div className="flex items-baseline justify-between gap-4">
                    <FormLabel className="flex items-center gap-1.5">
                      Message * <ValidTick state={fieldState} />
                    </FormLabel>
                    <CharCounter schema={contactMessageFields} field="message" value={field.value} />
                  </div>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us what you need help with - if it is about an order, include the order number from your invoice."
                      rows={6}
                      className="resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </fieldset>

          <Button type="submit" loading={submitting} icon={Send}>
            {CONTACT.form.cta}
          </Button>
        </form>
      </Form>
    </Card>
  );
}
