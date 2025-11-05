/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
import { Form, Input, message } from "antd";
import { Key } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token"); // URL থেকে টোকেন পড়া
  const [form] = Form.useForm();
  const [resetPassword] = useResetPasswordMutation();

  useEffect(() => {
    if (!token) {
      message.error("Invalid or missing token");
      router.push("/auth/forgot-password");
    }
  }, [token, router]);

  const handleSubmit = async (values: {
    newPassword: string;
    confirmPassword: string;
  }) => {
    if (values.newPassword !== values.confirmPassword) {
      return message.error("Passwords do not match");
    }

    try {
      const res: any = await resetPassword({
        token,
        newPassword: values.newPassword,
      });

      if (res?.data?.success) {
        message.success("Password changed successfully. Redirecting...");
        router.push("/auth/signin");
      } else {
        if (res?.error?.data?.error?.message === "Token has expired") {
          message.error("Token has expired.");
          return router.push("/auth/forgot-password");
        }
        message.error(
          res?.error?.data?.error?.message || "Failed to reset password",
        );
      }
    } catch (error: any) {
      if (error?.data?.details?.length > 0) {
        message.error(error?.data?.details[0]?.message);
      } else if (error?.data?.error?.message) {
        message.error(error?.data?.error?.message);
      } else {
        message.error("Failed to reset password");
      }
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-5 uppercase">
        Reset Password
      </h2>

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          name="newPassword"
          rules={[
            { required: true, message: "Enter a new password" },
            {
              min: 8,
              message: "Password must be at least 8 characters long!",
            },
            {
              pattern:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).*$/,
              message:
                "Password must contain at least one lowercase letter, uppercase letter, number, and special character!",
            },
          ]}
          style={{ marginBottom: "20px" }}
        >
          <Input.Password
            placeholder="New Password"
            style={{ height: "50px", fontSize: "16px" }}
          />
        </Form.Item>

        <Form.Item
          name="confirmPassword"
          dependencies={["newPassword"]}
          rules={[
            { required: true, message: "Confirm your password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Passwords do not match"));
              },
            }),
          ]}
          style={{ marginBottom: "30px" }}
        >
          <Input.Password
            placeholder="Confirm Password"
            style={{ height: "50px", fontSize: "16px" }}
          />
        </Form.Item>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded flex items-center justify-center space-x-2 disabled:opacity-50 my-5"
        >
          <Key size={20} />
          <span>Change Password</span>
        </button>
      </Form>
    </div>
  );
}
