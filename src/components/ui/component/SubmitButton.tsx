
import { useFormStatus } from 'react-dom';

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`px-6 py-2 rounded text-white flex items-center justify-center gap-2 ${
        pending
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-500 hover:bg-green-700"
      }`}
    >
      {pending ? (
        <>
          <div className="animate-spin" />
          Menyimpan...

        </>
      ) : (
        "Simpan"
      )}
    </button>
  );
}
