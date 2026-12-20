import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_TIMES, COURSES, enquirySchema, type EnquiryInput } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { SITE, whatsappUrl } from "@/lib/site";

const fieldClass = "h-12 rounded-xl border-input bg-background px-4 text-base shadow-none md:text-sm";

export function EnquiryForm({ defaultCourse = "" }: { defaultCourse?: string }) {
  const form = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      studentName: "",
      phone: "",
      course: (COURSES as readonly string[]).includes(defaultCourse) ? defaultCourse : "",
      preferredContactTime: "",
      message: "",
      website: "",
    },
  });

  const send = useServerFn(submitEnquiry);
  const mutation = useMutation({
    mutationFn: async (values: EnquiryInput) => {
      const result = await send({ data: values });
      if (!result.ok) throw new Error("not saved");
      return values;
    },
  });

  if (mutation.isSuccess) {
    const sent = mutation.data;
    return (
      <div role="status" aria-live="polite" className="animate-rise flex flex-col items-start">
        <span className="grid size-14 place-items-center rounded-full bg-gold-soft text-gold-ink">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl text-primary">Thank you, {sent.studentName.split(" ")[0]}.</h2>
        <p className="mt-3 text-muted-foreground">
          Your enquiry has been received. We will contact you on the number you shared.
        </p>
        <dl className="mt-6 w-full divide-y divide-border rounded-xl border border-border bg-ivory text-sm">
          {[
            ["Phone", sent.phone],
            ["Interested course", sent.course],
            ["Preferred contact time", sent.preferredContactTime],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 px-4 py-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-right font-semibold text-primary">{value}</dd>
            </div>
          ))}
        </dl>
        <Button
          type="button"
          variant="outlineNavy"
          className="mt-6 h-11 rounded-full px-6"
          onClick={() => {
            form.reset();
            mutation.reset();
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
        className="grid gap-5"
        aria-label="Enquiry form"
      >
        <FormField
          control={form.control}
          name="studentName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Student name</FormLabel>
              <FormControl>
                <Input {...field} autoComplete="name" placeholder="Full name" maxLength={100} className={fieldClass} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone number</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="e.g. 98765 43210"
                  maxLength={20}
                  className={fieldClass}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="course"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Interested course</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className={fieldClass}>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {COURSES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferredContactTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred contact time</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className={fieldClass}>
                      <SelectValue placeholder="Select a time" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {CONTACT_TIMES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                Message <span className="font-normal text-muted-foreground">(optional)</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={4}
                  maxLength={1000}
                  placeholder="Tell us about your study plans or any questions you have"
                  className="rounded-xl border-input bg-background px-4 py-3 text-base shadow-none md:text-sm"
                />
              </FormControl>
              <FormDescription className="text-right text-xs">{field.value.length}/1000</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Hidden from people; bots tend to fill it in. */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label>
            Website
            <input type="text" tabIndex={-1} autoComplete="off" {...form.register("website")} />
          </label>
        </div>

        {mutation.isError ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>
              We could not send your enquiry. Please try again, call{" "}
              <a href={SITE.phoneHref} className="font-semibold underline">
                {SITE.phoneDisplay}
              </a>{" "}
              or{" "}
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                message us on WhatsApp
              </a>
              .
            </p>
          </div>
        ) : null}

        <Button type="submit" variant="navy" size="xl" disabled={mutation.isPending} className="w-full sm:w-auto sm:justify-self-start">
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Submit Enquiry <Send aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
