import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import Container from "@/components/shared/Container";
import SectionLabel from "@/components/shared/SectionLabel";
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem } from "@/components/shared/ScrollMotion";

export const metadata: Metadata = {
  title: "Privacy Policy | Taxmetryx Accounting and Tax Services L.L.C",
  description:
    "Privacy policy for Taxmetryx Accounting and Tax Services L.L.C explaining what personal data we collect, why we use it, who receives it, how long we keep it and what rights you have.",
};

interface PolicyTableProps {
  headers: string[];
  rows: string[][];
}

function PolicyTable({ headers, rows }: PolicyTableProps) {
  return (
    <div className="overflow-x-auto border border-[#E7E5E1]">
      <table className="w-full border-collapse text-left text-xs sm:text-sm">
        <thead className="bg-[#F8F7F4] border-b border-[#E7E5E1]">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3 font-medium text-brand-primary align-top"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E7E5E1] bg-white">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-4 py-3 align-top leading-relaxed ${
                    cellIndex === 0
                      ? "font-medium text-brand-primary min-w-[160px]"
                      : "text-brand-charcoal/85"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const DATA_COLLECTED_ROWS: string[][] = [
  [
    "Website visitor",
    "IP address, browser and device type, pages viewed, date and time",
    "Your device",
  ],
  [
    "Person making an enquiry",
    "Name, company, work email, phone number, service of interest and your message",
    "Our contact form, email or phone",
  ],
  [
    "Client contact, owner, director or signatory",
    "Name, job title, contact details and shareholding; passport or Emirates ID details where needed for identity checks or statutory declarations",
    "You, your company, its advisers and public registers",
  ],
  [
    "Individual named in client records",
    "Remuneration, role, qualifications, and ownership or related party details needed for tax and transfer pricing work",
    "Our client and its advisers",
  ],
  [
    "Job applicant",
    "Name, email, phone number, LinkedIn profile, CV and summary of experience",
    "You, recruiters and referees you name",
  ],
  [
    "Supplier",
    "Business contact, contract and payment details",
    "You or your company",
  ],
];

const LEGAL_GROUNDS_ROWS: string[][] = [
  [
    "Answering enquiries and preparing proposals",
    "Steps you ask us to take before a contract, or your consent",
  ],
  [
    "Delivering advisory, benchmarking, documentation, compliance and dispute work",
    "Performing our contract; meeting legal obligations; establishing or defending legal claims",
  ],
  [
    "Identity, conflict, sanctions and anti-money laundering checks, where required",
    "Meeting legal obligations",
  ],
  [
    "Dealing with the Federal Tax Authority and other authorities",
    "Meeting legal obligations; establishing or defending legal claims",
  ],
  [
    "Considering job applications",
    "Steps you ask us to take before an employment contract, or your consent",
  ],
  [
    "Sending insights, event invitations and service updates",
    "Your consent, where the law requires it",
  ],
  [
    "Running and securing the website",
    "Meeting legal obligations, or any other ground the applicable law allows",
  ],
  [
    "Managing suppliers, billing and records",
    "Performing a contract; meeting legal obligations",
  ],
];

const RETENTION_ROWS: string[][] = [
  [
    "Client engagement and tax records",
    "Seven years after the end of the tax period they relate to, or longer if the law or an open audit or dispute requires it",
  ],
  [
    "Identity and anti-money laundering records, where required",
    "At least five years after the relationship ends",
  ],
  [
    "Website enquiries that do not become engagements",
    "12 months after our last contact",
  ],
  [
    "Unsuccessful job applications",
    "12 months after the decision, unless you agree to a longer period",
  ],
  [
    "Marketing contacts",
    "Until you unsubscribe or withdraw consent",
  ],
  [
    "Website security logs",
    "Up to 12 months",
  ],
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F8F7F4]">
      <section className="pb-16 border-b border-[#E7E5E1]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <FadeIn direction="up" className="lg:col-span-8 space-y-4">
              <SectionLabel>REGULATORY COMPLIANCE</SectionLabel>
              <h1 className="font-editorial text-clamp-hero text-brand-primary">
                Privacy Policy
              </h1>
              <p className="text-xs font-mono text-brand-muted">
                Last updated: 17 December 2026
              </p>
            </FadeIn>
            <ScaleIn delay={0.1} className="lg:col-span-4 relative aspect-[16/9] overflow-hidden border border-[#E7E5E1] bg-brand-dark hidden sm:block">
              <Image
                src="/images/values-sculpture.jpg"
                alt="Taxmetryx Data Protection & Governance"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-2 left-3 text-[10px] font-mono text-white/80 uppercase">
                Data Protection
              </div>
            </ScaleIn>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container>
          <StaggerContainer staggerDelay={0.04} className="max-w-4xl space-y-8 text-sm text-brand-charcoal/85 leading-relaxed">
            <StaggerItem className="space-y-3">
              <p>
                Taxmetryx Accounting and Tax Services L.L.C (&ldquo;Taxmetryx&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) advises businesses on transfer pricing, corporate tax and related matters. This policy explains what personal data we collect, why we use it, who receives it, how long we keep it and what rights you have.
              </p>
              <p>
                It applies to visitors to taxmetryx.com, people who contact us, clients and their representatives, individuals whose details appear in client records, job applicants and suppliers.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                1. Who is responsible for your data
              </h2>
              <p>
                Taxmetryx Accounting and Tax Services L.L.C, licence number 1638084 issued by Dubai Economy and Tourism, decides how and why the personal data described here is used. Our registered address is 137-A-77, Plot number 11-0, Sultan Business Centre, Oud Metha, Dubai, UAE.
              </p>
              <p>
                Our Data Protection Office handles every privacy question and request:{" "}
                <a
                  href="mailto:operations@taxmetryx.com"
                  className="text-brand-red underline underline-offset-2 hover:opacity-80"
                >
                  operations@taxmetryx.com
                </a>
                .
              </p>
              <p>
                For some client work we handle personal data only on the client&rsquo;s instructions. In those cases the client&rsquo;s own privacy notice applies, and we will pass any request you send us to the client.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-4">
              <h2 className="font-editorial text-2xl text-brand-primary">
                2. Data we collect
              </h2>
              <PolicyTable
                headers={["Who you are", "What we collect", "Where it comes from"]}
                rows={DATA_COLLECTED_ROWS}
              />
              <p>
                Please do not send passport copies, bank details or confidential tax records through the website forms. We will agree a suitable channel with you first.
              </p>
              <p>
                We do not seek sensitive data such as health, religious or biometric information. If you give us details of another person, please make sure they know and that you are entitled to share them.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-4">
              <h2 className="font-editorial text-2xl text-brand-primary">
                3. Why we use it, and our legal grounds
              </h2>
              <PolicyTable
                headers={["Purpose", "Legal ground"]}
                rows={LEGAL_GROUNDS_ROWS}
              />
              <p>
                Where the applicable law recognises legitimate interests as a ground, we may rely on it for running, securing and developing our business, unless your rights outweigh those interests.
              </p>
              <p>
                You can withdraw consent at any time. This does not affect anything we did lawfully before you withdrew it. If you do not give us data we need by law or to perform a contract, we may be unable to act for you.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                4. Who receives your data
              </h2>
              <p>
                We do not sell personal data. We share it only when needed, with:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-brand-charcoal/85">
                <li>
                  Our own team in Dubai, Kerala and Bangalore, where they work on your matter or support our business.
                </li>
                <li>
                  Service providers that host our website, email, documents and recruitment records, under contracts that require confidentiality and security.
                </li>
                <li>
                  Your other advisers, such as your accountant, auditor or lawyer, where you or our client have asked us to work with them.
                </li>
                <li>
                  Authorities, courts and regulators, including the Federal Tax Authority, where the law requires it or where we act for you.
                </li>
                <li>
                  Our own professional advisers and insurers, where we need advice or must deal with a claim.
                </li>
                <li>
                  A buyer or successor, if our business is reorganised or sold, under confidentiality.
                </li>
              </ul>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                5. Transfers outside the UAE
              </h2>
              <p>
                Your data may be accessed or stored outside the UAE, including by our team in India and by technology providers with servers in other countries.
              </p>
              <p>
                Before a transfer, we make sure the applicable law allows it. Depending on the destination, we rely on recognised adequate protection, a contract that binds the recipient to protect the data, your explicit consent, or another ground the law permits. Contact us if you would like details of the safeguards used.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-4">
              <h2 className="font-editorial text-2xl text-brand-primary">
                6. How long we keep it
              </h2>
              <PolicyTable
                headers={["Record", "How long we keep it"]}
                rows={RETENTION_ROWS}
              />
              <p>
                When the period ends, we delete the data or make it anonymous.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                7. How we protect it
              </h2>
              <p>
                We limit access to people who need the data for their work, and everyone on our team is bound by confidentiality. We use technical and organisational safeguards suited to the sensitivity of the information. No internet transmission is completely secure, so please speak to us before sending confidential documents.
              </p>
              <p>
                If a breach is likely to affect your privacy, we will notify you and the relevant authority as the law requires.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                8. Technology and automated decisions
              </h2>
              <p>
                We may use software, including tools assisted by artificial intelligence, to help with research, drafting, analysis and checking. Our professionals review the work and remain responsible for it. We do not make decisions that have a legal or similarly serious effect on you by automated means alone.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                9. Cookies and links
              </h2>
              <p>
                Our website uses only the cookies and similar technologies it needs to work and stay secure. If we introduce analytics or marketing cookies, we will ask for your consent first and list them here.
              </p>
              <p>
                Our website links to other sites, including LinkedIn and X. Their own privacy policies apply once you leave ours.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                10. Your rights
              </h2>
              <p>Subject to the applicable law, you can ask us to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-brand-charcoal/85">
                <li>
                  tell you what data we hold about you, why, and who has received it
                </li>
                <li>
                  give you a copy, or transfer it to another organisation in a machine-readable format
                </li>
                <li>correct data that is wrong or incomplete</li>
                <li>erase data we no longer need or should not hold</li>
                <li>restrict how we use it</li>
                <li>
                  stop using it for direct marketing, or for other purposes you object to
                </li>
                <li>
                  have a person review a decision made by automated means
                </li>
                <li>withdraw your consent</li>
              </ul>
              <p>
                To make a request, email{" "}
                <a
                  href="mailto:operations@taxmetryx.com"
                  className="text-brand-red underline underline-offset-2 hover:opacity-80"
                >
                  operations@taxmetryx.com
                </a>
                . We may ask you to confirm your identity. We aim to reply within 30 days and will tell you if we need longer. Some rights have limits: for example, we cannot erase records that the law requires us to keep.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                11. Laws and complaints
              </h2>
              <p>
                We follow UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data, and other data protection laws where they apply to our work, such as India&rsquo;s Digital Personal Data Protection Act 2023.
              </p>
              <p>
                If you have a concern, please contact us first so we can try to put it right. You can also complain to the data protection authority responsible for the matter.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                12. Children
              </h2>
              <p>
                Our website and services are for businesses and professionals. We do not knowingly collect data from children through the website. If client work involves details of a family member under 18, we use them only for that work.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                13. Changes to this policy
              </h2>
              <p>
                We will post any update on this page and change the date at the top. If a change significantly affects how we use your data, we will take reasonable steps to tell you.
              </p>
            </StaggerItem>

            <StaggerItem className="space-y-3">
              <h2 className="font-editorial text-2xl text-brand-primary">
                14. Contact us
              </h2>
              <p>
                <strong>Data Protection Office, Taxmetryx Accounting and Tax Services L.L.C</strong>
                <br />
                137-A-77, Plot number 11-0, Sultan Business Centre, Oud Metha, Dubai, UAE
                <br />
                Email:{" "}
                <a
                  href="mailto:operations@taxmetryx.com"
                  className="text-brand-red underline underline-offset-2 hover:opacity-80"
                >
                  operations@taxmetryx.com
                </a>
                <br />
                Telephone:{" "}
                <a
                  href="tel:+971502759185"
                  className="text-brand-red underline underline-offset-2 hover:opacity-80"
                >
                  +971 50 275 9185
                </a>
              </p>
            </StaggerItem>
          </StaggerContainer>
        </Container>
      </section>
    </div>
  );
}
