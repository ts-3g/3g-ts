import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, BookOpen, FileText, AlertTriangle, Building2, Plane, Zap, Users, MapPin } from "lucide-react";

type Standard = {
  id: string;
  code: string;
  title: string;
  description: string;
  category: string;
  organization: string;
  publicationDate: string;
  applicableScenarios: string[];
};

type Scenario = {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  threatLevel: string;
};

const scenarioIcons: Record<string, any> = {
  "SC1": Building2,
  "SC2": Plane,
  "SC3": Zap,
  "SC4": Building2,
  "SC5": Users,
  "SC6": Users,
  "SC7": Users,
  "SC8": Shield,
  "SC9": MapPin,
  "SC10": MapPin,
};

const threatLevelColors: Record<string, string> = {
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const categoryColors: Record<string, string> = {
  testing: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  operational: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  certification: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  military: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
};

export default function StandardsLibrary() {
  const { data: standardsData, isLoading: standardsLoading } = useQuery<{ standards: Standard[] }>({
    queryKey: ["/api/standards"],
  });

  const { data: scenariosData, isLoading: scenariosLoading } = useQuery<{ scenarios: Scenario[] }>({
    queryKey: ["/api/scenarios"],
  });

  const standards = standardsData?.standards || [];
  const scenarios = scenariosData?.scenarios || [];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Biblioteka Standardów C-UAS</h1>
              <p className="text-muted-foreground">Normy, metodologie i scenariusze testowe dla systemów antydronowych</p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="standards" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="standards" data-testid="tab-standards">
              Standardy i normy
            </TabsTrigger>
            <TabsTrigger value="scenarios" data-testid="tab-scenarios">
              Scenariusze testowe
            </TabsTrigger>
          </TabsList>

          <TabsContent value="standards" className="space-y-4">
            {standardsLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Ładowanie standardów...</p>
              </div>
            ) : standards.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Brak standardów w bazie danych.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Skontaktuj się z administratorem, aby załadować dane standardów.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {standards.map((standard) => (
                  <Card key={standard.id} className="hover-elevate active-elevate-2" data-testid={`card-standard-${standard.code}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={categoryColors[standard.category] || "bg-gray-100 text-gray-800"}>
                              {standard.category}
                            </Badge>
                            <Badge variant="outline">{standard.organization}</Badge>
                          </div>
                          <CardTitle className="text-xl">{standard.code}</CardTitle>
                          <CardDescription className="mt-2">{standard.title}</CardDescription>
                        </div>
                        <FileText className="h-8 w-8 text-muted-foreground" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{standard.description}</p>
                      {standard.applicableScenarios && standard.applicableScenarios.length > 0 && (
                        <div className="border-t pt-4">
                          <p className="text-sm font-medium mb-2">Zastosowanie:</p>
                          <div className="flex flex-wrap gap-2">
                            {standard.applicableScenarios.map((scenario) => (
                              <Badge key={scenario} variant="secondary" className="text-xs">
                                {scenario}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="mt-4 flex gap-2">
                        <Button variant="default" size="sm" data-testid={`button-view-${standard.code}`}>
                          Podgląd standardu
                        </Button>
                        {standard.publicationDate && (
                          <span className="text-xs text-muted-foreground self-center">
                            Publikacja: {new Date(standard.publicationDate).toLocaleDateString('pl-PL')}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="scenarios" className="space-y-4">
            {scenariosLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Ładowanie scenariuszy...</p>
              </div>
            ) : scenarios.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Brak scenariuszy w bazie danych.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Skontaktuj się z administratorem, aby załadować scenariusze CWA 18150:2024.
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {scenarios.map((scenario) => {
                  const Icon = scenarioIcons[scenario.code] || Shield;
                  return (
                    <Card key={scenario.id} className="hover-elevate active-elevate-2" data-testid={`card-scenario-${scenario.code}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">{scenario.code}</Badge>
                              <Badge className={threatLevelColors[scenario.threatLevel] || "bg-gray-100 text-gray-800"}>
                                {scenario.threatLevel}
                              </Badge>
                            </div>
                            <CardTitle className="text-lg">{scenario.name}</CardTitle>
                            <CardDescription className="mt-1 text-xs">{scenario.category}</CardDescription>
                          </div>
                          <Icon className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{scenario.description}</p>
                        <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-${scenario.code}`}>
                          Zobacz wymagania
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
