import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import DocumentWizard from "@/components/DocumentWizard";
import { FileText, Plus, Filter, Calendar, Tag } from "lucide-react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import type { Document } from "@shared/schema";

export default function Documents() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const { data, isLoading } = useQuery<{ documents: Document[] }>({
    queryKey: ["/api/documents"],
  });

  const documents = data?.documents || [];

  // Apply filters
  const filteredDocuments = documents.filter((doc) => {
    if (filterType !== "all" && doc.type !== filterType) return false;
    if (filterStatus !== "all" && doc.status !== filterStatus) return false;
    return true;
  });

  // Group by status
  const draftDocuments = filteredDocuments.filter((doc) => doc.status === "draft");
  const currentDocuments = filteredDocuments.filter((doc) => doc.status === "current");
  const expiredDocuments = filteredDocuments.filter((doc) => doc.status === "expired");

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dokumenty C-UAS</h1>
          <p className="text-muted-foreground mt-1">
            Zarządzaj dokumentacją zgodności z CWA 18150:2024
          </p>
        </div>
        <Button onClick={() => setIsWizardOpen(true)} data-testid="button-create-document">
          <Plus className="h-4 w-4 mr-2" />
          Nowy Dokument
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filtry
          </CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">Typ dokumentu</label>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger data-testid="select-filter-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie typy</SelectItem>
                <SelectItem value="policy">Polityki</SelectItem>
                <SelectItem value="testing">Dokumenty testowe</SelectItem>
                <SelectItem value="training">Szkolenia</SelectItem>
                <SelectItem value="compliance">Zgodność</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger data-testid="select-filter-status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie statusy</SelectItem>
                <SelectItem value="draft">Wersje robocze</SelectItem>
                <SelectItem value="current">Aktualne</SelectItem>
                <SelectItem value="expired">Wygasłe</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Documents Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" data-testid="tab-all">
            Wszystkie ({filteredDocuments.length})
          </TabsTrigger>
          <TabsTrigger value="draft" data-testid="tab-draft">
            Robocze ({draftDocuments.length})
          </TabsTrigger>
          <TabsTrigger value="current" data-testid="tab-current">
            Aktualne ({currentDocuments.length})
          </TabsTrigger>
          <TabsTrigger value="expired" data-testid="tab-expired">
            Wygasłe ({expiredDocuments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-4">
          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              Ładowanie dokumentów...
            </div>
          ) : filteredDocuments.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Brak dokumentów</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setIsWizardOpen(true)}
                  data-testid="button-create-first-document"
                >
                  Utwórz pierwszy dokument
                </Button>
              </CardContent>
            </Card>
          ) : (
            <DocumentList documents={filteredDocuments} />
          )}
        </TabsContent>

        <TabsContent value="draft" className="space-y-4 mt-4">
          <DocumentList documents={draftDocuments} />
        </TabsContent>

        <TabsContent value="current" className="space-y-4 mt-4">
          <DocumentList documents={currentDocuments} />
        </TabsContent>

        <TabsContent value="expired" className="space-y-4 mt-4">
          <DocumentList documents={expiredDocuments} />
        </TabsContent>
      </Tabs>

      {/* Wizard Dialog */}
      <Dialog open={isWizardOpen} onOpenChange={setIsWizardOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Kreator Dokumentu</DialogTitle>
            <DialogDescription>
              Utwórz nowy dokument zgodny z wybranym standardem C-UAS
            </DialogDescription>
          </DialogHeader>
          <DocumentWizard
            onComplete={() => setIsWizardOpen(false)}
            onCancel={() => setIsWizardOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface DocumentListProps {
  documents: Document[];
}

function DocumentList({ documents }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">Brak dokumentów w tej kategorii</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {documents.map((doc) => (
        <DocumentCard key={doc.id} document={doc} />
      ))}
    </div>
  );
}

interface DocumentCardProps {
  document: Document;
}

function DocumentCard({ document }: DocumentCardProps) {
  const statusConfig = {
    draft: { label: "Wersja robocza", variant: "secondary" as const },
    current: { label: "Aktualny", variant: "default" as const },
    expired: { label: "Wygasły", variant: "destructive" as const },
  };

  const typeConfig: Record<string, string> = {
    policy: "Polityka",
    testing: "Dokument testowy",
    training: "Szkolenie",
    compliance: "Zgodność",
    procedure: "Procedura",
    registry: "Rejestr",
    plan: "Plan",
  };

  const status = statusConfig[document.status as keyof typeof statusConfig] || statusConfig.draft;
  const typeName = typeConfig[document.type] || document.type;

  return (
    <Card
      className="hover-elevate active-elevate-2 cursor-pointer transition-all"
      data-testid={`card-document-${document.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg line-clamp-2">{document.title}</CardTitle>
          <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
        </div>
        <CardDescription className="flex items-center gap-2 flex-wrap">
          <Badge variant={status.variant} data-testid={`badge-status-${document.id}`}>
            {status.label}
          </Badge>
          <span className="text-xs text-muted-foreground">•</span>
          <span className="text-xs">{typeName}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {document.templateType && (
          <div className="flex items-center gap-2 text-sm">
            <Tag className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground text-xs">
              {document.templateType.replace(/_/g, " ")}
            </span>
          </div>
        )}
        
        {document.supportedStandards && document.supportedStandards.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {document.supportedStandards.map((standard) => (
              <span
                key={standard}
                className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md"
                data-testid={`badge-standard-${standard}`}
              >
                {standard}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
          <Calendar className="h-3 w-3" />
          <span data-testid={`text-date-${document.id}`}>
            {format(new Date(document.updatedAt), "dd MMM yyyy", { locale: pl })}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
