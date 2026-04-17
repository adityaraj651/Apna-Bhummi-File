
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Wand2, ImagePlus, Save, ChevronLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import { generatePropertyDescription } from '@/ai/flows/generate-property-description-flow';

export default function NewListingPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    areaSize: '',
    areaUnit: 'sq ft',
    propertyType: 'Residential Plot',
    featuresAndAmenities: '',
    description: '',
    sellingPoints: '',
    targetAudience: '',
    investmentPotential: '',
  });

  const handleGenerateAI = async () => {
    if (!formData.location || !formData.areaSize || !formData.featuresAndAmenities) {
      toast({
        variant: "destructive",
        title: "Missing Info",
        description: "Please fill in location, area size, and features first.",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generatePropertyDescription({
        location: formData.location,
        areaSize: parseFloat(formData.areaSize),
        areaUnit: formData.areaUnit,
        propertyType: formData.propertyType,
        featuresAndAmenities: formData.featuresAndAmenities,
        sellingPoints: formData.sellingPoints,
        targetAudience: formData.targetAudience,
        investmentPotential: formData.investmentPotential,
      });

      if (result?.description) {
        setFormData(prev => ({ ...prev, description: result.description }));
        toast({ title: "AI Generated Description!", description: "Review and edit as needed." });
      }
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Could not generate description at this time." });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Property Saved!", description: "Your listing is now live on Apna Bhummi." });
    router.push('/admin/listings');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link href="/admin/listings" className="flex items-center text-primary font-medium hover:underline">
        <ChevronLeft className="h-4 w-4 mr-1" />
        Back to Listings
      </Link>

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">New Land Listing</h2>
          <p className="text-muted-foreground">Add a new property to your public catalog.</p>
        </div>
        <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90">
          <Save className="h-4 w-4 mr-2" />
          Publish Listing
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Basic Info */}
        <div className="md:col-span-2 space-y-6">
          <Card className="border-muted">
            <CardHeader>
              <CardTitle className="font-headline">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Property Title</Label>
                <Input 
                  placeholder="e.g. Scenic Residential Plot in Ooty" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input 
                    placeholder="City, District, State" 
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <Select value={formData.propertyType} onValueChange={v => setFormData({...formData, propertyType: v})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Residential Plot">Residential Plot</SelectItem>
                      <SelectItem value="Agricultural Land">Agricultural Land</SelectItem>
                      <SelectItem value="Commercial Site">Commercial Site</SelectItem>
                      <SelectItem value="Industrial Plot">Industrial Plot</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Area Size</Label>
                  <Input 
                    type="number" 
                    placeholder="1200" 
                    value={formData.areaSize}
                    onChange={e => setFormData({...formData, areaSize: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Unit</Label>
                  <Select value={formData.areaUnit} onValueChange={v => setFormData({...formData, areaUnit: v})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sq ft">sq ft</SelectItem>
                      <SelectItem value="sq meters">sq meters</SelectItem>
                      <SelectItem value="acres">acres</SelectItem>
                      <SelectItem value="hectares">hectares</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Price (₹)</Label>
                  <Input 
                    type="number" 
                    placeholder="5000000" 
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-muted bg-accent/5">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">AI Property Description</CardTitle>
                <CardDescription>Use GenAI to write a professional description.</CardDescription>
              </div>
              <Button 
                type="button" 
                onClick={handleGenerateAI} 
                disabled={isGenerating}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {isGenerating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Wand2 className="h-4 w-4 mr-2" />}
                Generate
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Features & Amenities (Comma separated)</Label>
                <Input 
                  placeholder="Water access, near highway, mountain views..." 
                  value={formData.featuresAndAmenities}
                  onChange={e => setFormData({...formData, featuresAndAmenities: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea 
                  rows={8} 
                  placeholder="The description will appear here..."
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="border-muted">
            <CardHeader>
              <CardTitle className="font-headline">Images</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-muted rounded-xl p-8 text-center space-y-2 cursor-pointer hover:bg-muted/30 transition-colors">
                <ImagePlus className="h-8 w-8 mx-auto text-muted-foreground" />
                <p className="text-sm font-bold">Upload Photos</p>
                <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="aspect-square bg-muted rounded-lg"></div>
                <div className="aspect-square bg-muted rounded-lg"></div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-muted">
            <CardHeader>
              <CardTitle className="font-headline">Extra Details (Optional)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Unique Selling Points</Label>
                <Input 
                  placeholder="Corner plot, high elevation..." 
                  value={formData.sellingPoints}
                  onChange={e => setFormData({...formData, sellingPoints: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Target Audience</Label>
                <Input 
                  placeholder="Developers, Farmers..." 
                  value={formData.targetAudience}
                  onChange={e => setFormData({...formData, targetAudience: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Investment Potential</Label>
                <Input 
                  placeholder="Upcoming metro station nearby..." 
                  value={formData.investmentPotential}
                  onChange={e => setFormData({...formData, investmentPotential: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>
        </div>

      </form>
    </div>
  );
}
