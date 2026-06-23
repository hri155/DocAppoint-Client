const Spinner = ({ label = "Loading..." }) => (
  <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
    <div className="h-14 w-14 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
  </div>
);

export default Spinner;
