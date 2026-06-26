import { ShariaCitation } from "@/components/ShariaCitation";
import { cn } from "@/lib/utils";
import { MOCK_CONTRACTS } from "@/mocks/contracts";
import type { ContractField, ContractTemplate } from "@/types";
import { BookOpen, Download, FileText, Printer, RotateCcw } from "lucide-react";
import { useState } from "react";

type FieldValues = Record<string, string>;

// ── Field renderers ──────────────────────────────────────────────
function FormField({
  field,
  value,
  onChange,
}: {
  field: ContractField;
  value: string;
  onChange: (v: string) => void;
}) {
  const baseInput =
    "w-full px-3 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground";

  if (field.type === "select" && field.options) {
    return (
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={baseInput}
      >
        <option value="">-- Pilih --</option>
        {field.options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === "textarea") {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        placeholder={field.placeholder ?? field.label}
        className={cn(baseInput, "resize-none")}
      />
    );
  }

  if (field.type === "date") {
    return (
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={baseInput}
      />
    );
  }

  if (field.type === "number" || field.type === "percentage") {
    return (
      <div className="flex rounded-xl border border-border overflow-hidden focus-within:ring-2 focus-within:ring-ring">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder ?? "0"}
          className="flex-1 px-3 py-2.5 text-sm bg-background text-foreground focus:outline-none"
        />
        {field.type === "percentage" && (
          <span className="px-3 py-2.5 bg-muted text-muted-foreground text-sm border-l border-border">
            %
          </span>
        )}
      </div>
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={field.placeholder ?? field.label}
      className={baseInput}
    />
  );
}

// ── Contract preview renderer ────────────────────────────────────
function ContractPreview({
  contract,
  values,
}: {
  contract: ContractTemplate;
  values: FieldValues;
}) {
  const today = new Date().toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const renderField = (f: ContractField, suffix = "") => {
    const val = values[f.id]?.trim();
    return (
      <div
        key={f.id}
        className="grid grid-cols-[250px_1fr] gap-x-3 items-end my-1"
      >
        <span className="font-bold text-zinc-900 leading-snug">{f.label}</span>
        {val ? (
          <span className="border-b border-dashed border-zinc-400/70 pb-0.5 text-zinc-800 leading-snug">
            : {val}
            {suffix}
          </span>
        ) : (
          <span className="border-b border-dashed border-zinc-400/50 pb-0.5 text-red-500/60 italic leading-snug min-w-[120px]">
            :
          </span>
        )}
      </div>
    );
  };

  const renderGenericBody = () => {
    const parties = contract.fields.filter((f) =>
      [
        "pihak_pertama",
        "pihak_kedua",
        "shahibul_maal",
        "mudharib",
        "penjual",
        "pembeli",
        "pemilik_modal",
        "pengelola",
        "musta'jir",
        "mu'jir",
        "muwakkil",
        "wakil",
      ].includes(f.id),
    );
    const financials = contract.fields.filter((f) =>
      [
        "modal",
        "nominal",
        "harga_pokok",
        "harga_jual",
        "ujrah",
        "nisbah_mudharib",
        "nisbah_shahibul_maal",
        "nisbah_keuntungan",
      ].includes(f.id),
    );
    const descriptions = contract.fields.filter((f) =>
      [
        "deskripsi_usaha",
        "jenis_barang",
        "spesifikasi",
        "deskripsi_aset",
        "deskripsi_pekerjaan",
        "scope_pekerjaan",
        "deskripsi_layanan",
      ].includes(f.id),
    );
    const durations = contract.fields.filter((f) =>
      ["durasi", "tanggal_mulai", "tanggal_berakhir", "jangka_waktu"].includes(
        f.id,
      ),
    );
    const extra = contract.fields.filter(
      (f) =>
        !parties
          .concat(financials)
          .concat(descriptions)
          .concat(durations)
          .includes(f),
    );

    return (
      <div className="space-y-5 text-sm text-zinc-800 leading-relaxed">
        <p className="text-zinc-900">
          Pada hari ini, {today}, telah dibuat dan ditandatangani akad{" "}
          {contract.name} oleh dan antara para pihak yang disebutkan di bawah
          ini:
        </p>

        {parties.length > 0 && (
          <div>
            <p className="font-bold mb-2 text-zinc-900">
              PIHAK-PIHAK YANG BERAKAD:
            </p>
            {parties.map((f) => renderField(f))}
          </div>
        )}

        {descriptions.length > 0 && (
          <div>
            <p className="font-bold mb-2 text-zinc-900">OBJEK AKAD:</p>
            {descriptions.map((f) => renderField(f))}
          </div>
        )}

        {financials.length > 0 && (
          <div>
            <p className="font-bold mb-2 text-zinc-900">KETENTUAN KEUANGAN:</p>
            {financials.map((f) =>
              renderField(f, f.type === "percentage" ? "%" : ""),
            )}
          </div>
        )}

        {durations.length > 0 && (
          <div>
            <p className="font-bold mb-2 text-zinc-900">JANGKA WAKTU:</p>
            {durations.map((f) => renderField(f))}
          </div>
        )}

        {extra.filter((f) => f.type !== "percentage").length > 0 && (
          <div>
            <p className="font-bold mb-2 text-zinc-900">KETENTUAN LAIN:</p>
            {extra.map((f) =>
              renderField(f, f.type === "percentage" ? "%" : ""),
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="print-document-content min-h-full p-8 font-serif text-sm leading-relaxed relative shadow-sm">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden rounded-xl">
        <p className="font-arabic text-[120px] text-zinc-800/5 rotate-[-30deg] leading-none">
          بسم
        </p>
      </div>

      <div className="relative z-10 text-center mb-6 pb-5 border-b-2 border-dashed border-zinc-300">
        <p className="font-arabic text-2xl text-amber-700 leading-loose mb-2">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <h1 className="text-lg font-bold text-zinc-900 uppercase tracking-widest">
          {contract.name}
        </h1>
        <p className="font-arabic text-base text-amber-600/80 mt-1">
          {contract.nameAr}
        </p>
        <p className="text-xs text-zinc-500 mt-1">
          Nomor: SKF-{new Date().getFullYear()}-
          {String(
            MOCK_CONTRACTS.findIndex((c) => c.id === contract.id) + 1,
          ).padStart(3, "0")}
        </p>
      </div>

      <div className="relative z-10">{renderGenericBody()}</div>

      <div className="relative z-10 mt-10 pt-5 border-t-2 border-dashed border-zinc-300 grid grid-cols-2 gap-8 text-center">
        {contract.fields
          .filter((f) =>
            [
              "pihak_pertama",
              "shahibul_maal",
              "penjual",
              "mu'jir",
              "muwakkil",
            ].includes(f.id),
          )
          .slice(0, 1)
          .map((f) => (
            <div key={f.id + "-sig"}>
              <p className="font-bold text-xs text-zinc-900 uppercase mb-6">
                {f.label}
              </p>
              <div className="h-12 border-b border-dashed border-zinc-400/70" />
              <p className="text-xs text-zinc-500 mt-1 italic">
                {values[f.id] || "(nama & tanda tangan)"}
              </p>
            </div>
          ))}
        {contract.fields
          .filter((f) =>
            [
              "pihak_kedua",
              "mudharib",
              "pembeli",
              "musta'jir",
              "wakil",
            ].includes(f.id),
          )
          .slice(0, 1)
          .map((f) => (
            <div key={f.id + "-sig2"}>
              <p className="font-bold text-xs text-zinc-900 uppercase mb-6">
                {f.label}
              </p>
              <div className="h-12 border-b border-dashed border-zinc-400/70" />
              <p className="text-xs text-zinc-500 mt-1 italic">
                {values[f.id] || "(nama & tanda tangan)"}
              </p>
            </div>
          ))}
      </div>

      <div className="relative z-10 mt-6 rounded-xl bg-amber-50 border border-amber-200/80 p-4">
        <p className="text-[10px] text-zinc-500 font-semibold uppercase tracking-widest mb-3">
          Dasar Hukum
        </p>
        {contract.legalBasis.slice(0, 1).map((cite) => (
          <div key={cite.id}>
            <p
              className="font-arabic text-base text-zinc-800 leading-loose text-right"
              dir="rtl"
            >
              "{cite.arabicText}"
            </p>
            {cite.translation && (
              <p className="mt-2 text-xs text-zinc-600 italic leading-relaxed font-serif border-l-2 border-amber-300 pl-2.5">
                {cite.translation}
              </p>
            )}
            <p className="mt-2 text-[10px] text-zinc-400 font-semibold tracking-wide">
              {cite.source}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────
export default function ContractGenerator() {
  const [selectedContract, setSelectedContract] = useState<ContractTemplate>(
    MOCK_CONTRACTS[0],
  );
  const [values, setValues] = useState<FieldValues>({});
  const [showCitations, setShowCitations] = useState(false);
  const [previewFull, setPreviewFull] = useState(false);

  const setField = (id: string) => (value: string) =>
    setValues((prev) => ({ ...prev, [id]: value }));

  const handleContractChange = (contract: ContractTemplate) => {
    setSelectedContract(contract);
    setValues({});
    setShowCitations(false);
  };

  const handlePrint = () => window.print();

  const filledCount = selectedContract.fields.filter((f) =>
    values[f.id]?.trim(),
  ).length;
  const totalRequired = selectedContract.fields.filter(
    (f) => f.required,
  ).length;
  const requiredFilled = selectedContract.fields.filter(
    (f) => f.required && values[f.id]?.trim(),
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="print:hidden mb-6 animate-fade-in">
        <p className="font-arabic text-xl text-accent mb-1">
          الْعُقُودُ شَرِيعَةُ الْمُتَعَاقِدَيْنَ
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Pusat Dokumen & Generator Kontrak
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl">
          Buat kontrak syariah dengan dalil hukum langsung dalam dokumen. Isi
          formulir di kiri, pratinjau langsung di kanan.
        </p>
      </div>

      <div className="print:hidden grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
        {MOCK_CONTRACTS.map((contract) => (
          <button
            key={contract.id}
            onClick={() => handleContractChange(contract)}
            className={cn(
              "p-3 rounded-xl border text-left transition-all",
              selectedContract.id === contract.id
                ? "border-primary bg-primary/5"
                : "border-border bg-card hover:border-primary/30 hover:bg-muted/40",
            )}
          >
            <p className="font-arabic text-sm text-accent leading-relaxed">
              {contract.nameAr}
            </p>
            <p
              className={cn(
                "font-bold text-xs mt-0.5",
                selectedContract.id === contract.id
                  ? "text-primary"
                  : "text-foreground",
              )}
            >
              {contract.name}
            </p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="print:hidden rounded-2xl border border-border bg-card overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sm text-foreground">
                Isi Detail Kontrak
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {selectedContract.name} — {filledCount} dari{" "}
                {selectedContract.fields.length} kolom terisi
              </p>
            </div>
            <button
              onClick={() => setValues({})}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors"
              title="Reset form"
            >
              <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>

          <div className="px-5 py-2 bg-muted/30 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{
                    width: `${selectedContract.fields.length ? (filledCount / selectedContract.fields.length) * 100 : 0}%`,
                  }}
                />
              </div>
              <span className="text-xs text-muted-foreground shrink-0">
                {requiredFilled}/{totalRequired} wajib
              </span>
            </div>
          </div>

          <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
            {selectedContract.fields.map((field) => (
              <div key={field.id}>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  {field.label}
                  {field.required && (
                    <span className="text-destructive ml-1">*</span>
                  )}
                </label>
                <FormField
                  field={field}
                  value={values[field.id] ?? ""}
                  onChange={setField(field.id)}
                />
              </div>
            ))}

            <div className="pt-2 border-t border-border">
              <button
                onClick={() => setShowCitations(!showCitations)}
                className="flex items-center gap-2 text-xs text-primary font-semibold hover:underline"
              >
                <BookOpen className="w-3.5 h-3.5" />
                {showCitations ? "Sembunyikan" : "Lihat"} Dalil Hukum (
                {selectedContract.legalBasis.length} referensi)
              </button>
              {showCitations && (
                <div className="mt-3 space-y-1">
                  {selectedContract.legalBasis.map((cite) => (
                    <ShariaCitation
                      key={cite.id}
                      citation={cite}
                      className="my-2"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="print:border-0 print:bg-transparent print:shadow-none rounded-2xl border border-border bg-card overflow-hidden">
          <div className="print:hidden px-5 py-4 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-bold text-sm text-foreground">
                Pratinjau Dokumen
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Diperbarui secara otomatis
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-foreground text-xs font-medium transition-colors"
              >
                <Printer className="w-3.5 h-3.5" /> Cetak
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium transition-colors">
                <Download className="w-3.5 h-3.5" /> Unduh
              </button>
            </div>
          </div>
          <div className="print-scroll-parent p-5 max-h-[75vh] overflow-y-auto">
            <ContractPreview contract={selectedContract} values={values} />
          </div>
        </div>
      </div>

      <div className="print:hidden mt-6 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-start gap-4">
          <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-sm text-foreground">
              {selectedContract.name} — {selectedContract.nameAr}
            </h3>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              {selectedContract.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
