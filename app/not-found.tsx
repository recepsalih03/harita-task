export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-slate-700 bg-slate-50">
      <h1 className="text-4xl font-bold mb-4">Sayfa Bulunamadı</h1>
      <p className="text-lg text-slate-500">
        Aradığınız sayfa mevcut değil veya kaldırılmış olabilir.
      </p>
    </div>
  );
}