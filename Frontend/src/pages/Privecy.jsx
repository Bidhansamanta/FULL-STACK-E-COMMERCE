import {
  ShieldCheck,
  Lock,
  UserRound,
  Database,
  Cookie,
  CreditCard,
  Eye,
  Mail,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const privacySections = [
  {
    id: "information",
    icon: UserRound,
    title: "Information We Collect",
    description:
      "We collect information that you provide when creating an account, placing an order, or contacting our support team.",
    points: [
      "Name and email address",
      "Phone number and shipping address",
      "Account and profile information",
      "Order and purchase history",
    ],
  },
  {
    id: "usage",
    icon: Database,
    title: "How We Use Your Information",
    description:
      "Your information helps us provide a smooth and personalized shopping experience.",
    points: [
      "Process and deliver your orders",
      "Manage your account and wishlist",
      "Send order updates and notifications",
      "Improve our website and customer experience",
    ],
  },
  {
    id: "security",
    icon: Lock,
    title: "Data Security",
    description:
      "We take reasonable security measures to protect your personal information against unauthorized access, alteration, or disclosure.",
    points: [
      "Secure account authentication",
      "Protected customer information",
      "Restricted access to personal data",
    ],
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "Cookies & Tracking",
    description:
      "Our website may use cookies and similar technologies to improve website functionality and remember your preferences.",
    points: [
      "Remember your shopping preferences",
      "Improve website performance",
      "Understand website usage",
    ],
  },
  {
    id: "payments",
    icon: CreditCard,
    title: "Payment Information",
    description:
      "Payments are handled through supported payment services. We do not intend to store sensitive payment credentials such as card PINs or CVVs.",
    points: [
      "Secure payment processing",
      "Payment confirmation",
      "Order transaction records",
    ],
  },
  {
    id: "sharing",
    icon: Eye,
    title: "Information Sharing",
    description:
      "We do not sell your personal information. Information may be shared with trusted service providers when necessary to operate our services.",
    points: [
      "Delivery and logistics partners",
      "Payment service providers",
      "Legal authorities when required by law",
    ],
  },
];

const Privecy = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-[#080808] text-white px-4 py-12 sm:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#D4AF62] transition mb-10"
        >
          <ArrowLeft size={17} />
          Go Back
        </button>

        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl border border-[#D4AF62]/20 bg-[#111111] p-8 sm:p-12 mb-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#D4AF62]/10 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4AF62]/10 text-[#D4AF62]">
              <ShieldCheck size={32} />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF62]">
              Your Privacy Matters
            </p>

            <h1 className="mt-4 text-3xl font-bold sm:text-5xl">
              Privacy <span className="text-[#D4AF62]">Policy</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              At ShopORA, we respect your privacy and are committed to
              protecting your personal information. Learn how we collect, use,
              and safeguard your data.
            </p>

            <p className="mt-6 text-xs text-gray-500">
              Last Updated: December 26, 2026
            </p>
          </div>
        </div>

        {/* Introduction */}
        <div className="mb-12">
          <h2 className="mb-4 text-2xl font-semibold">Introduction</h2>

          <p className="text-sm leading-7 text-gray-400 sm:text-base">
            This Privacy Policy explains how ShopORA collects, uses, stores, and
            protects information when you visit or use our website. By using our
            services, you acknowledge that you have read this policy.
          </p>
        </div>

        {/* Privacy Sections */}
        <div className="grid gap-5 md:grid-cols-2">
          {privacySections.map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.id}
                id={section.id}
                className="rounded-xl border border-white/10 bg-[#111111] p-6 transition hover:border-[#D4AF62]/40"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#D4AF62]/10 text-[#D4AF62]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-semibold">{section.title}</h3>
                </div>

                <p className="mb-5 text-sm leading-7 text-gray-400">
                  {section.description}
                </p>

                <ul className="space-y-3">
                  {section.points.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <ChevronRight
                        size={16}
                        className="mt-0.5 shrink-0 text-[#D4AF62]"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Your Rights */}
        <div className="mt-12 rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-semibold">Your Privacy Rights</h2>

          <p className="mb-5 text-sm leading-7 text-gray-400">
            You may contact us to request access to, correction of, or deletion
            of your personal information, subject to applicable laws and
            legitimate business requirements.
          </p>

          <ul className="space-y-3 text-sm text-gray-300">
            <li>• Request access to your personal information.</li>
            <li>• Request correction of inaccurate information.</li>
            <li>• Request deletion where legally permitted.</li>
            <li>• Contact us regarding privacy concerns.</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="mt-8 rounded-xl border border-[#D4AF62]/20 bg-gradient-to-r from-[#17130b] to-[#111111] p-7 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3 text-[#D4AF62]">
                <Mail size={22} />
                <h2 className="text-xl font-semibold text-white">
                  Have Privacy Questions?
                </h2>
              </div>

              <p className="text-sm leading-6 text-gray-400">
                If you have questions about this Privacy Policy, feel free to
                contact our support team.
              </p>
            </div>

            <button
              onClick={() => navigate("/contact")}
              className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D4AF62] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#c49b4f]"
            >
              Contact Us
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © 2026 ShopORA. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Privecy;
