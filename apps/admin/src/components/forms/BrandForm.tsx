"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Upload, X, ImageIcon } from "lucide-react";
import { uploadImage } from "@/lib/upload";

interface BrandFormProps {
  initialData?: {
    id?: string;
    name: string;
    slug: string;
    description: string;
    website: string;
    country: string;
    status: string;
    featured: boolean;
    logoUrl?: string;
  };
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function BrandForm({ initialData, onSubmit, onCancel, isLoading }: BrandFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
    website: initialData?.website || "",
    country: initialData?.country || "",
    status: initialData?.status || "active",
    featured: initialData?.featured || false,
    logoUrl: initialData?.logoUrl || "",
  });

  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    
    // Auto-generate slug from name
    if (name === "name") {
      const slug = value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
      
      setFormData((prev) => ({ ...prev, name: value, slug }));
    } else if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadImage(file, "brands");
      setFormData((prev) => ({ ...prev, logoUrl: url }));
    } catch (error) {
      setErrors((prev) => ({ ...prev, logoUrl: "Lỗi tải ảnh lên" }));
    } finally {
      setIsUploading(false);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Tên thương hiệu là bắt buộc";
    if (!formData.slug.trim()) newErrors.slug = "Slug là bắt buộc";
    if (!formData.country.trim()) newErrors.country = "Quốc gia là bắt buộc";
    
    if (formData.website && !formData.website.match(/^https?:\/\/.+/)) {
      newErrors.website = "Website phải bắt đầu bằng http:// hoặc https://";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tên thương hiệu */}
        <div className="md:col-span-2">
          <Input
            label="Tên thương hiệu"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
            placeholder="VD: Apple"
          />
        </div>

        {/* Slug */}
        <Input
          label="Slug (URL)"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          error={errors.slug}
          required
          placeholder="apple"
        />

        {/* Quốc gia */}
        <Input
          label="Quốc gia"
          name="country"
          value={formData.country}
          onChange={handleChange}
          error={errors.country}
          required
          placeholder="VD: USA"
        />

        {/* Website */}
        <Input
          label="Website"
          name="website"
          type="url"
          value={formData.website}
          onChange={handleChange}
          error={errors.website}
          placeholder="https://www.apple.com"
        />

        {/* Trạng thái */}
        <Select
          label="Trạng thái"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="active">Hoạt động</option>
          <option value="inactive">Ngừng hoạt động</option>
        </Select>

        {/* Mô tả */}
        <div className="md:col-span-2">
          <Textarea
            label="Mô tả"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            placeholder="Nhập mô tả về thương hiệu..."
          />
        </div>

        {/* Nổi bật */}
        <div className="md:col-span-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-gray-700">
              Đánh dấu là thương hiệu nổi bật
            </span>
          </label>
          <p className="text-xs text-gray-500 mt-1 ml-6">
            Thương hiệu nổi bật sẽ được hiển thị ưu tiên trên trang chủ
          </p>
        </div>

        {/* Upload logo */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Logo thương hiệu
          </label>
          <div className="flex items-center gap-4">
            <div className="h-20 w-32 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50">
              {formData.logoUrl ? (
                <div className="relative group w-full h-full">
                  <img src={formData.logoUrl} alt="Brand" className="w-full h-full object-contain" />
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, logoUrl: "" }))}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-5 w-5 text-white" />
                  </button>
                </div>
              ) : (
                <ImageIcon className="h-8 w-8 text-gray-400" />
              )}
            </div>
            <div className="flex-1">
              <input
                type="file"
                id="brand-logo"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <label
                htmlFor="brand-logo"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
              >
                <Upload className="h-4 w-4 mr-2" />
                {isUploading ? "Đang tải..." : "Chọn logo"}
              </label>
              <p className="mt-1 text-xs text-gray-500">
                Khuyên dùng định dạng PNG hoặc SVG, tối đa 2MB.
              </p>
            </div>
          </div>
          {errors.logoUrl && (
            <p className="mt-1 text-xs text-danger-600">{errors.logoUrl}</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Hủy
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Đang lưu..." : initialData?.id ? "Cập nhật" : "Thêm mới"}
        </Button>
      </div>
    </form>
  );
}
