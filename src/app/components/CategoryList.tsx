// app/components/CategoryList.tsx
export const CATEGORIES = ["All", "Electronics", "Apparel", "Furniture", "Home"];

export default function CategoryList({ value, onChange }: { value: string; onChange: (v: string)=>void }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {CATEGORIES.map((c) => (
        <button key={c}
          onClick={() => onChange(c)}
          className={`px-3 py-1 rounded-full text-sm ${value === c ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-200"}`}>
          {c}
        </button>
      ))}
    </div>
  );
}
