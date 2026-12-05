import DomainQuadrant from "./DomainQuadrant";

export default async function DomainGrid({ domains }: { domains: Domain[] }) {
  return (
    <div className="grid grid-cols-2 grid-rows-2 w-4/5">
      {domains.map((domain: Domain) => (
        <DomainQuadrant key={domain.id} domain={domain} />
      ))}
    </div>
  );
}
