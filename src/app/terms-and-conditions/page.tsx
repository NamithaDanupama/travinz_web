export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-sm space-y-8">
          
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Travinz Tourism
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Terms & Conditions
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              Last updated: November 2026
            </p>
          </div>

          <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                1. Booking & Deposit Policy
              </h2>
              <p>
                To secure your tailor-made journey, a deposit is required upon itinerary confirmation to guarantee vehicle allocation and boutique hotel reservations. The balance is due prior to travel as outlined in your personalized quotation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                2. Private Transport & Chauffeur Services
              </h2>
              <p>
                All tours include a licensed, experienced private chauffeur and an air-conditioned vehicle. Fuel, tolls, driver accommodation, and meals are covered in your package price unless explicitly stated otherwise.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                3. Cancellations & Amendments
              </h2>
              <p>
                We understand that travel plans can change. Cancellations received more than 30 days prior to departure are subject to standard hotel refund policies minus nominal administrative charges.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                4. Travel Insurance
              </h2>
              <p>
                We strongly advise all international guests to acquire comprehensive travel and medical insurance covering emergency medical assistance, trip interruption, and baggage loss.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                5. Contact & Inquiries
              </h2>
              <p>
                For questions regarding terms or existing reservations, contact us at{' '}
                <a href="mailto:info@travinztourism.com" className="text-emerald-700 font-semibold underline hover:text-emerald-800">
                  info@travinztourism.com
                </a>{' '}
                or via our 24/7 hotline at +94 75 185 1587.
              </p>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
}
