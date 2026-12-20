import type { Metadata } from "next";
import { AuthForm } from "@/components/app/AuthForm";
export const metadata: Metadata = { title: "Get started" };
export default function Page() { return <AuthForm mode="signup" />; }
