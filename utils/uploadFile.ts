import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { ApiError } from "@/utils/ApiError";

/**
 * Saves a File object from a Request to the local public/temp directory
 * @param file The File object from formData
 * @returns The relative path to the saved file
 */
export const uploadFileLocal = async (file: File): Promise<string> => {
  try {
    if (!file) {
      throw new ApiError(400, "No file provided for upload");
    }

    // 1. Convert File to Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 2. Prepare directory and filename
    const uploadDir = path.join(process.cwd(), "public", "temp");
    
    // Ensure the directory exists (prevents error if folder is missing)
    await mkdir(uploadDir, { recursive: true });

    // Create a unique name to avoid collisions
    const uniqueName = `${Date.now()}-${file.name.replaceAll(" ", "_")}`;
    const filePath = path.join(uploadDir, uniqueName);

    // 3. Write file to disk
    await writeFile(filePath, buffer);

    // Return the relative path (or absolute, depending on your needs)
    console.log(filePath);
    console.log(uniqueName);
    return `/temp/${uniqueName}`;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, error?.message || "Error occurred while saving file");
  }
};