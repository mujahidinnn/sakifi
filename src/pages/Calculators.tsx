import { cn } from "@/lib/utils";
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";

type CalcTab = "zakat-mal" | "zakat-profesi" | "faraidh";

// ── Zakat Mal Wizard ─────────────────────────────────────────────
interface ZakatMalState {
  goldGrams: string;
  silverGrams: string;
  cash: string;
  savings: string;
  stocks: string;
  merchandise: string;
  receivables: string;
  debts: string;
  goldPricePerGram: string;
}

const INITIAL_ZAKAT_MAL: ZakatMalState = {
  goldGrams: "",
  silverGrams: "",
  cash: "",
  savings: "",
  stocks: "",
  merchandise: "",
  receivables: "",
  debts: "",
  goldPricePerGram: "1100000",
};

// ── Zakat Profesi ────────────────────────────────────────────────
interface ZakatProfesiState {
  monthlyIncome: string;
  monthlyExpenses: string;
  goldPricePerGram: string;
}

const INITIAL_PROFESI: ZakatProfesiState = {
  monthlyIncome: "",
  monthlyExpenses: "",
  goldPricePerGram: "1100000",
};

// ── Faraidh ──────────────────────────────────────────────────────
interface FaraidhState {
  totalAssets: string;
  totalDebts: string;
  hasWife: boolean;
  hasHusband: boolean;
  sonsCount: string;
  daughtersCount: string;
  hasFather: boolean;
  hasMother: boolean;
}

const INITIAL_FARAIDH: FaraidhState = {
  totalAssets: "",
  totalDebts: "",
  hasWife: false,
  hasHusband: false,
  sonsCount: "",
  daughtersCount: "",
  hasFather: false,
  hasMother: false,
};

