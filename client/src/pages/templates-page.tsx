import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { type TemplateCategory, type Template } from "@shared/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import * as LucideIcons from "lucide-react";

export default function TemplatesPage() {
  const [, setLocation] = useLocation();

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

  // Get icon component dynamically with fallback
  const getIcon = (iconName: string | null) => {
    if (!iconName) {
      const DefaultIcon = LucideIcons.FileText;
      return <DefaultIcon className="h-5 w-5" />;
    }
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent && typeof IconComponent === 'function') {
      return <IconComponent className="h-5 w-5" />;
    }
    // Fallback if icon name not found
    const FallbackIcon = LucideIcons.FileText;
    return <FallbackIcon className="h-5 w-5" />;
  };

  // Group templates by category
  const templatesByCategory = allTemplates.reduce((acc, template) => {
    const categoryId = template.categoryId;
    if (!acc[categoryId]) {
      acc[categoryId] = [];
    }
    acc[categoryId].push(template);
    return acc;
  }, {} as Record<number, Template[]>);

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

      {categories.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No templates available yet.</p>
          </CardContent>
        </Card>
      ) : (
        <Tabs defaultValue={categories[0]?.slug} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            {categories.map((category) => (
              <TabsTrigger
                key={category.slug}
                value={category.slug}
                className="flex items-center gap-2"
                data-testid={`tab-category-${category.slug}`}
              >
                {getIcon(category.icon)}
                <span>{category.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => {
            const categoryTemplates = templatesByCategory[category.id] || [];

            return (
              <TabsContent key={category.slug} value={category.slug} className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-100">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h2>
                  {category.description && (
                    <p className="text-gray-600">{category.description}</p>
                  )}
                </div>

                {categoryTemplates.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <p className="text-gray-500">
                        No templates available in this category yet.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryTemplates.map((template) => (
                      <Card
                        key={template.slug}
                        className="overflow-hidden hover:shadow-lg transition-shadow"
                        data-testid={`template-card-${template.slug}`}
                      >
                        <CardHeader className="bg-gradient-to-br from-blue-50 to-purple-50">
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                          {template.description && (
                            <CardDescription className="text-sm">
                              {template.description}
                            </CardDescription>
                          )}
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                          {template.features && template.features.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-sm font-medium text-gray-700">Features:</p>
                              <ul className="space-y-1">
                                {template.features.map((feature, idx) => (
                                  <li
                                    key={idx}
                                    className="text-sm text-gray-600 flex items-center gap-2"
                                  >
                                    <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <Button
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                            onClick={() => setLocation(`/channels/new?template=${template.slug}`)}
                            data-testid={`button-use-template-${template.slug}`}
                          >
                            Use This Template
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      )}
    </div>
  );
}
