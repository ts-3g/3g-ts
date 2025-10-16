import DocumentCard from '../DocumentCard';

export default function DocumentCardExample() {
  return (
    <div className="p-8 bg-background max-w-md">
      <DocumentCard
        title="Anti-Drone Policy 2025"
        type="Security Policy"
        status="current"
        lastUpdated="2025-01-15"
        size="2.4 MB"
      />
    </div>
  );
}
