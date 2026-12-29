"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import Input from "../shared/input";

type InstitutionLogoUploadProps = {
  value: string;
  onChange: (url: string) => void;
};

export default function InstitutionLogoUpload({
  value,
  onChange,
}: InstitutionLogoUploadProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleLogoUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/svg+xml",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select a PNG, JPG, SVG or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Logo must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      toast.error("Cloudinary configuration is missing.");
      return;
    }

    try {
      setIsUploading(true);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      formData.append("folder", "rollcall/institution-logos");

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || "Logo upload failed.");
      }

      onChange(data.secure_url);

      toast.success("Institution logo uploaded successfully.");
    } catch (error) {
      console.error("Logo upload error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to upload institution logo.",
      );
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        Institution logo <span className="text-muted">(optional)</span>
      </label>

      <Input
        type="file"
        accept="image/png, image/jpeg, image/svg+xml, image/webp"
        onChange={handleLogoUpload}
        disabled={isUploading}
      />

      <p className="text-xs text-muted">
        Upload your institution logo (PNG, JPG, SVG or WebP). Maximum size: 5MB.
      </p>

      {isUploading && <p className="text-sm text-primary">Uploading logo...</p>}

      {value && (
        <div className="flex items-center gap-3">
          <img
            src={value}
            alt="Institution logo"
            className="object-contain w-16 h-16 border rounded-md border-border"
          />

          <button
            type="button"
            onClick={() => onChange("")}
            disabled={isUploading}
            className="text-sm text-red-500 hover:underline disabled:opacity-50"
          >
            Remove logo
          </button>
        </div>
      )}
    </div>
  );
}
