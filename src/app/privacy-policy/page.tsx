export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-sm space-y-8">
          
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
              Travinz Tourism
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Privacy Policy
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              Last updated: November 2026
            </p>
          </div>

          <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                1. Data Protection & Confidentiality
              </h2>
              <p>
                Travinz Tourism respects your personal privacy. We only collect information necessary to facilitate travel arrangements, flight arrival pickups, hotel reservations, and customized itinerary planning.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                2. Use of Information
              </h2>
              <p>
                Your contact details (such as WhatsApp number, email, and passport details for national park entry) are strictly shared only with authorized partners (e.g., licensed hotels, safari park rangers) directly involved in executing your trip. We never sell or distribute your data to third-party advertisers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                3. Inquiries & Data Rights
              </h2>
              <p>
                You may request a copy or deletion of your records at any time by contacting{' '}
                <a href="mailto:info@travinztourism.com" className="text-emerald-700 font-semibold underline hover:text-emerald-800">
                  info@travinztourism.com
                </a>.
              </p>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
}
