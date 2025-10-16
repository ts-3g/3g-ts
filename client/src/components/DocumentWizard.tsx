import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  type DocumentTemplate,
  type TemplateField,
  documentTemplates,
  getTemplateById,
  type DocumentTemplateType,
} from "@shared/document-templates";
import { ChevronLeft, ChevronRight, FileText, Check } from "lucide-react";

interface DocumentWizardProps {
  onComplete?: (documentId: string) => void;
  onCancel?: () => void;
}

export default function DocumentWizard({ onComplete, onCancel }: DocumentWizardProps) {
  const [step, setStep] = useState<"select" | "fill" | "review">("select");
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Template selection step
  if (step === "select") {
    return (
      <Card data-testid="card-template-selection">
        <CardHeader>
          <CardTitle>Wybierz Szablon Dokumentu</CardTitle>
          <CardDescription>
            Wybierz typ dokumentu zgodny z CWA 18150:2024 i innymi standardami C-UAS
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {documentTemplates.map((template) => (
            <Card
              key={template.id}
              className="cursor-pointer hover-elevate active-elevate-2 transition-all"
              onClick={() => {
                setSelectedTemplate(template);
                setStep("fill");
              }}
              data-testid={`card-template-${template.id}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <CardTitle className="text-base">{template.name}</CardTitle>
                    <CardDescription className="text-sm mt-1">
                      {template.description}
                    </CardDescription>
                  </div>
                  <FileText className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="pb-3">
                <div className="flex flex-wrap gap-1">
                  {template.supportedStandards.map((standard) => (
                    <span
                      key={standard}
                      className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md"
                    >
                      {standard}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
        {onCancel && (
          <CardFooter>
            <Button variant="outline" onClick={onCancel} data-testid="button-cancel-wizard">
              Anuluj
            </Button>
          </CardFooter>
        )}
      </Card>
    );
  }

  // Form filling step
  if (step === "fill" && selectedTemplate) {
    return (
      <DocumentForm
        template={selectedTemplate}
        onComplete={(data) => {
          setFormData(data);
          setStep("review");
        }}
        onBack={() => {
          setSelectedTemplate(null);
          setStep("select");
        }}
        onCancel={onCancel}
      />
    );
  }

  // Review and submit step
  if (step === "review" && selectedTemplate) {
    return (
      <ReviewStep
        template={selectedTemplate}
        formData={formData}
        onEdit={() => setStep("fill")}
        onSubmit={async (title) => {
          const document = {
            title,
            type: selectedTemplate.category,
            templateType: selectedTemplate.id,
            templateData: JSON.stringify(formData),
            supportedStandards: selectedTemplate.supportedStandards,
            status: "draft" as const,
          };

          try {
            const response = await apiRequest("POST", "/api/documents", document);

            const result = await response.json();
            
            await queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
            
            toast({
              title: "Dokument utworzony",
              description: `Dokument "${title}" został pomyślnie utworzony`,
            });

            if (onComplete) {
              onComplete(result.id);
            }
          } catch (error) {
            toast({
              title: "Błąd",
              description: "Nie udało się utworzyć dokumentu",
              variant: "destructive",
            });
          }
        }}
        onCancel={onCancel}
      />
    );
  }

  return null;
}

interface DocumentFormProps {
  template: DocumentTemplate;
  onComplete: (data: Record<string, any>) => void;
  onBack: () => void;
  onCancel?: () => void;
}

function DocumentForm({ template, onComplete, onBack, onCancel }: DocumentFormProps) {
  // Build dynamic schema from template fields
  const buildSchema = () => {
    const schemaFields: Record<string, z.ZodType<any>> = {};
    
    template.requiredFields.forEach((field) => {
      if (field.validation) {
        schemaFields[field.id] = field.validation;
      } else {
        // Default validations based on type
        switch (field.type) {
          case "text":
            schemaFields[field.id] = z.string().min(1, `${field.label} jest wymagane`);
            break;
          case "textarea":
            schemaFields[field.id] = z.string().min(1, `${field.label} jest wymagane`);
            break;
          case "number":
            schemaFields[field.id] = z.coerce.number();
            break;
          case "date":
            schemaFields[field.id] = z.string().min(1, "Data jest wymagana");
            break;
          case "select":
            schemaFields[field.id] = z.string().min(1, "Wybierz opcję");
            break;
          case "multiselect":
            schemaFields[field.id] = z.array(z.string()).min(1, "Wybierz przynajmniej jedną opcję");
            break;
          case "checkbox":
            schemaFields[field.id] = z.boolean();
            break;
        }
      }
    });

    template.optionalFields?.forEach((field) => {
      if (field.validation) {
        schemaFields[field.id] = field.validation.optional();
      } else {
        schemaFields[field.id] = z.any().optional();
      }
    });

    return z.object(schemaFields);
  };

  const formSchema = buildSchema();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    onComplete(data);
  };

  const allFields = [
    ...template.requiredFields,
    ...(template.optionalFields || []),
  ];

  return (
    <Card data-testid="card-document-form">
      <CardHeader>
        <CardTitle>{template.name}</CardTitle>
        <CardDescription>{template.description}</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {allFields.map((field) => (
              <FormField
                key={field.id}
                control={form.control}
                name={field.id as any}
                render={({ field: formField }) => (
                  <FormItem>
                    <FormLabel>{field.label}</FormLabel>
                    <FormControl>
                      {renderField(field, formField)}
                    </FormControl>
                    {field.helpText && (
                      <FormDescription>{field.helpText}</FormDescription>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </CardContent>
          <CardFooter className="flex justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              data-testid="button-back"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Wstecz
            </Button>
            <div className="flex gap-2">
              {onCancel && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onCancel}
                  data-testid="button-cancel"
                >
                  Anuluj
                </Button>
              )}
              <Button type="submit" data-testid="button-next">
                Dalej
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

function renderField(templateField: TemplateField, formField: any) {
  switch (templateField.type) {
    case "text":
      return (
        <Input
          {...formField}
          placeholder={templateField.placeholder}
          data-testid={`input-${templateField.id}`}
        />
      );
    
    case "textarea":
      return (
        <Textarea
          {...formField}
          placeholder={templateField.placeholder}
          rows={4}
          data-testid={`textarea-${templateField.id}`}
        />
      );
    
    case "number":
      return (
        <Input
          {...formField}
          type="number"
          placeholder={templateField.placeholder}
          onChange={(e) => formField.onChange(parseFloat(e.target.value))}
          data-testid={`input-${templateField.id}`}
        />
      );
    
    case "date":
      return (
        <Input
          {...formField}
          type="date"
          data-testid={`input-${templateField.id}`}
        />
      );
    
    case "select":
      return (
        <Select
          onValueChange={formField.onChange}
          defaultValue={formField.value}
        >
          <SelectTrigger data-testid={`select-${templateField.id}`}>
            <SelectValue placeholder="Wybierz opcję" />
          </SelectTrigger>
          <SelectContent>
            {templateField.options?.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    
    case "multiselect":
      return (
        <div className="space-y-2">
          {templateField.options?.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                checked={formField.value?.includes(option.value)}
                onCheckedChange={(checked) => {
                  const current = formField.value || [];
                  if (checked) {
                    formField.onChange([...current, option.value]);
                  } else {
                    formField.onChange(
                      current.filter((val: string) => val !== option.value)
                    );
                  }
                }}
                data-testid={`checkbox-${templateField.id}-${option.value}`}
              />
              <label className="text-sm">{option.label}</label>
            </div>
          ))}
        </div>
      );
    
    case "checkbox":
      return (
        <div className="flex items-center space-x-2">
          <Checkbox
            checked={formField.value}
            onCheckedChange={formField.onChange}
            data-testid={`checkbox-${templateField.id}`}
          />
          <label className="text-sm">{templateField.placeholder}</label>
        </div>
      );
    
    default:
      return null;
  }
}

interface ReviewStepProps {
  template: DocumentTemplate;
  formData: Record<string, any>;
  onEdit: () => void;
  onSubmit: (title: string) => Promise<void>;
  onCancel?: () => void;
}

function ReviewStep({ template, formData, onEdit, onSubmit, onCancel }: ReviewStepProps) {
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(title);
    } finally {
      setIsSubmitting(false);
    }
  };

  const allFields = [
    ...template.requiredFields,
    ...(template.optionalFields || []),
  ];

  return (
    <Card data-testid="card-review">
      <CardHeader>
        <CardTitle>Przegląd Dokumentu</CardTitle>
        <CardDescription>
          Sprawdź poprawność danych przed utworzeniem dokumentu
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <FormLabel>Tytuł dokumentu</FormLabel>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Podaj tytuł dokumentu"
            className="mt-2"
            data-testid="input-document-title"
          />
        </div>

        <div className="border rounded-md p-4 space-y-3">
          <h3 className="font-semibold">Dane dokumentu:</h3>
          {allFields.map((field) => {
            const value = formData[field.id];
            if (value === undefined || value === null || value === "") return null;

            return (
              <div key={field.id} className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {field.label}:
                </p>
                <p className="text-sm" data-testid={`text-review-${field.id}`}>
                  {Array.isArray(value)
                    ? value.map((v) => field.options?.find((o) => o.value === v)?.label || v).join(", ")
                    : field.options?.find((o) => o.value === value)?.label || value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1">
          <span className="text-sm font-medium text-muted-foreground">Standardy:</span>
          {template.supportedStandards.map((standard) => (
            <span
              key={standard}
              className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md"
            >
              {standard}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onEdit}
          data-testid="button-edit"
        >
          Edytuj
        </Button>
        <div className="flex gap-2">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              data-testid="button-cancel-review"
            >
              Anuluj
            </Button>
          )}
          <Button
            onClick={handleSubmit}
            disabled={!title.trim() || isSubmitting}
            data-testid="button-create-document"
          >
            {isSubmitting ? (
              "Tworzenie..."
            ) : (
              <>
                <Check className="h-4 w-4 mr-1" />
                Utwórz Dokument
              </>
            )}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
