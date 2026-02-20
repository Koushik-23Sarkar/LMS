"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import {
  ChevronLeft,
  ChevronRight,
  Upload,
  Image as ImageIcon,
  DollarSign,
  Check,
  X,
  Loader2,
  AlertCircle,
  FileEdit,
  Sparkles,
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────
interface FormData {
  title: string;
  description: string;
  thumbnail: File | null;
  thumbnailPreview: string;
  amount: string;
}

interface FormErrors {
  title?: string;
  description?: string;
  thumbnail?: string;
  amount?: string;
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function CreateCourse() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Form state
  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    thumbnail: null,
    thumbnailPreview: "",
    amount: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ─── Handlers ──────────────────────────────────────────────────────────────
  const handleThumbnailSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, thumbnail: "Please upload an image file" }));
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, thumbnail: "Image must be less than 5MB" }));
      return;
    }

    // Generate preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        thumbnail: file,
        thumbnailPreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);

    setErrors((prev) => ({ ...prev, thumbnail: undefined }));
  };

  const validateStep = (stepNum: number): boolean => {
    const newErrors: FormErrors = {};

    if (stepNum === 1) {
      if (!formData.title.trim()) {
        newErrors.title = "Title is required";
      } else if (formData.title.length < 10) {
        newErrors.title = "Title must be at least 10 characters";
      }

      if (!formData.description.trim()) {
        newErrors.description = "Description is required";
      } else if (formData.description.length < 50) {
        newErrors.description = "Description must be at least 50 characters";
      }
    }

    if (stepNum === 2) {
      if (!formData.thumbnail) {
        newErrors.thumbnail = "Thumbnail is required";
      }
    }

    if (stepNum === 3) {
      if (!formData.amount) {
        newErrors.amount = "Price is required";
      } else {
        const price = parseFloat(formData.amount);
        if (isNaN(price) || price < 0) {
          newErrors.amount = "Please enter a valid price";
        } else if (price > 999.99) {
          newErrors.amount = "Maximum price is $999.99";
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // const uploadThumbnail = async (file: File): Promise<string> => {
  //   // TODO: Replace with actual upload to S3/Cloudinary
  //   // For now, convert to base64
  //   return new Promise((resolve) => {
  //     const reader = new FileReader();
  //     reader.onloadend = () => {
  //       resolve(reader.result as string);
  //     };
  //     reader.readAsDataURL(file);
  //   });
  // };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setLoading(true);
    setError("");

    try {
      // Upload thumbnail first
      // const thumbnailUrl = await uploadThumbnail(formData.thumbnail!);
      const inputData = new FormData();
      inputData.append("title", formData.title);
      inputData.append("description", formData.description);
      if (formData.thumbnail) {
        inputData.append("thumbnail", formData.thumbnail);
      }

      inputData.append("amount", formData.amount);

      // Create course
      const response = await fetch("/api/teacher/courses", {
        method: "POST",
        body: inputData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create course");
      }

      setSuccess(true);

      // Redirect after 2 seconds
      setTimeout(() => {
        router.push(`/teacher/courses/${data.data.id}`);
      }, 2000);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  // ─── Success Screen ────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-6">
        <Card className="bg-[#141418] border-[#242430] max-w-lg w-full">
          <CardContent className="pt-12 pb-10 px-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center mx-auto mb-6 animate-in zoom-in-50 duration-300">
              <Check className="w-8 h-8 text-emerald-400" strokeWidth={2.5} />
            </div>
            <h2 className="font-['Instrument_Serif'] text-2xl font-normal text-[#f0eee8] mb-3">
              Course Created Successfully!
            </h2>
            <p className="text-sm text-[#9895a0] leading-relaxed mb-6">
              Your course{" "}
              <span className="text-[#e8a845] font-medium">"{formData.title}"</span> has
              been created. Redirecting you to the course builder...
            </p>
            <Loader2 className="w-6 h-6 text-[#e8a845] animate-spin mx-auto" />
          </CardContent>
        </Card>
      </div>
    );
  }

  // ─── Main Form ─────────────────────────────────────────────────────────────
  const steps = [
    { num: 1, label: "Basics", icon: FileEdit },
    { num: 2, label: "Thumbnail", icon: ImageIcon },
    { num: 3, label: "Pricing", icon: DollarSign },
  ];

  const progressPercentage = (step / steps.length) * 100;

  return (
    <div className="min-h-screen bg-[#09090b] py-10 px-6">
      {/* Header */}
      <div className="max-w-3xl mx-auto mb-8">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-6 text-[#9895a0] hover:text-[#f0eee8] hover:bg-[#1a1a20] border border-[#242430] h-9 px-3 text-xs"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>

        <h1 className="font-['Instrument_Serif'] text-3xl font-normal text-[#f0eee8] mb-2">
          Create a New <span className="italic text-[#e8a845]">Course</span>
        </h1>
        <p className="text-sm text-[#9895a0]">
          Fill in the details below to publish your course on the platform
        </p>
      </div>

      {/* Progress Steps */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="relative">
          {/* Progress bar background */}
          <div className="absolute top-4 left-0 right-0 h-0.5 bg-[#242430]">
            <div
              className="h-full bg-[#e8a845] transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Steps */}
          <div className="relative flex justify-between">
            {steps.map((s, i) => {
              const StepIcon = s.icon;
              const isActive = step === s.num;
              const isCompleted = step > s.num;

              return (
                <div key={s.num} className="flex flex-col items-center">
                  <div
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 mb-2
                      ${isCompleted
                        ? "bg-emerald-500 border-2 border-emerald-500"
                        : isActive
                          ? "bg-[#e8a845] border-2 border-[#e8a845] shadow-[0_0_20px_rgba(232,168,69,0.3)]"
                          : "bg-[#141418] border-2 border-[#242430]"
                      }
                    `}
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4 text-[#0e0c07]" strokeWidth={2.5} />
                    ) : (
                      <StepIcon
                        className={`w-4 h-4 ${isActive ? "text-[#0e0c07]" : "text-[#5a5868]"
                          }`}
                        strokeWidth={2}
                      />
                    )}
                  </div>
                  <div className="text-center">
                    <div className="font-['Geist_Mono'] text-[10px] text-[#5a5868] uppercase tracking-wider mb-0.5">
                      Step {s.num}
                    </div>
                    <div
                      className={`text-xs font-medium ${isActive ? "text-[#f0eee8]" : "text-[#9895a0]"
                        }`}
                    >
                      {s.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Card */}
      <Card className="max-w-3xl mx-auto bg-[#141418] border-[#242430] shadow-[0_8px_40px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom-4 duration-500">
        <CardContent className="p-10">
          {/* Global Error */}
          {error && (
            <Alert className="mb-6 bg-rose-500/10 border-rose-500/30 text-rose-400">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#e8a845]/10 border border-[#e8a845]/30 flex items-center justify-center">
                  <FileEdit className="w-5 h-5 text-[#e8a845]" strokeWidth={2} />
                </div>
                <div>
                  <h2 className="font-['Instrument_Serif'] text-xl font-semibold text-[#f0eee8]">
                    Basic Information
                  </h2>
                  <p className="text-xs text-[#5a5868]">
                    Give your course a title and description
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-['Geist_Mono'] text-[11px] text-[#9895a0] uppercase tracking-wider">
                  Course Title
                </Label>
                <Input
                  placeholder="e.g., Full-Stack React & Node.js Masterclass"
                  value={formData.title}
                  onChange={(e) => {
                    setFormData({ ...formData, title: e.target.value });
                    if (errors.title) setErrors({ ...errors, title: undefined });
                  }}
                  maxLength={100}
                  className="bg-[#1a1a20] border-[#242430] text-[#f0eee8] placeholder:text-[#5a5868] focus-visible:ring-[#e8a845]/20 focus-visible:border-[#e8a845]/40 h-11"
                />
                <div className="flex justify-between items-center">
                  {errors.title && (
                    <p className="text-xs text-rose-400 font-['Geist_Mono']">
                      {errors.title}
                    </p>
                  )}
                  <p className="text-[11px] text-[#5a5868] font-['Geist_Mono'] ml-auto">
                    {formData.title.length}/100
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-['Geist_Mono'] text-[11px] text-[#9895a0] uppercase tracking-wider">
                  Course Description
                </Label>
                <Textarea
                  placeholder="Describe what students will learn, the prerequisites, and what makes this course unique..."
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description)
                      setErrors({ ...errors, description: undefined });
                  }}
                  maxLength={1000}
                  rows={6}
                  className="bg-[#1a1a20] border-[#242430] text-[#f0eee8] placeholder:text-[#5a5868] focus-visible:ring-[#e8a845]/20 focus-visible:border-[#e8a845]/40 resize-none"
                />
                <div className="flex justify-between items-center">
                  {errors.description && (
                    <p className="text-xs text-rose-400 font-['Geist_Mono']">
                      {errors.description}
                    </p>
                  )}
                  <p className="text-[11px] text-[#5a5868] font-['Geist_Mono'] ml-auto">
                    {formData.description.length}/1000
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  onClick={handleNext}
                  className="bg-[#e8a845] hover:bg-[#f0b85a] text-[#0e0c07] shadow-[0_0_20px_rgba(232,168,69,0.3)] hover:shadow-[0_0_30px_rgba(232,168,69,0.4)] font-medium h-10 px-6"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Thumbnail */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#e8a845]/10 border border-[#e8a845]/30 flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-[#e8a845]" strokeWidth={2} />
                </div>
                <div>
                  <h2 className="font-['Instrument_Serif'] text-xl font-semibold text-[#f0eee8]">
                    Course Thumbnail
                  </h2>
                  <p className="text-xs text-[#5a5868]">
                    Upload a compelling cover image for your course
                  </p>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleThumbnailSelect}
                className="hidden"
              />

              {!formData.thumbnailPreview ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`
                    border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200
                    ${formData.thumbnail
                      ? "border-[#e8a845]/30 bg-[#e8a845]/5"
                      : "border-[#242430] bg-[#1a1a20] hover:border-[#e8a845]/40 hover:bg-[#1f1f27]"
                    }
                  `}
                >
                  <Upload
                    className={`w-10 h-10 mx-auto mb-3 ${formData.thumbnail ? "text-[#e8a845]" : "text-[#5a5868]"
                      }`}
                    strokeWidth={2}
                  />
                  <p
                    className={`text-sm font-medium mb-1 ${formData.thumbnail ? "text-[#e8a845]" : "text-[#f0eee8]"
                      }`}
                  >
                    {formData.thumbnail
                      ? formData.thumbnail.name
                      : "Click to upload thumbnail"}
                  </p>
                  <p className="text-xs text-[#5a5868]">
                    JPG, PNG or WebP • Max 5MB • Recommended 1280x720
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative group">
                    <img
                      src={formData.thumbnailPreview}
                      alt="Thumbnail preview"
                      className="w-full max-w-md mx-auto aspect-video rounded-lg object-cover"
                    />
                    <Button
                      onClick={() => {
                        setFormData({
                          ...formData,
                          thumbnail: null,
                          thumbnailPreview: "",
                        });
                        if (fileInputRef.current) fileInputRef.current.value = "";
                      }}
                      size="icon"
                      variant="destructive"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/80 hover:bg-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    variant="outline"
                    className="w-full bg-[#1f1f27] border-[#242430] text-[#9895a0] hover:text-[#f0eee8] hover:bg-[#262630]"
                  >
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Change Thumbnail
                  </Button>
                </div>
              )}

              {errors.thumbnail && (
                <p className="text-xs text-rose-400 font-['Geist_Mono']">
                  {errors.thumbnail}
                </p>
              )}

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleBack}
                  variant="outline"
                  className="flex-1 bg-transparent border-[#242430] text-[#9895a0] hover:text-[#f0eee8] hover:bg-[#1f1f27] h-10"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-[#e8a845] hover:bg-[#f0b85a] text-[#0e0c07] shadow-[0_0_20px_rgba(232,168,69,0.3)] hover:shadow-[0_0_30px_rgba(232,168,69,0.4)] font-medium h-10"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Pricing */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#e8a845]/10 border border-[#e8a845]/30 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-[#e8a845]" strokeWidth={2} />
                </div>
                <div>
                  <h2 className="font-['Instrument_Serif'] text-xl font-semibold text-[#f0eee8]">
                    Set Your Price
                  </h2>
                  <p className="text-xs text-[#5a5868]">
                    Choose a price for your course
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="font-['Geist_Mono'] text-[11px] text-[#9895a0] uppercase tracking-wider">
                  Course Price (USD)
                </Label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#e8a845] font-['Geist_Mono'] font-semibold text-base pointer-events-none">
                    $
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={(e) => {
                      setFormData({ ...formData, amount: e.target.value });
                      if (errors.amount) setErrors({ ...errors, amount: undefined });
                    }}
                    min="0"
                    max="999.99"
                    step="0.01"
                    className="bg-[#1a1a20] border-[#242430] text-[#f0eee8] placeholder:text-[#5a5868] focus-visible:ring-[#e8a845]/20 focus-visible:border-[#e8a845]/40 h-11 pl-8 font-['Geist_Mono'] font-semibold text-base"
                  />
                </div>
                {errors.amount && (
                  <p className="text-xs text-rose-400 font-['Geist_Mono']">
                    {errors.amount}
                  </p>
                )}

                <div className="mt-4 p-4 bg-[#1a1a20] border border-[#242430] rounded-lg">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#e8a845] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-[#9895a0] leading-relaxed">
                        <span className="text-[#f0eee8] font-medium">
                          Pricing Tip:
                        </span>{" "}
                        Consider your target audience and course value. Most successful
                        courses are priced between $29-$199.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Summary */}
              <div className="bg-[#1a1a20] border border-[#242430] rounded-xl p-5 space-y-3">
                <Label className="font-['Geist_Mono'] text-[11px] text-[#9895a0] uppercase tracking-wider">
                  Course Summary
                </Label>

                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-xs text-[#5a5868] font-['Geist_Mono']">
                      Title
                    </span>
                    <span className="text-xs text-[#f0eee8] text-right font-medium max-w-[65%]">
                      {formData.title}
                    </span>
                  </div>
                  <div className="h-px bg-[#1c1c24]" />

                  <div className="flex justify-between items-start gap-4">
                    <span className="text-xs text-[#5a5868] font-['Geist_Mono']">
                      Description
                    </span>
                    <span className="text-xs text-[#9895a0] text-right max-w-[65%] line-clamp-2">
                      {formData.description.slice(0, 100)}
                      {formData.description.length > 100 ? "..." : ""}
                    </span>
                  </div>
                  <div className="h-px bg-[#1c1c24]" />

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-[#5a5868] font-['Geist_Mono']">
                      Thumbnail
                    </span>
                    <span className="text-xs text-[#f0eee8]">
                      {formData.thumbnail ? "✓ Uploaded" : "—"}
                    </span>
                  </div>
                  <div className="h-px bg-[#1c1c24]" />

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-[#5a5868] font-['Geist_Mono']">
                      Price
                    </span>
                    <span className="font-['Instrument_Serif'] text-lg text-[#e8a845] font-semibold">
                      ${formData.amount || "0.00"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={handleBack}
                  variant="outline"
                  className="flex-1 bg-transparent border-[#242430] text-[#9895a0] hover:text-[#f0eee8] hover:bg-[#1f1f27] h-10"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-[2] bg-[#e8a845] hover:bg-[#f0b85a] text-[#0e0c07] shadow-[0_0_20px_rgba(232,168,69,0.3)] hover:shadow-[0_0_30px_rgba(232,168,69,0.4)] font-medium h-10 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Create Course
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}