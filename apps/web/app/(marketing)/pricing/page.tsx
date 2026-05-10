'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    desc: 'For individual lawyers exploring AI',
    features: ['5 Assistant threads / month', '1 Vault (10 docs max)', 'GPT-4o access', 'Email support'],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Professional',
    price: '$99',
    period: '/user/month',
    desc: 'For growing practices and small firms',
    features: ['Unlimited threads', '10 Vaults', 'Priority RAG pipeline', 'Workflow Agents', 'SSO (Google + Microsoft)', 'Priority support'],
    cta: 'Start Free Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For AmLaw firms and in-house teams',
    features: ['Everything in Professional', 'Unlimited Vaults', 'Custom model fine-tuning', 'SAML SSO', 'Audit logs & IP allow-listing', 'Dedicated CSM', 'On-prem deployment option', 'SLA guarantee'],
    cta: 'Contact Sales',
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-[#F5F4F0] px-6 pb-6 pt-32 text-center lg:px-20">
        <div className="mx-auto max-w-[640px]">
          <h1 className="font-serif text-[48px] text-[#1A1A18]">Simple, transparent pricing</h1>
          <p className="mt-3 text-[16px] text-[#6B6A67]">
            Start free and scale as your practice grows. No hidden fees.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F4F0] px-6 pb-24 pt-12 lg:px-20">
        <div className="mx-auto grid max-w-[1100px] gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-8 ${
                plan.featured
                  ? 'bg-[#1A1A18] text-white ring-2 ring-[#1A1A18]'
                  : 'bg-white text-[#1A1A18]'
              }`}
            >
              <h3 className="text-[18px] font-semibold">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-serif text-[40px]">{plan.price}</span>
                {plan.period && (
                  <span className={`text-[14px] ${plan.featured ? 'text-white/60' : 'text-[#6B6A67]'}`}>
                    {plan.period}
                  </span>
                )}
              </div>
              <p className={`mt-2 text-[14px] ${plan.featured ? 'text-white/70' : 'text-[#6B6A67]'}`}>
                {plan.desc}
              </p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px]">
                    <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${plan.featured ? 'text-white/80' : 'text-[#1A1A18]'}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/app/dashboard"
                className={`mt-8 block rounded-full py-3 text-center text-[14px] font-medium transition-colors ${
                  plan.featured
                    ? 'bg-white text-[#1A1A18] hover:bg-white/90'
                    : 'bg-[#1A1A18] text-white hover:bg-[#2D2C29]'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
