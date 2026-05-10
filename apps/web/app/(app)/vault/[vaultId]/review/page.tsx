export default function ReviewPage() {
  return (
    <div className="px-6 py-8 lg:px-12">
      <p className="text-[12px] text-[#9B9A97]">Vault / AKS Litigation Documents / Review</p>
      <h1 className="mt-2 font-serif text-[24px] text-[#1A1A18]">Review Table</h1>
      <p className="mt-1 text-[14px] text-[#6B6A67]">AI-extracted structured data from your documents</p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-[#E8E7E3] bg-white">
        <table className="w-full min-w-[800px] text-[13px]">
          <thead>
            <tr className="border-b border-[#E8E7E3]">
              <th className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Document</th>
              <th className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Parties</th>
              <th className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Effective Date</th>
              <th className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Governing Law</th>
              <th className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Risk Flags</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#E8E7E3] hover:bg-[#F5F4F0]">
              <td className="px-4 py-3 font-medium text-[#1A1A18]">Master_NDA_AcmeCorp_2024.pdf</td>
              <td className="px-4 py-3 text-[#6B6A67]">AcmeCorp Inc. ↔ LexisTech LLC</td>
              <td className="px-4 py-3 text-[#6B6A67]">Jan 15, 2024</td>
              <td className="px-4 py-3 text-[#6B6A67]">Delaware</td>
              <td className="px-4 py-3"><span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] text-amber-700">Broad non-compete</span></td>
            </tr>
            <tr className="hover:bg-[#F5F4F0]">
              <td className="px-4 py-3 font-medium text-[#1A1A18]">Employment_Agreement_v3.docx</td>
              <td className="px-4 py-3 text-[#6B6A67]">Employer Corp ↔ John Doe</td>
              <td className="px-4 py-3 text-[#6B6A67]">Mar 1, 2024</td>
              <td className="px-4 py-3 text-[#6B6A67]">New York</td>
              <td className="px-4 py-3"><span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] text-emerald-700">No issues</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
