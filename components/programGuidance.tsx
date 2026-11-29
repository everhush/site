export default function ProgramGuidance() {
  const rules = "https://discord.com/channels/1576086775686893618/1576086775686893620"
  return (
    <section aria-labelledby="program-guidance" className="space-y-4 rounded-xl border border-base-content/15 p-5 sm:p-6">
      <h2 id="program-guidance" className="text-2xl font-semibold">Application and contribution guidance</h2>
      <p><strong>Important:</strong> Read every message in the <a className="link" href={rules}>official rules channel</a> before beginning an assessment or contacting mentors. <a className="link" href="https://discord.gg/5HkAwUjNR">Join the Discord server</a> to participate.</p>
      <ul className="list-disc space-y-3 pl-5">
        <li><strong>Learning and evaluation:</strong> Prior familiarity with the listed technologies is not mandatory. Demonstrate understanding, learning ability, responsible AI use and actual results. DOC has a separate mandatory academic or research qualification.</li>
        <li><strong>Proposal:</strong> Begin the proposal document with a one-page résumé, followed by your own proposal structure. Do not duplicate institution, region, degree or graduation year as separate fields. Use a consistent chosen name across platforms and begin the proposal title with the target repository name.</li>
        <li><strong>Pitch and research:</strong> Include an exactly 12-slide pitch deck, counting all slides. Research existing alternatives and contact representative target users. Genuine replies are very strongly preferred, not mandatory. Original applicant ideas are welcome, with a working prototype strongly preferred.</li>
        <li><strong>Pre-evaluation:</strong> Follow the project-specific assessment. When required, submit a working MVP via PR to the designated repository's <code>prototype-submission</code> branch under <code>MVP/&lt;GitHub username&gt;/</code>, with reproduction instructions and a demonstration video linked in the README and proposal. Include a live demo when applicable. No paid infrastructure is required. QA and Video requires two videos instead of a compulsory software MVP.</li>
        <li><strong>During the project:</strong> Clear technical videos and blog posts are encouraged. Publish a final report and submit the official work product. Relevant hackathons are recommended where permitted. See the rules for details.</li>
      </ul>
      <p>These are organization-specific requirements. Follow the <a className="link" href="https://summerofcode.withgoogle.com/">official program guidance</a> as well.</p>
    </section>
  )
}
