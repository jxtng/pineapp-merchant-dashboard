"use client";
import PhoneNumberInput from "@/components/inputs/PhoneNumberInput";
import useAuth from "@/hooks/auth/useAuth";
import { Login, loginFormSchema } from "@/schemas/auth.schema";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const SignIn = () => {
  const { loginMutation } = useAuth();
  const [loginMethod, setLoginMethod] = useState("phone");
  const form = useForm({
    defaultValues: {
      phone_number: "",
      password: "",
      email: "",
    },
    resolver: zodResolver(loginFormSchema),
  });

  const handleSubmit = (values: Login) => {
    loginMutation.mutate(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="mb-6 flex flex-col gap-6"
      >
        {loginMethod === "phone" ? (
          <PhoneNumberInput
            label="Phone Number"
            {...form.register("phone_number")}
            onChange={(val) => form.setValue("phone_number", val)}
            onBlur={() => form.trigger("phone_number")}
            error={
              (form.formState.touchedFields as { phone_number?: boolean })
                .phone_number && !!(form.formState.errors as any)?.phone_number
                ? ((form.formState.errors as any)?.phone_number
                    ?.message as string)
                : ""
            }
          />
        ) : (
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <Input {...field} />
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <Input type="password" {...field} />
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => {
                setLoginMethod(loginMethod === "phone" ? "email" : "phone");
                form.reset((values) => ({
                  ...values,
                  email: "",
                  phone_number: "",
                }));
              }}
            >
              Use {loginMethod === "phone" ? "email" : "phone number"} instead
            </Button>
            <Button size="xs" variant="ghost" asChild>
              <Link href="/forgot-password">Forgot Password</Link>
            </Button>
          </div>
          <Button
            isLoading={form.formState.isSubmitting || loginMutation.isPending}
            type="submit"
          >
            Login
          </Button>
        </div>
        <p className="mt-4 text-center">
          Don't have an account? <Link href="/register">Register Here</Link>
        </p>
      </form>
    </Form>
  );
};

export default SignIn;
