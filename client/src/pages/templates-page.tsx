import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Eye, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";
import { type TemplateCategory, type Template } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function TemplatesPage() {
  const [, setLocation] = useLocation();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const categoriesQuery = useQuery<TemplateCategory[]>({
    queryKey: ["/api/template-categories"],
  });

  const templatesQuery = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  if (categoriesQuery.isLoading || templatesQuery.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const categories = categoriesQuery.data || [];
  const allTemplates = templatesQuery.data || [];

  // Filter templates by selected category (null = show all)
  const filteredTemplates = selectedCategoryId === null 
    ? allTemplates 
    : allTemplates.filter(t => t.categoryId === selectedCategoryId);

  // Get category name by ID
  const getCategoryName = (categoryId: number) => {
    return categories.find(c => c.id === categoryId)?.name || "Unknown";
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

      {/* Category Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          variant={selectedCategoryId === null ? "default" : "outline"}
          onClick={() => setSelectedCategoryId(null)}
          className={selectedCategoryId === null ? "bg-blue-600 hover:bg-blue-700" : ""}
          data-testid="filter-all-templates"
        >
          All Templates
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategoryId === category.id ? "default" : "outline"}
            onClick={() => setSelectedCategoryId(category.id)}
            className={selectedCategoryId === category.id ? "bg-blue-600 hover:bg-blue-700" : ""}
            data-testid={`filter-category-${category.slug}`}
          >
            {category.name}
          </Button>
        ))}
      </div>

      {/* Templates Table/List */}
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
                <div className="flex items-center justify-between gap-6">
                  {/* Template Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {template.name}
                      </h3>
                      <Badge variant="outline" className="text-xs">
                        {getCategoryName(template.categoryId)}
                      </Badge>
                      {template.isActive && (
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Active
                        </Badge>
                      )}
                    </div>
                    {template.description && (
                      <p className="text-sm text-gray-600">{template.description}</p>
                    )}
                    {template.features && template.features.length > 0 && (
                      <div className="flex flex-wrap gap-2">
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

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`/channels/new?template=${template.slug}`, '_blank')}
                      data-testid={`button-preview-${template.slug}`}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => setLocation(`/channels/new?template=${template.slug}`)}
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
