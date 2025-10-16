import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Eye, Share2, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DocumentCardProps {
  title: string;
  type: string;
  status: "current" | "expired" | "draft";
  lastUpdated: string;
  size?: string;
}

export default function DocumentCard({ title, type, status, lastUpdated, size }: DocumentCardProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "current":
        return "default";
      case "expired":
        return "destructive";
      case "draft":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const handleDownload = () => {
    console.log(`Download document: ${title}`);
  };

  const handleView = () => {
    console.log(`View document: ${title}`);
  };

  const handleShare = () => {
    console.log(`Share document: ${title}`);
  };

  return (
    <Card className="p-6 hover-elevate transition-all" data-testid={`card-document-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-4 mb-4">
        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <FileText className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground mb-1 truncate">{title}</h3>
          <p className="text-sm text-muted-foreground">{type}</p>
        </div>
        <Badge variant={getStatusVariant(status)} data-testid={`badge-status-${status}`}>
          {status}
        </Badge>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
        <span>Updated: {lastUpdated}</span>
        {size && <span>{size}</span>}
      </div>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={handleView}
          className="flex-1"
          data-testid="button-view-document"
        >
          <Eye className="h-4 w-4 mr-2" />
          View
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={handleDownload}
          data-testid="button-download-document"
        >
          <Download className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={handleShare}
          data-testid="button-share-document"
        >
          <Share2 className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
