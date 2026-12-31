export default function Loading({ label = "Loading..." }: { label?: string }) {
  return (
    <div role="status" className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-gray-400 border-t-gray-800 rounded-full motion-safe:animate-spin" />
        <p className="text-sm text-gray-600">{label}</p>
      </div>
    </div>
  );
}
