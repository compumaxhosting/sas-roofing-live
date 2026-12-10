"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const faqs = [
  ["How do I find reliable roofing companies near New York, NY?", "Start by checking required licenses, insurance, customer feedback, comparable project photos, and written estimates. Compare the proposed materials, scope, warranties, cleanup responsibilities, and payment terms."],
  ["How much does a roofing contractor charge in NYC?", "Roofing costs depend on roof size, materials, access, existing damage, labor, and whether the project involves repair or replacement. A small repair and a complete flat roof replacement have very different requirements."],
  ["How do I know whether my roof needs repair or replacement?", "Recurring leaks, damaged materials, deteriorated flashing, ponding water, and visible membrane damage may indicate a problem. These signs do not automatically require replacement; a qualified professional should inspect the roof and explain the options."],
  ["Are flat roofs common in New York City?", "Yes. Flat and low-slope roofs are widely used on NYC residential and commercial buildings. They require suitable drainage, properly installed waterproofing systems, and regular inspections."],
  ["Do roofing contractors in NYC need a license?", "Certain home improvement contractors performing work on private residences in NYC must hold a DCWP Home Improvement Contractor license. Other construction activities may have different requirements."],
  ["Do I need a permit for roof repair in New York City?", "Not every roofing project requires a work permit. Structural alterations and other types of construction may have additional requirements. Confirm the applicable rules with the NYC Department of Buildings."],
  ["How often should I have my roof inspected?", "Property owners should arrange inspections based on roof age, material, weather exposure, and previous maintenance. An inspection is also appropriate after leaks, damaged flashing, ponding water, or major storms."],
  ["What should I include in a roofing contract?", "A contract should describe the project scope, materials, labor, estimated schedule, payment terms, warranties, cleanup responsibilities, permit responsibilities, and procedures for additional work."],
] as const;

