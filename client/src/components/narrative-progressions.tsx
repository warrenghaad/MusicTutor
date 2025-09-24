import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { BookOpen, Image, Wand2, Music, Clock } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface NarrativeProgression {
  id: string;
  userId: string;
  type: "story" | "image";
  title: string;
  sourceContent: string;
  key: string;
  complexity: string;
  style: string;
  generatedProgression: any;
  createdAt: string;
}

const storyFormSchema = z.object({
  storyText: z.string().min(10, "Story must be at least 10 characters"),
  key: z.string().default("C"),
  complexity: z.enum(["beginner", "intermediate", "advanced"]).default("intermediate"),
  numSections: z.number().int().min(1).max(8).default(4),
  includeTransitions: z.boolean().default(true),
});

const imageFormSchema = z.object({
  imageUrls: z.string().url("Please enter a valid image URL"),
  key: z.string().default("G"),
  style: z.string().default("cinematic"),
  transitionType: z.enum(["smooth", "dramatic", "minimal"]).default("smooth"),
});

interface NarrativeProgressionsProps {
  lessonId: string;
  instrumentId?: string;
}

export default function NarrativeProgressions({ lessonId, instrumentId }: NarrativeProgressionsProps) {
  const [activeTab, setActiveTab] = useState<"story" | "image">("story");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch existing progressions
  const { data: progressions = [], isLoading } = useQuery<NarrativeProgression[]>({
    queryKey: ["narrative-progressions", lessonId],
    queryFn: () => fetch(`/api/lessons/${lessonId}/narrative-progressions`).then(res => res.json()),
  });

  // Story form
  const storyForm = useForm<z.infer<typeof storyFormSchema>>({
    resolver: zodResolver(storyFormSchema),
    defaultValues: {
      storyText: "",
      key: "C",
      complexity: "intermediate",
      numSections: 4,
      includeTransitions: true,
    },
  });

  // Image form
  const imageForm = useForm<z.infer<typeof imageFormSchema>>({
    resolver: zodResolver(imageFormSchema),
    defaultValues: {
      imageUrls: "",
      key: "G",
      style: "cinematic",
      transitionType: "smooth",
    },
  });

  // Story to chord mutation
  const storyMutation = useMutation({
    mutationFn: async (data: z.infer<typeof storyFormSchema>) => {
      const response = await apiRequest("POST", "/api/film-score/story", {
        userId: "user1", // In a real app, get from auth
        ...data,
        lessonId,
        instrumentId,
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Chord progression generated from your story.",
      });
      queryClient.invalidateQueries({ queryKey: ["narrative-progressions", lessonId] });
      storyForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate chord progression",
        variant: "destructive",
      });
    },
  });

  // Image to chord mutation
  const imageMutation = useMutation({
    mutationFn: async (data: z.infer<typeof imageFormSchema>) => {
      const response = await apiRequest("POST", "/api/film-score/image", {
        userId: "user1", // In a real app, get from auth
        imageUrls: [data.imageUrls], // Convert single URL to array
        key: data.key,
        style: data.style,
        transitionType: data.transitionType,
        lessonId,
        instrumentId,
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Chord progression generated from your image.",
      });
      queryClient.invalidateQueries({ queryKey: ["narrative-progressions", lessonId] });
      imageForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate chord progression",
        variant: "destructive",
      });
    },
  });

  const onStorySubmit = (data: z.infer<typeof storyFormSchema>) => {
    storyMutation.mutate(data);
  };

  const onImageSubmit = (data: z.infer<typeof imageFormSchema>) => {
    imageMutation.mutate(data);
  };

  const renderProgression = (progression: NarrativeProgression) => {
    const content = progression.generatedProgression;
    
    return (
      <Card key={progression.id} className="mb-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {progression.type === "story" ? (
                <BookOpen className="w-4 h-4 text-blue-500" />
              ) : (
                <Image className="w-4 h-4 text-green-500" />
              )}
              <CardTitle className="text-lg">{progression.title}</CardTitle>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">{progression.key}</Badge>
              <Badge variant="secondary">{progression.complexity}</Badge>
            </div>
          </div>
          <CardDescription>
            {progression.type === "story" ? "Generated from story" : "Generated from image"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {progression.type === "story" && content.narrative_breakdown && (
              <div>
                <h4 className="font-semibold mb-2">Narrative Breakdown:</h4>
                <div className="space-y-2">
                  {content.narrative_breakdown.map((section: any, index: number) => (
                    <div key={index} className="bg-muted p-3 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{section.section}</span>
                        <Badge variant="outline" className="text-xs">{section.emotion}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {section.progression?.map((chord: string, chordIndex: number) => (
                          <Badge key={chordIndex} variant="secondary" className="text-xs">
                            {chord}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {progression.type === "image" && content.image_breakdown && (
              <div>
                <h4 className="font-semibold mb-2">Image Analysis:</h4>
                <div className="space-y-2">
                  {content.image_breakdown.map((analysis: any, index: number) => (
                    <div key={index} className="bg-muted p-3 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">Image {analysis.image}</span>
                        <Badge variant="outline" className="text-xs">{analysis.detected_mood}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {analysis.progression?.map((chord: string, chordIndex: number) => (
                          <Badge key={chordIndex} variant="secondary" className="text-xs">
                            {chord}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {content.tips && (
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Tips:</strong> {content.tips}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Wand2 className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-semibold">Creative Chord Progressions</h3>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Story to Chord Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>Story to Chords</span>
            </CardTitle>
            <CardDescription>
              Tell a story and we'll create a chord progression that matches its emotional journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...storyForm}>
              <form onSubmit={storyForm.handleSubmit(onStorySubmit)} className="space-y-4">
                <FormField
                  control={storyForm.control}
                  name="storyText"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Story</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Once upon a time, a young explorer ventured into a dark forest..."
                          className="min-h-[100px]"
                          data-testid="textarea-story"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={storyForm.control}
                    name="key"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Key</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-story-key">
                              <SelectValue placeholder="Select key" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {["C", "D", "E", "F", "G", "A", "B"].map((key) => (
                              <SelectItem key={key} value={key}>{key}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={storyForm.control}
                    name="complexity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Complexity</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-story-complexity">
                              <SelectValue placeholder="Select complexity" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={storyMutation.isPending}
                  data-testid="button-generate-story"
                >
                  {storyMutation.isPending ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Music className="w-4 h-4 mr-2" />
                      Generate from Story
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Image to Chord Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Image className="w-4 h-4" />
              <span>Image to Chords</span>
            </CardTitle>
            <CardDescription>
              Share an image URL and we'll analyze its mood to create matching chord progressions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...imageForm}>
              <form onSubmit={imageForm.handleSubmit(onImageSubmit)} className="space-y-4">
                <FormField
                  control={imageForm.control}
                  name="imageUrls"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image URL</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://example.com/your-image.jpg"
                          data-testid="input-image-url"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={imageForm.control}
                    name="key"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Key</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-image-key">
                              <SelectValue placeholder="Select key" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {["C", "D", "E", "F", "G", "A", "B"].map((key) => (
                              <SelectItem key={key} value={key}>{key}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={imageForm.control}
                    name="style"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Style</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-image-style">
                              <SelectValue placeholder="Select style" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="cinematic">Cinematic</SelectItem>
                            <SelectItem value="classical">Classical</SelectItem>
                            <SelectItem value="jazz">Jazz</SelectItem>
                            <SelectItem value="ambient">Ambient</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={imageMutation.isPending}
                  data-testid="button-generate-image"
                >
                  {imageMutation.isPending ? (
                    <>
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Music className="w-4 h-4 mr-2" />
                      Generate from Image
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      {/* Generated Progressions */}
      {progressions.length > 0 && (
        <div className="mt-8">
          <h4 className="text-lg font-semibold mb-4">Your Generated Progressions</h4>
          <div className="space-y-4">
            {progressions.map(renderProgression)}
          </div>
        </div>
      )}
      
      {isLoading && (
        <div className="text-center py-8">
          <Clock className="w-6 h-6 animate-spin mx-auto mb-2" />
          <p className="text-muted-foreground">Loading your progressions...</p>
        </div>
      )}
    </div>
  );
}