"use client";

import { Auth as SupabaseAuth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/integrations/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollAnimationWrapper } from "@/components/ScrollAnimationWrapper";

export default function Auth() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.push("/");
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        router.push("/");
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <ScrollAnimationWrapper animation="fade-in-down">
            <h1 className="text-3xl font-bold text-center mb-8">
              Đăng nhập / Đăng ký
            </h1>
          </ScrollAnimationWrapper>

          <ScrollAnimationWrapper animation="scale-in" delay={0.2}>
            <div className="bg-card p-6 rounded-lg shadow-lg border border-border transition-shadow hover:shadow-xl">
              <SupabaseAuth
                supabaseClient={supabase}
                appearance={{
                  theme: ThemeSupa,
                  variables: {
                    default: {
                      colors: {
                        brand: "hsl(var(--primary))",
                        brandAccent: "hsl(var(--primary))",
                      },
                    },
                  },
                }}
                localization={{
                  variables: {
                    sign_in: {
                      email_label: "Email",
                      password_label: "Mật khẩu",
                      button_label: "Đăng nhập",
                      loading_button_label: "Đang đăng nhập...",
                      social_provider_text: "Đăng nhập với {{provider}}",
                      link_text: "Đã có tài khoản? Đăng nhập",
                    },
                    sign_up: {
                      email_label: "Email",
                      password_label: "Mật khẩu",
                      button_label: "Đăng ký",
                      loading_button_label: "Đang đăng ký...",
                      social_provider_text: "Đăng ký với {{provider}}",
                      link_text: "Chưa có tài khoản? Đăng ký",
                    },
                  },
                }}
                providers={[]}
              />
            </div>
          </ScrollAnimationWrapper>
        </div>
      </main>
      <Footer />
    </div>
  );
}
