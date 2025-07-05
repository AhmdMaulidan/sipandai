import { useFormStatus } from "react-dom";
import Button from "../Navbar/Button";
import { SubmitButton } from "./SubmitButton";

export function FormButtons({ onCancel }: { onCancel: () => void }) {
  const { pending } = useFormStatus();

  return (
    <div className="flex justify-between px-4 pt-4">
      <Button
        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded cursor-pointer"
        onClick={onCancel}
        disabled={pending}
      >
        Batal
      </Button>
      <SubmitButton />
    </div>
  );
}
