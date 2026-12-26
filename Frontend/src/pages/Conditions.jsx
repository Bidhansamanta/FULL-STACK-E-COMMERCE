import {
  FileText,
  ShieldCheck,
  ShoppingBag,
  CreditCard,
  Truck,
  RefreshCw,
  UserRound,
  AlertCircle,
  Mail,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const conditionSections = [
  {
    id: 1,
    icon: UserRound,
    title: "Account Registration",
    description:
      "To access certain features of ShopORA, you may need to create an account. You agree to provide accurate and complete information.",
    points: [
      "Provide valid personal information.",
      "Keep your login credentials confidential.",
      "You are responsible for activities performed through your account.",
      "Notify us if you suspect unauthorized account access.",
    ],
  },
  {
    id: 2,
    icon: ShoppingBag,
    title: "Products & Orders",
    description:
      "ShopORA aims to provide accurate product descriptions, images, and pricing. However, minor differences may occur.",
    points: [
      "Product availability may change without prior notice.",
      "Orders are subject to confirmation and availability.",
      "We reserve the right to cancel invalid or suspicious orders.",
      "Product images are for representation purposes.",
    ],
  },
  {
    id: 3,
    icon: CreditCard,
    title: "Payments",
    description:
      "Customers must complete payments using the payment methods available during checkout.",
    points: [
      "All prices are displayed in the applicable currency.",
      "Payments must be successfully completed before order confirmation where applicable.",
      "Payment processing may be handled by third-party providers.",
      "Additional charges, if applicable, will be displayed during checkout.",
    ],
  },
  {
    id: 4,
    icon: Truck,
    title: "Shipping & Delivery",
    description:
      "We aim to deliver orders within the estimated delivery period. Actual delivery times may vary depending on location and logistics.",
    points: [
      "Delivery estimates are not guaranteed.",
      "Customers must provide accurate shipping addresses.",
      "Delivery delays may occur due to unforeseen circumstances.",
      "Customers should check their order details before placing an order.",
    ],
  },
  {
    id: 5,
    icon: RefreshCw,
    title: "Returns & Refunds",
    description:
      "Returns and refunds are subject to the applicable return policy and the conditions specified for each product.",
    points: [
      "Products must meet the applicable return eligibility requirements.",
      "Refund processing times may vary.",
      "Some products may not be eligible for returns.",
      "Customers should contact support for return-related assistance.",
    ],
  },
  {
    id: 6,
    icon: ShieldCheck,
    title: "User Responsibilities",
    description:
      "Users must use ShopORA responsibly and must not engage in activities that harm the website or other users.",
    points: [
      "Do not provide false or misleading information.",
      "Do not attempt unauthorized access to the website.",
      "Do not misuse website content or services.",
      "Do not engage in fraudulent transactions.",
    ],
  },
];

const Conditions = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-[#080808] px-4 py-12 text-white sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-10 flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#D4AF62]"
        >
          <ArrowLeft size={17} />
          Go Back
        </button>

        {/* Hero Section */}
        <div className="relative mb-12 overflow-hidden rounded-2xl border border-[#D4AF62]/20 bg-[#111111] p-8 sm:p-12">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#D4AF62]/10 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4AF62]/10 text-[#D4AF62]">
              <FileText size={32} />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF62]">
              Please Read Carefully
            </p>

            <h1 className="mt-4 text-3xl font-bold sm:text-5xl">
              Terms & <span className="text-[#D4AF62]">Conditions</span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              Welcome to ShopORA. These Terms & Conditions explain the rules and
              guidelines for using our website and shopping services.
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
            By accessing or using ShopORA, you agree to comply with these Terms
            & Conditions. If you do not agree with any part of these terms,
            please discontinue using our website and services.
          </p>
        </div>

        {/* Main Conditions */}
        <div className="grid gap-5 md:grid-cols-2">
          {conditionSections.map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.id}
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

        {/* Intellectual Property */}
        <div className="mt-8 rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <ShieldCheck className="text-[#D4AF62]" size={24} />
            <h2 className="text-xl font-semibold">Intellectual Property</h2>
          </div>

          <p className="text-sm leading-7 text-gray-400">
            All website content, branding, graphics, logos, text, and design
            elements are owned by ShopORA or their respective owners.
            Unauthorized copying, reproduction, or distribution is not
            permitted.
          </p>
        </div>

        {/* Limitation */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <AlertCircle className="text-[#D4AF62]" size={24} />
            <h2 className="text-xl font-semibold">Limitation of Liability</h2>
          </div>

          <p className="text-sm leading-7 text-gray-400">
            ShopORA will not be responsible for losses arising from
            circumstances beyond its reasonable control, subject to applicable
            laws. Nothing in these terms excludes liability that cannot legally
            be excluded.
          </p>
        </div>

        {/* Changes */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#111111] p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-semibold">Changes to These Terms</h2>

          <p className="text-sm leading-7 text-gray-400">
            We may update these Terms & Conditions from time to time. Updated
            terms will be published on this page. Continued use of our website
            after changes take effect is subject to the updated terms.
          </p>
        </div>

        {/* Contact Section */}
        <div className="mt-8 rounded-xl border border-[#D4AF62]/20 bg-gradient-to-r from-[#17130b] to-[#111111] p-7 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3 text-[#D4AF62]">
                <Mail size={22} />
                <h2 className="text-xl font-semibold text-white">Need Help?</h2>
              </div>

              <p className="text-sm leading-6 text-gray-400">
                Have questions about our Terms & Conditions? Feel free to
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

        {/* Footer */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © 2026 ShopORA. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Conditions;
