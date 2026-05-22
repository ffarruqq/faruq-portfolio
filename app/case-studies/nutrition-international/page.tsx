/**
 * Nutrition International — Case Study Page
 *
 * ─── HOW TO REUSE THIS AS A TEMPLATE ────────────────────────────────────────
 * 1. Duplicate this file into a new folder:
 *      app/case-studies/your-project-name/page.tsx
 *
 * 2. Update SECTIONS — one entry per section. The id must match the id
 *    prop on its <CaseStudySection>. The label appears in the sidebar.
 *
 * 3. Update the <header> block: title, subtitle, and metadata.
 *
 * 4. Replace the <CaseStudySection> blocks with your own content.
 *    Available building blocks (import from components/case-study/):
 *      <CaseStudySection>  — section wrapper (id + optional h2 title)
 *      <SectionText>       — body prose with correct spacing/typography
 *      <ImageGrid>         — 1 or 2 images, scales at natural aspect ratio
 *      <VideoEmbed>        — autoplaying video, muted, no controls
 *      <UserTypeCards>     — the tilted SVG card grid
 *
 *    Spacing between any of the above inside a <CaseStudySection> is
 *    handled automatically — no wrapper divs or mt-X classes needed.
 *
 * 5. Nothing in the layout, sidebar, or hook files needs to change.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { Metadata } from 'next'
import CaseStudyLayout, { SectionLink } from '@/components/CaseStudy/CaseStudyLayout'
import CaseStudySection from '@/components/CaseStudy/CaseStudySection'
import SectionText from '@/components/CaseStudy/SectionText'
import ImageGrid from '@/components/CaseStudy/ImageGrid'
import VideoEmbed from '@/components/CaseStudy/VideoEmbed'
import UserTypeCards, { UserTypeCardData } from '@/components/CaseStudy/UserTypeCards'
import { defaultOpenGraphImage } from '@/app/seo'

export const metadata: Metadata = {
  title: 'Nutrition International Case Study - Faruq Adeyeye',
  description:
    'A UI/UX case study on redesigning Nutrition International card reconciliation into a single role-based platform for faster reviews and fewer errors.',
  openGraph: {
    title: 'Nutrition International Case Study - Faruq Adeyeye',
    description:
      'Redesigned a spreadsheet-heavy reconciliation workflow into a centralized card reconciliation platform.',
    url: '/case-studies/nutrition-international',
    siteName: 'Faruq Adeyeye',
    images: [defaultOpenGraphImage],
    type: 'article',
  },
}

// ─── SECTION DEFINITIONS ─────────────────────────────────────────────────────
// Drive the sidebar. Order here is the order they appear in the nav.

const SECTIONS: SectionLink[] = [
  { id: 'the-problem',             label: 'The Problem' },
  { id: 'discovery',               label: 'Discovery' },
  { id: 'defining-the-direction',  label: 'Defining the Direction' },
  { id: 'explorations-iterations', label: 'Explorations & Iterations' },
  { id: 'final-designs',           label: 'Final Designs' },
  { id: 'results',                 label: 'Results' },
]

// ─── USER TYPE CARDS DATA ─────────────────────────────────────────────────────

const USER_TYPES: UserTypeCardData[] = [
  {
    title: 'Finance Initiator',
    description:
      'Uploads bank statements, assigns people to them, and monitors the overall statement progress.',
    initials: 'FI',
    variant: 1,
  },
  {
    title: 'Staff Initiator',
    description:
      'Populates transaction rows with amounts, receipts, and notes. Needs to be able to easily perform edits.',
    initials: 'SI',
    variant: 2,
  },
  {
    title: 'Approvers',
    description:
      "Review and approve or query submitted data. Needs to be able to view transactions to know exactly what they're approving.",
    initials: 'A',
    variant: 3,
  },
]

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function NutritionInternationalCaseStudy() {
  return (
    <CaseStudyLayout sections={SECTIONS}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <header className="mb-10">
        <h1 className="font-inter-24 font-bold text-[#212121] leading-[1.5] mb-4">
          Redesigning Card Reconciliation for Nutrition International
        </h1>

        <p className="font-inter-16 text-[#555555] leading-[1.7] mb-8">
          UI/UX design to replace a multi-application reconciliation workflow with a
          single, central platform aimed at reducing delays and errors.
        </p>

        {/* Project metadata */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5">
          {(
            [
              { label: 'CLIENT',  value: 'Nutrition International' },
              { label: 'STUDIO',  value: 'Techminte Technologies' },
              { label: 'PERIOD',  value: 'Q1 2024' },
              { label: 'ROLE',    value: 'Sole UI/UX Designer' },
            ] as const
          ).map(({ label, value }) => (
            <div key={label}>
              <dt className="font-inter-14 font-semibold text-[#9A9A9A] mb-1">{label}</dt>
              <dd className="font-inter-16 font-regular text-[#212121] leading-[1.7]">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── SECTIONS ──────────────────────────────────────────────────────── */}
      {/*
        All sections live in a single div.space-y-10.
        This is the only spacing mechanism between sections; do not add
        vertical margin directly to <CaseStudySection>.
      */}
      <div className="space-y-10">

        {/* ── THE PROBLEM ─────────────────────────────────────────────────── */}
        <CaseStudySection
          id="the-problem"
          title="The Problem: A reconciliation process held together with spreadsheets"
        >
          <SectionText>
            <p>
              Nutrition International is a global non-profit focused on nutrition
              interventions across developing regions. Their finance team manages hundreds
              of card-based transactions every month, including travel expenses, purchases,
              and field spending, all of which require a formal reconciliation before a
              statement can be approved.
            </p>
            <p>
              This reconciliation process happened across multiple tools where members
              take a list of transactions assigned to them and populate the data into a
              spreadsheet before sending for approval through emails. Each handoff between
              tools introduced delays. Approvers frequently received incomplete
              submissions, and the involved parties had no centralized view of where a
              statement stood at any point in time.
            </p>
            <p>
              What was needed was straightforward: build a single application where every
              step of the reconciliation process lives, from the upload of a bank
              statement to the final approval. No more switching tools. No more multiple
              tabs.
            </p>
          </SectionText>

          <SectionText className="mt-6">
            <p className="font-semibold text-[#212121]">Key constraints</p>
            <ul>
              <li>
                The organization had an existing design standard. The UI needed to conform
                to its style guide and component patterns where possible.
              </li>
              <li>
                The approval chain was rigid. No approval could be skipped and the next
                process had to wait for its completion.
              </li>
              <li>
                Company regulatory requirements meant every action needed to be logged.
              </li>
            </ul>
          </SectionText>
        </CaseStudySection>

        {/* ── DISCOVERY ───────────────────────────────────────────────────── */}
        <CaseStudySection
          id="discovery"
          title="Discovery: Understanding the what, how and who"
        >
          <SectionText>
            <p>
              Before any design work started, I ran a discovery phase alongside the
              project lead at Techminte. We held calls and sessions with staff members,
              observed a live reconciliation cycle to understand the actual workflow,
              then used our observations to put down a PRD detailing what we needed to do.
            </p>
            <p>
              During this phase we found that a major frustration staff members were
              experiencing was having to deal with multiple tools and going over the same
              process multiple times during reviews for a single batch of transactions.
            </p>
          </SectionText>

          <SectionText className="mt-6">
            <p className="font-semibold text-[#212121]">Key research findings</p>
            <ul>
              <li>
                A lot of tools were involved in the reconciliation process. A typical flow
                involved a statement being assigned via email, reconciled in a spreadsheet,
                then shared to the first approval level for review and remarks. When it
                passed that stage, the approver digitally signed to notify the next level.
              </li>
              <li>
                Statements took a relatively long time to close, from the initial document
                sharing down to final approval.
              </li>
              <li>
                No one had any real-time view of a statement&apos;s status, so they could not
                track what was causing delays.
              </li>
            </ul>
          </SectionText>
        </CaseStudySection>

        {/* ── DEFINING THE DIRECTION ──────────────────────────────────────── */}
        <CaseStudySection
          id="defining-the-direction"
          title="Defining the Direction: Three distinct users, one connected workflow"
        >
          <SectionText>
            <p>
              The most important structural decision in this project was recognizing early
              that this was a single product meant to serve different connected user types.
              They all had access to the same data, but how they interacted with it and
              the actions they could perform were different. Simply designing for a generic
              user would have resulted in a tool that worked adequately for nobody.
            </p>
            <p>
              We defined three major user types and mapped their specific needs before
              drawing a single screen:
            </p>
          </SectionText>

          {/* User type cards: full content-column width */}
          <div className="mt-6">
            <UserTypeCards cards={USER_TYPES} />
          </div>

          <SectionText className="mt-6">
            <p>
              Administrators were a fourth group with a narrower scope. Their actions were
              limited to viewing completed statements, setting escalation timelines, and
              assigning roles. They only needed a dashboard view, not a workflow view.
            </p>
            <p className="font-semibold text-[#212121] mt-4">Design principles we established</p>
            <ul>
              <li>
                <strong>Context travels with the data.</strong> Every transaction should
                carry its full history: the people involved, the status, and so on.
              </li>
              <li>
                <strong>Role defines what you see.</strong> Each user type sees only the
                actions available to them.
              </li>
              <li>
                <strong>The table is the product.</strong> For initiators, the transaction
                table is where the work lives. Everything else supports it, not the other
                way around.
              </li>
            </ul>
          </SectionText>
        </CaseStudySection>

        {/* ── EXPLORATIONS & ITERATIONS ───────────────────────────────────── */}
        <CaseStudySection
          id="explorations-iterations"
          title="Explorations & Iterations: Viewing and editing transactions in a single view"
        >
          <SectionText>
            <p>
              While the rest of the application felt straightforward, we had to explore
              ways to handle how transactions were edited. A typical statement contained
              multiple transactions edited one by one. We went through two rejected
              approaches before arriving at a final solution.
            </p>
          </SectionText>

          {/*
            Replace the src paths below with your actual image assets.
            Suggested location: /public/case-studies/nutrition-international/
          */}
          
          <VideoEmbed
            src="/case-studies/nutrition-international/NI - New Page.mp4"
            caption="First approach(Rejected): full page edit view. Clicking on a transaction opened a new page for the user to make edits or view details. Users lost their place in the statement and couldn&apos;t see other transactions at the same time"
          />
           <VideoEmbed
            src="/case-studies/nutrition-international/NI - Modal.mp4"
            caption="Second approach(Rejected): modal overlay. A dialog showed over the table. Users didn&apos;t leave the current table but still couldn&apos;t see the other transactions"
          />
           <VideoEmbed
            src="/case-studies/nutrition-international/NI - Scrollable Table.mp4"
            caption="Approved approach: scrollable inline table."
          />

          <SectionText className="mt-6">
            <p>
              The final solution was a scrollable inline table. Each transaction row now expands inline on click, revealing editable fields
              within the row itself. The rest of the table remains visible and scrollable
              while editing, and all edits are preserved even if the row is closed.
            </p>
            <p>
              This solution emerged directly from a user test observation: opening a modal
              or navigating to a new page required multiple clicks, and users lost the
              ability to view the rest of the transactions. We wanted the table to feel as
              close as possible to working in Excel.
            </p>
          </SectionText>
        </CaseStudySection>

        {/* ── FINAL DESIGNS ───────────────────────────────────────────────── */}
        <CaseStudySection
          id="final-designs"
          title="Final Designs: A unified reconciliation platform"
        >
          <SectionText>
            <p>
              The final product is a single web application with role-based views. When a
              user logs in, the interface adapts to their assigned role and presents only
              the actions they can take and the statements relevant to them. The
              reconciliation chain flows in one direction: document upload → data entry →
              card holder approval → staff approval → finance approval → close/finalize.
            </p>
          </SectionText>

          {/* Finance Initiator */}
          <div className="mt-6 space-y-2">
            <h3 className="font-inter-16 font-semibold text-[#212121]">Finance Initiator</h3>
            <SectionText>
              <p>
                The finance initiator is able to view all active statements with status
                indicators showing where each one is in the reconciliation process. They
                can also upload a new bank statement document, which auto-populates certain
                fields on the table.
              </p>
            </SectionText>
            <ImageGrid
              images={[
                {
                  src: '/case-studies/nutrition-international/Finance Initiator.png',
                  alt: 'Finance Initiator create statement view',
                },
              ]}
            />
            <ImageGrid
              images={[
                {
                  src: '/case-studies/nutrition-international/Finance Initiator 2.png',
                  alt: 'Finance Initiator view for an approved statement',
                },
              ]}
            />
          </div>

          {/* Staff Initiator */}
          <div className="mt-6 space-y-2">
            <h3 className="font-inter-16 font-semibold text-[#212121]">Staff Initiator</h3>
            <SectionText>
              <p>
                They handle the core part of the work. Staff initiators can see all
                statements assigned to them and start the reconciliation process. Each
                statement contains a number of transactions they can review and edit as
                necessary.
              </p>
            </SectionText>
            <ImageGrid
              images={[
                {
                  src: '/case-studies/nutrition-international/Staff Initiator.png',
                  alt: 'Staff Initiator transaction table with inline row expansion',
                },
              ]}
            />
          </div>

          {/* Approver */}
          <div className="mt-6 space-y-2">
            <h3 className="font-inter-16 font-semibold text-[#212121]">Approver</h3>
            <SectionText>
              <p>
                Approvers see the completed table in a similar view to the Staff Initiator
                but lack the ability to make edits. They can easily spot mistakes and raise
                queries. If satisfied, they approve the statement. It will not move to the
                Finance Approver until approved by the Staff Approver, and will not move to
                the Staff Approver until approved by the Card Holder, making mistakes hard
                to miss.
              </p>
            </SectionText>
            <ImageGrid
              images={[
                {
                  src: '/case-studies/nutrition-international/Approver.png',
                  alt: 'Approver read-only table view with approval and query controls',
                },
              ]}
            />
            <ImageGrid
              images={[
                {
                  src: '/case-studies/nutrition-international/Approver-query.png',
                  alt: 'Approver view with query modal',
                },
              ]}
            />
          </div>

          {/* Administrator */}
          <div className="mt-6 space-y-2">
            <h3 className="font-inter-16 font-semibold text-[#212121]">Administrator</h3>
            <SectionText>
              <p>
                The administrator cannot edit or approve statements. They can only view
                statements, export closed statements, set escalation rules, and manage
                user roles.
              </p>
            </SectionText>
            <ImageGrid
              images={[
                {
                  src: '/case-studies/nutrition-international/Administrator.png',
                  alt: 'Administrator view of a closed statement',
                },
              ]}
            />
          </div>
        </CaseStudySection>

        {/* ── RESULTS ─────────────────────────────────────────────────────── */}
        <CaseStudySection
          id="results"
          title="Results: Faster closures and fewer errors"
        >
          <SectionText>
            <p>
              After launching the product with the Nutrition International team, we
              received positive feedback on how the application had elevated and sped up
              their workflow. The feedback mainly covered three areas: how quickly they
              now closed statements, the reduced need for emails throughout the approval
              process, and the delegation feature, which helped them reassign statements
              they couldn&apos;t handle at the moment to someone else.
            </p>
          </SectionText>
        </CaseStudySection>

      </div>
      {/* End of sections. Next case study card goes here when ready */}

    </CaseStudyLayout>
  )
}
