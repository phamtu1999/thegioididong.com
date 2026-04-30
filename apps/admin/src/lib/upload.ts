import { supabase } from "./supabase";

export const uploadImage = async (file: File, folder: string = "products") => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/media/upload`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Upload failed");
    }

    const result = await response.json();
    return result.data; // Assuming ApiResponse<String> returns the URL in 'data'
  } catch (error) {
    console.error("Error uploading image to Cloudinary via backend:", error);
    throw error;
  }
};

export const uploadFile = uploadImage;
