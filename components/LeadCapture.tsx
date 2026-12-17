'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Send, CheckCircle2, Loader2 } from 'lucide-react';
import Image from 'next/image';

const evaluationScript = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL;

export default function LeadCapture() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!evaluationScript || isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
      timestamp: new Date().toLocaleString(),
      formType: 'Home Evaluation'
    };

    try {
      const formDataParams = new URLSearchParams();
      Object.entries(data).forEach(([key, value]) => {
        formDataParams.append(key, value as string);
      });

      await fetch(evaluationScript, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formDataParams.toString(),
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      setError('Something went wrong. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="evaluation" className="scroll-mt-24 bg-[#311b20] py-14 sm:py-20 relative overflow-hidden z-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-5 sm:px-8 lg:flex-row lg:gap-12 lg:px-12">
        {/* Left column graphic */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="flex w-full max-w-xs justify-center lg:w-1/3 lg:max-w-none"
        >
           <div className="relative aspect-square w-full max-w-[26rem] overflow-hidden border border-[#d5c6b7] bg-[#e9dbcb]">
              <Image
                src="/parveen-hero.webp"
                alt="Parveen Arora — home evaluation"
                fill
                sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 400px"
                className="object-contain object-bottom pt-3"
                referrerPolicy="no-referrer"
              />
           </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full border-t-4 border-[#7c2233] bg-[#fffdf9] p-5 sm:p-8 lg:w-2/3 lg:p-11"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>
              <h2 className="text-3xl font-serif text-slate-900 mb-4">Request Received!</h2>
              <p className="text-slate-600 text-lg mb-8">
                Thank you for reaching out. Parveen Arora&apos;s team will analyze your property and contact you shortly.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-[#7c2233] font-bold uppercase tracking-widest text-xs hover:underline"
              >
                Send another request
              </button>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <h2 className="font-serif text-4xl leading-tight tracking-tight text-[#221a17] sm:text-5xl">Find out what your home is worth</h2>
                <p className="mt-3 text-sm leading-7 text-[#51433b]">
                  Request a free, no-obligation home evaluation from Parveen Arora’s team.
                </p>
              </div>

              {evaluationScript ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="evaluation-firstName" className="block mb-1.5 text-xs font-bold text-[#51433b]">First Name *</label>
                      <input id="evaluation-firstName" name="firstName" type="text" className="w-full border border-[#d5c6b7] bg-[#f8f4ed] px-3 py-3 text-[#221a17] outline-none focus:border-[#7c2233] focus:ring-1 focus:ring-[#7c2233]" placeholder="John" required />
                    </div>
                    <div>
                      <label htmlFor="evaluation-lastName" className="block mb-1.5 text-xs font-bold text-[#51433b]">Last Name *</label>
                      <input id="evaluation-lastName" name="lastName" type="text" className="w-full border border-[#d5c6b7] bg-[#f8f4ed] px-3 py-3 text-[#221a17] outline-none focus:border-[#7c2233] focus:ring-1 focus:ring-[#7c2233]" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="evaluation-email" className="block mb-1.5 text-xs font-bold text-[#51433b]">Email Address *</label>
                      <input id="evaluation-email" name="email" type="email" className="w-full border border-[#d5c6b7] bg-[#f8f4ed] px-3 py-3 text-[#221a17] outline-none focus:border-[#7c2233] focus:ring-1 focus:ring-[#7c2233]" placeholder="john@example.com" required />
                    </div>
                    <div>
                      <label htmlFor="evaluation-phone" className="block mb-1.5 text-xs font-bold text-[#51433b]">Phone Number *</label>
                      <input id="evaluation-phone" name="phone" type="tel" className="w-full border border-[#d5c6b7] bg-[#f8f4ed] px-3 py-3 text-[#221a17] outline-none focus:border-[#7c2233] focus:ring-1 focus:ring-[#7c2233]" placeholder="(555) 123-4567" required />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="evaluation-address" className="block mb-1.5 text-xs font-bold text-[#51433b]">Property Address *</label>
                    <input id="evaluation-address" name="address" type="text" className="w-full border border-[#d5c6b7] bg-[#f8f4ed] px-3 py-3 text-[#221a17] outline-none focus:border-[#7c2233] focus:ring-1 focus:ring-[#7c2233]" placeholder="123 Main St, Brampton, ON" required />
                  </div>

                  {error && (
                    <p className="text-red-500 text-sm font-bold text-center bg-red-50 py-2 rounded-sm border border-red-100">{error}</p>
                  )}

                  <div className="pt-4">
                    <button
                      disabled={isSubmitting}
                      type="submit"
                      className="w-full bg-[#7c2233] hover:bg-[#5f1827] disabled:bg-slate-400 text-white font-bold uppercase tracking-widest text-sm py-4 rounded-sm transition-colors flex items-center justify-center gap-2 shadow-lg group"
                    >
                      {isSubmitting ? (
                        <>Processing <Loader2 className="w-4 h-4 animate-spin" /></>
                      ) : (
                        <>Request evaluation <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-[#63544e]">
                    By submitting this form, you agree to be contacted by RE/MAX Real Estate Centre Team Arora Realty via call, email, or text.
                  </p>
                </form>
              ) : (
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <a href="tel:+14169108923" className="inline-flex min-h-11 items-center gap-2 bg-[#7c2233] px-4 py-2 text-sm font-bold text-white hover:bg-[#5f1827]">
                    <Phone aria-hidden="true" size={16} /> Call 416-910-8923
                  </a>
                  <a href="mailto:parveen@teamarora.com?subject=Home%20evaluation" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#7c2233] hover:underline">
                    <Mail aria-hidden="true" size={16} /> Email Parveen
                  </a>
                </div>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
