import type { ChangeEvent } from "react";

interface ImagePickerProps {
  image: string;
  onChange: (image: string) => void;
}

const ImagePicker = ({ image, onChange }: ImagePickerProps) => {
  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width * scale;
      canvas.height = bitmap.height * scale;
      canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      onChange(canvas.toDataURL("image/jpeg", 0.8));
    } catch {
      window.alert("That file couldn't be read. Try a JPG or PNG.");
    }
  };

  return (
    <>
      <label htmlFor="image">Recipe image</label>
      <input id="image" type="file" accept="image/*" onChange={handleFile} />
      {image && <img src={image} alt="Preview" className="image-preview" />}
    </>
  );
};

export default ImagePicker;