function formatRp(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

function InputField({
  label,
  value,
  onChange,
  prefix = "Rp",
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-foreground mb-1.5">
        {label}
      </label>
      {hint && (
        <p className="text-[11px] text-muted-foreground mb-1.5">{hint}</p>
      )}
      <div className="flex items-stretch rounded-lg border border-border bg-background overflow-hidden focus-within:ring-2 focus-within:ring-ring">
        {prefix && (
          <span className="px-3 flex items-center text-xs text-muted-foreground bg-muted border-r border-border">
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0"
          className="flex-1 px-3 py-2.5 text-sm text-foreground bg-transparent focus:outline-none"
        />
      </div>
    </div>
  );
}

// ── Zakat Mal Calculator ─────────────────────────────────────────
function ZakatMalCalculator() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ZakatMalState>(INITIAL_ZAKAT_MAL);

  const set = (field: keyof ZakatMalState) => (v: string) =>
    setForm((prev) => ({ ...prev, [field]: v }));

  const goldPrice = parseFloat(form.goldPricePerGram) || 1100000;
  const nisabGold = 85 * goldPrice;

  const totalAssets =
    (parseFloat(form.goldGrams) || 0) * goldPrice +
    (parseFloat(form.silverGrams) || 0) * (goldPrice / 88) +
    (parseFloat(form.cash) || 0) +
    (parseFloat(form.savings) || 0) +
    (parseFloat(form.stocks) || 0) +
    (parseFloat(form.merchandise) || 0) +
    (parseFloat(form.receivables) || 0);

  const totalDebts = parseFloat(form.debts) || 0;
  const netAssets = totalAssets - totalDebts;
  const isEligible = netAssets >= nisabGold;
  const zakatAmount = isEligible ? netAssets * 0.025 : 0;

  const reset = () => {
    setForm(INITIAL_ZAKAT_MAL);
    setStep(1);
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors",
                step === s
                  ? "bg-primary text-primary-foreground"
                  : step > s
                    ? "bg-emerald-500 text-white"
                    : "bg-muted text-muted-foreground",
              )}
            >
              {step > s ? <CheckCircle className="w-4 h-4" /> : s}
            </div>
            <p
              className={cn(
                "text-xs font-medium flex-1 hidden sm:block",
                step === s ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {s === 1
                ? "Jenis Harta"
                : s === 2
                  ? "Hutang & Nisab"
                  : "Hasil Zakat"}
            </p>
            {s < 3 && (
              <ChevronRight className="w-3 h-3 text-muted-foreground shrink-0" />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-bold text-foreground">
            Masukkan Jenis Harta Anda
          </h3>
          <InputField
            label="Emas (gram)"
            value={form.goldGrams}
            onChange={set("goldGrams")}
            prefix="gr"
            hint="Emas batangan, perhiasan yang tidak dipakai"
          />
          <InputField
            label="Perak (gram)"
            value={form.silverGrams}
            onChange={set("silverGrams")}
            prefix="gr"
          />
          <InputField
            label="Uang Tunai (Rp)"
            value={form.cash}
            onChange={set("cash")}
          />
          <InputField
            label="Tabungan / Deposito (Rp)"
            value={form.savings}
            onChange={set("savings")}
          />
          <InputField
            label="Saham / Reksa Dana (Rp)"
            value={form.stocks}
            onChange={set("stocks")}
            hint="Nilai pasar saat ini"
          />
          <InputField
            label="Harta Dagang / Inventori (Rp)"
            value={form.merchandise}
            onChange={set("merchandise")}
          />
          <InputField
            label="Piutang yang Diharapkan (Rp)"
            value={form.receivables}
            onChange={set("receivables")}
          />
          <InputField
            label="Harga Emas per Gram (Rp)"
            value={form.goldPricePerGram}
            onChange={set("goldPricePerGram")}
            hint="Untuk menghitung nisab"
          />
          <button
            onClick={() => setStep(2)}
            className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            Lanjut ke Hutang <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-bold text-foreground">Hutang & Konfirmasi</h3>
          <InputField
            label="Total Hutang (Rp)"
            value={form.debts}
            onChange={set("debts")}
            hint="Hutang jatuh tempo dalam satu tahun"
          />
          {/* Summary preview */}
          <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Aset</span>
              <span className="font-semibold">{formatRp(totalAssets)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Hutang</span>
              <span className="font-semibold text-destructive">
                {formatRp(totalDebts)}
              </span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between">
              <span className="font-bold text-foreground">Harta Bersih</span>
              <span className="font-bold text-foreground">
                {formatRp(netAssets)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Nisab (85 gr emas)</span>
              <span className="font-semibold">{formatRp(nisabGold)}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3 rounded-lg border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors flex items-center justify-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" /> Kembali
            </button>
            <button
              onClick={() => setStep(3)}
              className="flex-1 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              Hitung Zakat <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fade-in">
          <div
            className={cn(
              "rounded-2xl p-6 text-center mb-6",
              isEligible ? "bg-gradient-emerald" : "bg-muted",
            )}
          >
            {isEligible ? (
              <>
                <CheckCircle className="w-12 h-12 text-primary-foreground mx-auto mb-3 opacity-80" />
                <p className="text-primary-foreground/80 text-sm font-medium">
                  Anda Wajib Menunaikan Zakat
                </p>
                <p className="text-primary-foreground text-4xl font-bold mt-2">
                  {formatRp(zakatAmount)}
                </p>
                <p className="text-primary-foreground/70 text-xs mt-1">
                  = 2.5% dari harta bersih {formatRp(netAssets)}
                </p>
              </>
            ) : (
              <>
                <p className="text-muted-foreground text-sm font-medium mb-2">
                  Belum Wajib Zakat
                </p>
                <p className="text-foreground text-2xl font-bold">
                  {formatRp(netAssets)}
                </p>
                <p className="text-muted-foreground text-xs mt-1">
                  Harta bersih belum mencapai nisab {formatRp(nisabGold)}
                </p>
                <div className="mt-3 mx-auto max-w-xs">
                  <div className="w-full bg-border rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-primary transition-all"
                      style={{
                        width: `${Math.min((netAssets / nisabGold) * 100, 100)}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {((netAssets / nisabGold) * 100).toFixed(0)}% dari nisab
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="rounded-xl border border-border bg-card p-4 space-y-2 text-sm mb-5">
            <p className="font-bold text-foreground mb-3">
              Rincian Perhitungan
            </p>
            {[
              {
                label: "Emas",
                value: (parseFloat(form.goldGrams) || 0) * goldPrice,
              },
              {
                label: "Perak",
                value: (parseFloat(form.silverGrams) || 0) * (goldPrice / 88),
              },
              { label: "Uang Tunai", value: parseFloat(form.cash) || 0 },
              { label: "Tabungan", value: parseFloat(form.savings) || 0 },
              { label: "Saham", value: parseFloat(form.stocks) || 0 },
              {
                label: "Harta Dagang",
                value: parseFloat(form.merchandise) || 0,
              },
              { label: "Piutang", value: parseFloat(form.receivables) || 0 },
            ]
              .filter((item) => item.value > 0)
              .map((item) => (
                <div key={item.label} className="flex justify-between">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium">{formatRp(item.value)}</span>
                </div>
              ))}
            <div className="h-px bg-border" />
            <div className="flex justify-between font-bold">
              <span>Harta Bersih</span>
              <span>{formatRp(netAssets)}</span>
            </div>
            {isEligible && (
              <div className="flex justify-between text-primary font-bold">
                <span>Zakat (2.5%)</span>
                <span>{formatRp(zakatAmount)}</span>
              </div>
            )}
          </div>

          <button
            onClick={reset}
            className="w-full py-3 rounded-lg border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Hitung Ulang
          </button>
        </div>
      )}
    </div>
  );
}

// ── Zakat Profesi Calculator ─────────────────────────────────────
function ZakatProfesiCalculator() {
  const [form, setForm] = useState<ZakatProfesiState>(INITIAL_PROFESI);
  const [calculated, setCalculated] = useState(false);

  const set = (field: keyof ZakatProfesiState) => (v: string) =>
    setForm((prev) => ({ ...prev, [field]: v }));

  const goldPrice = parseFloat(form.goldPricePerGram) || 1100000;
  const nisabAnnual = 85 * goldPrice;
  const monthly = parseFloat(form.monthlyIncome) || 0;
  const expenses = parseFloat(form.monthlyExpenses) || 0;
  const netMonthly = Math.max(0, monthly - expenses);
  const annualIncome = monthly * 12;
  const netAnnual = netMonthly * 12;
  const isEligible = netAnnual >= nisabAnnual;
  const zakatMonthly = isEligible ? netMonthly * 0.025 : 0;
  const zakatAnnual = isEligible ? netAnnual * 0.025 : 0;

  return (
    <div className="max-w-xl mx-auto">
      {!calculated ? (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-bold text-foreground">
            Zakat Profesi & Penghasilan
          </h3>
          <div className="rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-800 dark:text-amber-300">
            Zakat profesi dihitung dari penghasilan bersih. Nisab = 85 gram
            emas/tahun. Kadar = 2.5%.
          </div>
          <InputField
            label="Penghasilan Bulanan Bruto (Rp)"
            value={form.monthlyIncome}
            onChange={set("monthlyIncome")}
            hint="Gaji, honor, dan semua penghasilan lain"
          />
          <InputField
            label="Pengeluaran Bulanan Wajib (Rp)"
            value={form.monthlyExpenses}
            onChange={set("monthlyExpenses")}
            hint="Kebutuhan dasar: makan, tempat tinggal, transportasi"
          />
          <InputField
            label="Harga Emas per Gram (Rp)"
            value={form.goldPricePerGram}
            onChange={set("goldPricePerGram")}
          />
          <button
            onClick={() => setCalculated(true)}
            disabled={!monthly}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            Hitung Zakat Profesi
          </button>
        </div>
      ) : (
        <div className="animate-fade-in">
          <div
            className={cn(
              "rounded-2xl p-6 text-center mb-6",
              isEligible ? "bg-gradient-emerald" : "bg-muted",
            )}
          >
            {isEligible ? (
              <>
                <p
                  className={cn(
                    "text-sm font-medium mb-1",
                    isEligible
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground",
                  )}
                >
                  Zakat per Bulan
                </p>
                <p
                  className={cn(
                    "text-3xl font-bold",
                    isEligible ? "text-primary-foreground" : "text-foreground",
                  )}
                >
                  {formatRp(zakatMonthly)}
                </p>
                <p
                  className={cn(
                    "text-xs mt-1",
                    isEligible
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground",
                  )}
                >
                  atau {formatRp(zakatAnnual)} per tahun
                </p>
              </>
            ) : (
              <p className="text-muted-foreground font-medium">
                Penghasilan bersih tahunan belum mencapai nisab{" "}
                {formatRp(nisabAnnual)}
              </p>
            )}
          </div>
          <div className="rounded-xl border border-border bg-card p-4 space-y-2 text-sm mb-5">
            {[
              ["Penghasilan Bulanan", formatRp(monthly)],
              ["Pengeluaran Bulanan", formatRp(expenses)],
              ["Penghasilan Bersih/Bulan", formatRp(netMonthly)],
              ["Penghasilan Bersih/Tahun", formatRp(netAnnual)],
              ["Nisab Tahunan", formatRp(nisabAnnual)],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => {
              setCalculated(false);
              setForm(INITIAL_PROFESI);
            }}
            className="w-full py-3 rounded-lg border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Hitung Ulang
          </button>
        </div>
      )}
    </div>
  );
}

// ── Faraidh Calculator ───────────────────────────────────────────
function FaraidhCalculator() {
  const [form, setForm] = useState<FaraidhState>(INITIAL_FARAIDH);
  const [result, setResult] = useState<Array<{
    heir: string;
    fraction: string;
    amount: number;
  }> | null>(null);

  const calculate = () => {
    const totalAssets = parseFloat(form.totalAssets) || 0;
    const totalDebts = parseFloat(form.totalDebts) || 0;
    const estate = Math.max(0, totalAssets - totalDebts);

    const heirs: Array<{ heir: string; fraction: string; amount: number }> = [];
    const sons = parseInt(form.sonsCount) || 0;
    const daughters = parseInt(form.daughtersCount) || 0;
    let remaining = estate;

    if (form.hasWife) {
      const share = estate * (sons + daughters > 0 ? 0.125 : 0.25);
      heirs.push({
        heir: "Istri",
        fraction: sons + daughters > 0 ? "1/8" : "1/4",
        amount: share,
      });
      remaining -= share;
    }
    if (form.hasHusband) {
      const share = estate * (sons + daughters > 0 ? 0.25 : 0.5);
      heirs.push({
        heir: "Suami",
        fraction: sons + daughters > 0 ? "1/4" : "1/2",
        amount: share,
      });
      remaining -= share;
    }
    if (form.hasMother) {
      const share = estate * (sons + daughters > 0 ? 1 / 6 : 1 / 3);
      heirs.push({
        heir: "Ibu",
        fraction: sons + daughters > 0 ? "1/6" : "1/3",
        amount: share,
      });
      remaining -= share;
    }
    if (form.hasFather) {
      const share = estate * (1 / 6);
      heirs.push({ heir: "Ayah", fraction: "1/6", amount: share });
      remaining -= share;
    }

    if (sons > 0 || daughters > 0) {
      const maleUnits = sons * 2 + daughters;
      const perUnit = remaining / maleUnits;
      if (sons > 0)
        heirs.push({
          heir: `Anak Laki-Laki (${sons})`,
          fraction: `${sons}x Asabah`,
          amount: perUnit * 2 * sons,
        });
      if (daughters > 0)
        heirs.push({
          heir: `Anak Perempuan (${daughters})`,
          fraction: `${daughters}x Asabah`,
          amount: perUnit * daughters,
        });
    }

    setResult(heirs);
  };

  const estate = Math.max(
    0,
    (parseFloat(form.totalAssets) || 0) - (parseFloat(form.totalDebts) || 0),
  );

  return (
    <div className="max-w-xl mx-auto">
      <div className="space-y-4 animate-fade-in">
        <h3 className="font-bold text-foreground">
          Kalkulator Faraidh (Waris Islam)
        </h3>
        <div className="rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-3 text-xs text-amber-800 dark:text-amber-300">
          Perhitungan menggunakan fiqh Syafi'i. Konsultasikan dengan ulama untuk
          kasus kompleks.
        </div>
        <InputField
          label="Total Harta Warisan (Rp)"
          value={form.totalAssets}
          onChange={(v) => setForm((p) => ({ ...p, totalAssets: v }))}
        />
        <InputField
          label="Total Hutang Almarhum (Rp)"
          value={form.totalDebts}
          onChange={(v) => setForm((p) => ({ ...p, totalDebts: v }))}
        />
        <div>
          <p className="text-xs font-bold text-foreground mb-2">Ahli Waris</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: "hasWife", label: "Istri" },
              { key: "hasHusband", label: "Suami" },
              { key: "hasFather", label: "Ayah" },
              { key: "hasMother", label: "Ibu" },
            ].map((item) => (
              <label
                key={item.key}
                className={cn(
                  "flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors",
                  form[item.key as keyof FaraidhState]
                    ? "border-primary bg-primary/8"
                    : "border-border hover:bg-muted",
                )}
              >
                <input
                  type="checkbox"
                  checked={form[item.key as keyof FaraidhState] as boolean}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, [item.key]: e.target.checked }))
                  }
                  className="accent-primary w-4 h-4"
                />
                <span className="text-sm font-medium">{item.label}</span>
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <InputField
              label="Anak Laki-Laki"
              value={form.sonsCount}
              onChange={(v) => setForm((p) => ({ ...p, sonsCount: v }))}
              prefix="orang"
            />
            <InputField
              label="Anak Perempuan"
              value={form.daughtersCount}
              onChange={(v) => setForm((p) => ({ ...p, daughtersCount: v }))}
              prefix="orang"
            />
          </div>
        </div>
        <button
          onClick={calculate}
          disabled={!form.totalAssets}
          className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          Hitung Bagian Waris
        </button>

        {result && (
          <div className="rounded-xl border border-border bg-card overflow-hidden animate-fade-in">
            <div className="px-4 py-3 bg-muted border-b border-border flex items-center justify-between">
              <span className="font-bold text-sm text-foreground">
                Hasil Perhitungan
              </span>
              <span className="text-xs text-muted-foreground">
                Total: {formatRp(estate)}
              </span>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-2 text-xs text-muted-foreground font-semibold">
                    Ahli Waris
                  </th>
                  <th className="text-center px-4 py-2 text-xs text-muted-foreground font-semibold">
                    Bagian
                  </th>
                  <th className="text-right px-4 py-2 text-xs text-muted-foreground font-semibold">
                    Nominal
                  </th>
                </tr>
              </thead>
              <tbody>
                {result.map((heir) => (
                  <tr
                    key={heir.heir}
                    className="border-b border-border last:border-0 hover:bg-muted/30"
                  >
                    <td className="px-4 py-3 font-medium text-foreground">
                      {heir.heir}
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground">
                      {heir.fraction}
                    </td>
                    <td className="px-4 py-3 text-right font-bold text-primary">
                      {formatRp(heir.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────
export default function Calculators() {
  const [tab, setTab] = useState<CalcTab>("zakat-mal");

  const tabs: { key: CalcTab; label: string; desc: string }[] = [
    {
      key: "zakat-mal",
      label: "Zakat Mal",
      desc: "Kalkulator zakat harta kekayaan",
    },
    {
      key: "zakat-profesi",
      label: "Zakat Profesi",
      desc: "Kalkulator zakat penghasilan",
    },
    { key: "faraidh", label: "Faraidh", desc: "Kalkulator warisan Islam" },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8 animate-fade-in">
        <p className="font-arabic text-xl text-accent mb-1">
          خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Kalkulator Syariah
        </h1>
        <p className="mt-2 text-muted-foreground">
          Hitung zakat mal, zakat profesi, dan pembagian warisan (faraidh)
          secara akurat.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "p-4 rounded-2xl border text-left transition-all duration-150",
              tab === t.key
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card hover:border-primary/30 hover:bg-muted/40",
            )}
          >
            <p
              className={cn(
                "font-bold text-sm",
                tab === t.key ? "text-primary" : "text-foreground",
              )}
            >
              {t.label}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
              {t.desc}
            </p>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        {tab === "zakat-mal" && <ZakatMalCalculator />}
        {tab === "zakat-profesi" && <ZakatProfesiCalculator />}
        {tab === "faraidh" && <FaraidhCalculator />}
      </div>

      <p className="text-xs text-muted-foreground text-center mt-4">
        Hasil kalkulator bersifat estimasi. Konsultasikan dengan lembaga amil
        zakat (LAZ) atau ulama setempat.
      </p>
    </div>
  );
}