export default function RoofingCompaniesNearNewYork() {
  return (
    <article className="px-6 py-12 md:px-16 bg-white text-[#003269] flex flex-col items-center" aria-labelledby="main-blog-heading" role="document">
      <div className="w-full xl:max-w-7xl xl:px-0">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="mb-12 flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2">
            <Image src="/blog/roofing-companies-new-york-ny.jpg" alt="Roofing contractor discussing essential questions and roof repair services" width={1200} height={628} priority className="rounded-xl shadow-lg w-full h-auto object-cover" />
          </div>
          <div className="w-full lg:w-1/2">
            <h1 id="main-blog-heading" className="text-3xl md:text-5xl font-bold font-inter mb-6 leading-tight">
              How to Choose the Best Roofing Company in New York City: 10 Things to Check Before Hiring
            </h1>
            <p className="text-gray-700 text-sm md:text-base font-bevietnam leading-relaxed">
              Finding reliable <strong>roofing companies near New York, NY</strong> can be difficult when several contractors offer similar services. Whether you need roof repair, a flat roof installation, waterproofing, or a complete roof replacement, choosing the right contractor is important for protecting your property.
            </p>
            <p className="text-gray-700 text-sm md:text-base font-bevietnam leading-relaxed mt-4">
              The best roofing company provides a clear estimate, explains its recommendations, demonstrates appropriate qualifications and insurance, and communicates throughout the project. Use these 10 checks before hiring a roofing contractor in NYC.
            </p>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeUp} className="mb-10 rounded-lg border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-2xl font-bold mb-4">Table of Contents</h2>
          <ol className="list-decimal list-inside grid gap-2 md:grid-cols-2 text-sm md:text-base font-bevietnam">
            {["Why choosing the right company matters","10 checks before hiring","Common roofing services","How much roofing work costs","Common hiring mistakes","Why professional services matter","Why choose SAS Roofing & Waterproofing","Frequently asked questions","Conclusion"].map((item, index) => (
              <li key={item}><a className="text-blue-700 hover:underline" href={index === 8 ? "#conclusion" : `#section-${index + 1}`}>{item}</a></li>
            ))}
          </ol>
        </motion.div>

        <div className="grid gap-10 text-gray-700 font-bevietnam leading-relaxed">
          <motion.section id="section-1" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-3">Why Choosing the Right Roofing Company Matters</h2>
            <p>A roof protects property from rain, snow, wind, moisture, and changing temperatures. Poor installation or incomplete repairs can lead to water intrusion, damaged roofing materials, and recurring maintenance problems.</p>
            <p className="mt-3">Requirements can vary with a building&apos;s age, roof design, existing materials, and condition. An older Brooklyn residential building with a flat roof may need a different approach than a commercial property in Manhattan. An experienced contractor helps identify appropriate solutions before work begins.</p>
          </motion.section>

          <motion.section id="section-2" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-4">10 Things to Check Before Hiring a Roofing Contractor in NYC</h2>
            <div className="space-y-5">
              {[
                ["1. Check Licensing and Registration","Ask whether the contractor holds the licenses required for the work. NYC home improvement contractors working on private residences may need a DCWP Home Improvement Contractor license. Verify credentials through official city licensing resources."],
                ["2. Verify Insurance Coverage","Request current certificates of insurance and confirm coverage for the project. Relevant coverage may include general liability, workers' compensation, and disability benefits insurance. Do not rely only on verbal assurances."],
                ["3. Look at Previous Roofing Projects","Ask to see photographs of comparable roof repairs, flat roof installations, waterproofing work, or replacements. Previous projects help confirm the contractor&apos;s experience and workmanship."],
                ["4. Read Customer Reviews","Check Google and other reputable review platforms. Look for comments about communication, punctuality, workmanship, cleanup, and problem resolution. Consider the overall pattern rather than one review."],
                ["5. Request a Detailed Written Estimate","The estimate should explain proposed work, materials, labor, timing, payment terms, and additional charges. Compare complete scopes rather than simply comparing totals."],
                ["6. Understand Roofing Materials","Ask which roofing material is suitable for the roof design, drainage, structure, and maintenance requirements. Flat and low-slope roofs may use modified bitumen, EPDM, TPO, or another appropriate membrane system."],
                ["7. Ask About Project Timelines","Weather, material availability, hidden roof conditions, and project complexity can affect completion dates. Ask when work is expected to begin and how delays will be communicated."],
                ["8. Understand the Warranty","Ask whether the project includes a manufacturer material warranty, a contractor workmanship warranty, or both. Read the terms and understand maintenance conditions that may affect coverage."],
                ["9. Confirm Permit Responsibilities","Some roofing projects require NYC Department of Buildings approvals. Ask the contractor to explain applicable requirements and identify who will obtain necessary permits."],
                ["10. Evaluate Communication and Customer Service","A dependable contractor should answer questions clearly, explain options, and provide project updates. Avoid signing an agreement before understanding the planned work."],
              ].map(([title, text]) => (
                <div key={title}>
                  <h3 className="text-xl font-bold text-[#003269]">{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section id="section-3" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-3">Common Roofing Services in New York City</h2>
            <h3 className="text-xl font-bold mt-4">Roof Repair</h3>
            <p>Roof repair addresses damaged materials, loose flashing, leaks, and deteriorated sections. Prompt attention can prevent a small problem from becoming extensive moisture damage.</p>
            <h3 className="text-xl font-bold mt-4">Flat Roof Installation and Replacement</h3>
            <p>Flat and low-slope roofs require proper drainage, flashing, seams, insulation, and compatible membrane systems. Installation details are important for long-term performance.</p>
            <h3 className="text-xl font-bold mt-4">Roof Waterproofing</h3>
            <p>Waterproofing may involve membrane systems, coatings, flashing improvements, or other solutions selected according to moisture conditions.</p>
            <h3 className="text-xl font-bold mt-4">Commercial Roofing</h3>
            <p>Commercial projects can involve larger areas, specialized materials, drainage requirements, and coordination with building operations.</p>
            <p className="mt-4">Property owners can also view <Link href="/roofing-contractors-brooklyn" className="text-blue-700 underline font-semibold hover:text-[#e63a27]">SAS Roofing & Waterproofing&apos;s Brooklyn roofing services</Link> for local project options.</p>
          </motion.section>

          <motion.section id="section-4" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-3">How Much Does Roofing Work Cost in NYC?</h2>
            <p>Roofing cost depends on roof size, access, existing condition, repair or replacement scope, material selection, labor, equipment, flashing, drainage improvements, structural repairs, and applicable permit requirements.</p>
            <p className="mt-3">For example, a localized repair is a different project from replacing an entire flat roof. Request an itemized estimate that explains included work and possible additional costs.</p>
          </motion.section>

          <motion.section id="section-5" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-3">Common Mistakes to Avoid When Hiring a Roofer</h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>Choosing a contractor based only on the lowest estimate</li>
              <li>Failing to verify licensing and insurance</li>
              <li>Accepting a verbal agreement instead of a written contract</li>
              <li>Ignoring reviews and project references</li>
              <li>Not asking about warranties</li>
              <li>Overlooking permit responsibilities</li>
              <li>Paying without understanding the payment schedule</li>
              <li>Failing to clarify cleanup and disposal responsibilities</li>
            </ul>
          </motion.section>

          <motion.section id="section-6" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-3">Why Professional Roofing Services Matter</h2>
            <p>Roofing work requires knowledge of materials, drainage, flashing, waterproofing, installation methods, and building conditions. A professional can assess visible problems and identify when further evaluation is needed.</p>
            <p className="mt-3">Property owners in Brooklyn, Manhattan, Queens, and the Bronx benefit from contractors familiar with local building styles and weather conditions.</p>
          </motion.section>

          <motion.section id="section-7" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-3">Why Choose SAS Roofing & Waterproofing?</h2>
            <p>SAS Roofing & Waterproofing provides roofing, waterproofing, and masonry services for property owners in Brooklyn, Manhattan, Queens, and the Bronx. Whether you are considering roof repair, flat roofing, replacement, or waterproofing work, an on-site assessment can help establish the right scope.</p>
            <p className="mt-3">SAS handles residential and commercial roofing as well as <Link href="/waterproofing-contractors-NY" className="text-blue-700 underline font-semibold hover:text-[#e63a27]">waterproofing solutions</Link> and masonry work. Discuss your concerns, request an estimate, and confirm the project details before work begins.</p>
          </motion.section>

          <motion.section id="section-8" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map(([question, answer]) => (
                <div key={question} className="border-b border-gray-200 pb-4">
                  <h3 className="text-lg font-bold text-[#003269]">{question}</h3>
                  <p className="mt-1">{answer}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section id="conclusion" className="scroll-mt-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003269] mb-3">Conclusion</h2>
            <p>Choosing among roofing companies near New York, NY requires more than comparing prices. Evaluate licensing, insurance, experience, materials, written estimates, warranties, and communication before hiring.</p>
            <p className="mt-3">If you are planning roof repair, flat roof installation, replacement, or waterproofing in Brooklyn, Manhattan, Queens, or the Bronx, contact SAS Roofing & Waterproofing to discuss your requirements and request an estimate.</p>
          </motion.section>
        </div>
      </div>
    </article>
  );
}
