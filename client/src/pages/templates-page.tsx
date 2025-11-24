import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";
import { type Template, type Destination } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function TemplatesPage() {
  const [, setLocation] = useLocation();
  const [selectedDestinationId, setSelectedDestinationId] = useState<string>("all");
  const [selectedTemplateSlug, setSelectedTemplateSlug] = useState<string>("all");

  const destinationsQuery = useQuery<Destination[]>({
    queryKey: ["/api/destinations"],
  });

  const templatesQuery = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  if (destinationsQuery.isLoading || templatesQuery.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const destinations = destinationsQuery.data || [];
  const allTemplates = templatesQuery.data || [];

  // Get destinations that have at least one template
  const destinationsWithTemplates = destinations.filter(destination =>
    allTemplates.some(template => template.destinationId === destination.id)
  );

  // Filter templates by destination and template slug
  const filteredTemplates = allTemplates.filter(template => {
    const matchesDestination = selectedDestinationId === "all" || template.destinationId === parseInt(selectedDestinationId);
    const matchesTemplate = selectedTemplateSlug === "all" || template.slug === selectedTemplateSlug;
    return matchesDestination && matchesTemplate;
  });

  // Get destination name by ID
  const getDestinationName = (destinationId: number | null) => {
    if (!destinationId) return "Unknown";
    return destinations.find(d => d.id === destinationId)?.name || "Unknown";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Landing Page Templates
        </h1>
        <p className="text-gray-600 mt-2">
          Choose from our professionally designed templates optimized for conversions
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={selectedDestinationId} onValueChange={setSelectedDestinationId}>
          <SelectTrigger className="w-[180px] bg-white" data-testid="select-destination-filter">
            <SelectValue placeholder="Destination" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Destinations</SelectItem>
            {destinationsWithTemplates.map((destination) => (
              <SelectItem key={destination.id} value={destination.id.toString()}>
                {destination.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedTemplateSlug} onValueChange={setSelectedTemplateSlug}>
          <SelectTrigger className="w-[180px] bg-white" data-testid="select-template-filter">
            <SelectValue placeholder="Template" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Templates</SelectItem>
            {allTemplates.map((template) => (
              <SelectItem key={template.id} value={template.slug}>
                {template.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Templates Table */}
      <Card>
        <div className="divide-y">
          {filteredTemplates.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              No templates available.
            </div>
          ) : (
            filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="p-6 hover:bg-gray-50 transition-colors"
                data-testid={`template-row-${template.slug}`}
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* Template Name - 4 columns */}
                  <div className="col-span-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {template.name}
                      </h3>
                      {template.isActive && (
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Active
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Description - 5 columns */}
                  <div className="col-span-5">
                    {template.description && (
                      <p className="text-sm text-gray-600">{template.description}</p>
                    )}
                    {template.features && template.features.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {template.features.slice(0, 3).map((feature, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions - 3 columns */}
                  <div className="col-span-3 flex justify-end">
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        const destination = destinations.find(d => d.id === template.destinationId);
                        const destinationSlug = destination?.slug || 'telegram';
                        setLocation(`/channels/new?template=${template.slug}&destination=${destinationSlug}`);
                      }}
                      data-testid={`button-use-${template.slug}`}
                    >
                      Use Template
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
