export function RoleSelector() {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      <button type="button" className="public-card p-4 text-left font-bold text-forest">
        Household
      </button>
      <button type="button" className="public-card p-4 text-left font-bold text-forest">
        Business Partner
      </button>
    </div>
  );
}
