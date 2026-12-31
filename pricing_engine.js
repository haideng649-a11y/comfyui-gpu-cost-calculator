// ComfyUI & AI Batch Generation Cost Calculator — Verified Pricing Engine (2027-01-01)
// All default rates sourced from official public pricing docs as of 2026-12 / 2027-01.
// Users can override any rate in the UI. Zero external dependencies; works in browser & Node ESM.

export const PRICING_SNAPSHOT_DATE = "2027-01-01";

// Swap in real approved affiliate URLs ONLY after program approval; default = clean official docs.
export const PROVIDER_LINKS = {
  runpod: {
    label: "RunPod",
    pricingUrl: "https://www.runpod.io/pricing",
    affiliateUrl: "", // Fill after PartnerStack approval
    disclosure: "Affiliate link (no extra cost to you)",
  },
  vastai: {
    label: "Vast.ai",
    pricingUrl: "https://vast.ai/pricing",
    affiliateUrl: "", // Fill after dedicated Vast.ai referral account setup
    disclosure: "Referral link (no extra cost to you)",
  },
  runninghub: {
    label: "RunningHub Global",
    pricingUrl: "https://www.runninghub.ai/",
    affiliateUrl: "", // Fill after runninghub.ai affiliate signup (10% / 372d)
    disclosure: "Affiliate link (no extra cost to you)",
  },
  fal: {
    label: "Fal.ai",
    pricingUrl: "https://fal.ai/pricing",
    affiliateUrl: "",
    disclosure: "Official pricing link",
  },
  replicate: {
    label: "Replicate",
    pricingUrl: "https://replicate.com/pricing",
    affiliateUrl: "",
    disclosure: "Official pricing link",
  },
};

export const PRESETS = {
  flux_dev_1mp: {
    id: "flux_dev_1mp",
    name: "FLUX.1 [dev] 1MP Batch (24GB)",
    description: "Standard 1024x1024 product/marketing batch (~12s/img on 4090)",
    monthlyOutputs: 2000,
    secondsPerOutput: 12,
    megapixels: 1,
    vramTier: "24gb",
    podIdleOverheadPct: 35,
    coldStartSecondsPerSession: 90,
    sessionsPerMonth: 20,
    storageGb: 40,
    falPerMpUsd: 0.025,
    replicatePerOutputUsd: 0.025,
    apiSupported: true,
    localGpuCapexUsd: 2000,
    localGpuWatts: 420,
    electricityPerKwhUsd: 0.16,
    amortizationMonths: 24,
  },
  ecommerce_2k_comfy: {
    id: "ecommerce_2k_comfy",
    name: "E-Commerce 2K Retouching ComfyUI (24GB)",
    description: "Custom ControlNet + Shadow + 2K Upscale workflow (~28s/img, not standard API)",
    monthlyOutputs: 1500,
    secondsPerOutput: 28,
    megapixels: 4,
    vramTier: "24gb",
    podIdleOverheadPct: 30,
    coldStartSecondsPerSession: 120,
    sessionsPerMonth: 25,
    storageGb: 60,
    falPerMpUsd: 0.025,
    replicatePerOutputUsd: 0.025,
    apiSupported: false, // Custom multi-node ComfyUI pipeline requires GPU compute, not flat FLUX API
    localGpuCapexUsd: 2000,
    localGpuWatts: 420,
    electricityPerKwhUsd: 0.16,
    amortizationMonths: 24,
  },
  video_48gb_wan: {
    id: "video_48gb_wan",
    name: "AI Video Gen (48GB VRAM / Wan / LTX)",
    description: "Heavy 48GB ComfyUI video clip workflow (~140s/clip on L40S/A40)",
    monthlyOutputs: 300,
    secondsPerOutput: 140,
    megapixels: 1,
    vramTier: "48gb",
    podIdleOverheadPct: 25,
    coldStartSecondsPerSession: 150,
    sessionsPerMonth: 20,
    storageGb: 100,
    falPerMpUsd: 0.25, // approx per-clip custom override
    replicatePerOutputUsd: 0.25,
    apiSupported: false,
    localGpuCapexUsd: 3500, // 5090 / dual 3090 rig estimate
    localGpuWatts: 550,
    electricityPerKwhUsd: 0.16,
    amortizationMonths: 24,
  },
  flux_schnell_highvol: {
    id: "flux_schnell_highvol",
    name: "FLUX.1 [schnell] High-Volume (10,000 imgs)",
    description: "Fast 4-step drafts (~3s/img on 4090) vs $0.003/MP API",
    monthlyOutputs: 10000,
    secondsPerOutput: 3,
    megapixels: 1,
    vramTier: "24gb",
    podIdleOverheadPct: 20,
    coldStartSecondsPerSession: 60,
    sessionsPerMonth: 15,
    storageGb: 30,
    falPerMpUsd: 0.003,
    replicatePerOutputUsd: 0.003,
    apiSupported: true,
    localGpuCapexUsd: 2000,
    localGpuWatts: 420,
    electricityPerKwhUsd: 0.16,
    amortizationMonths: 24,
  },
};

// Default verified hourly / per-second rates (USD)
export const DEFAULT_RATES = {
  runpodCommunity24Hr: 0.34, // RTX 4090 Community Cloud
  runpodSecure24Hr: 0.89,    // RTX 4090 Secure / Serverless active equiv
  runpodCommunity48Hr: 0.79, // L40S Community Cloud
  runpodSecure48Hr: 1.09,    // L40S Secure Cloud
  runpodCommunity80Hr: 1.19, // A100 80GB PCIe Community
  runpodSecure80Hr: 2.10,    // A100 80GB PCIe Secure
  runpodVolumeGbMo: 0.07,    // Network volume $/GB/mo

  vastMedian24Hr: 0.40,      // RTX 4090 median verified marketplace
  vastMedian48Hr: 0.60,      // A40/L40S 48GB median
  vastMedian80Hr: 1.10,      // A100 80GB median
  vastStorageGbMo: 0.10,     // Typical host disk storage $/GB/mo

  // RunningHub Global pay-as-you-go approx equivalent (0.2 RH/s 24GB ~$0.88/hr; 0.4 RH/s 48GB ~$1.18/hr)
  runninghub24Hr: 0.88,
  runninghub48Hr: 1.18,
  runninghub80Hr: 1.95, // Estimate for Ultra/84GB tier (user editable)

  // Replicate custom GPU per-second rates
  replicateL40sPerSec: 0.000975, // $3.51/hr
  replicateA100PerSec: 0.001400, // $5.04/hr
  replicateT4PerSec: 0.000225,   // $0.81/hr
};

function clampNum(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function sanitizeInputs(raw = {}) {
  const preset = PRESETS[raw.presetId] || PRESETS.flux_dev_1mp;
  const vramTier = ["24gb", "48gb", "80gb"].includes(raw.vramTier) ? raw.vramTier : preset.vramTier;
  return {
    presetId: preset.id,
    monthlyOutputs: clampNum(raw.monthlyOutputs, 1, 1000000, preset.monthlyOutputs),
    secondsPerOutput: clampNum(raw.secondsPerOutput, 0.5, 3600, preset.secondsPerOutput),
    megapixels: clampNum(raw.megapixels, 0.25, 16, preset.megapixels),
    vramTier,
    podIdleOverheadPct: clampNum(raw.podIdleOverheadPct, 0, 300, preset.podIdleOverheadPct),
    coldStartSecondsPerSession: clampNum(raw.coldStartSecondsPerSession, 0, 900, preset.coldStartSecondsPerSession),
    sessionsPerMonth: clampNum(raw.sessionsPerMonth, 1, 500, preset.sessionsPerMonth),
    storageGb: clampNum(raw.storageGb, 0, 2000, preset.storageGb),
    falPerMpUsd: clampNum(raw.falPerMpUsd, 0.0001, 10, preset.falPerMpUsd),
    replicatePerOutputUsd: clampNum(raw.replicatePerOutputUsd, 0.0001, 10, preset.replicatePerOutputUsd),
    apiSupported: typeof raw.apiSupported === "boolean" ? raw.apiSupported : preset.apiSupported,
    localGpuCapexUsd: clampNum(raw.localGpuCapexUsd, 0, 30000, preset.localGpuCapexUsd),
    localGpuWatts: clampNum(raw.localGpuWatts, 50, 2500, preset.localGpuWatts),
    electricityPerKwhUsd: clampNum(raw.electricityPerKwhUsd, 0.01, 1.5, preset.electricityPerKwhUsd),
    amortizationMonths: clampNum(raw.amortizationMonths, 1, 60, preset.amortizationMonths),
    rates: {
      ...DEFAULT_RATES,
      ...(raw.rates || {}),
    },
  };
}

export function calculateCosts(rawInputs) {
  const inp = sanitizeInputs(rawInputs);
  const r = inp.rates;

  const activeComputeSeconds = inp.monthlyOutputs * inp.secondsPerOutput;
  const activeComputeHours = activeComputeSeconds / 3600;
  const coldStartHours = (inp.coldStartSecondsPerSession * inp.sessionsPerMonth) / 3600;

  // For interactive rented Pods (RunPod Pod / Vast.ai), users pay for active compute + setup/cold start + idle overhead
  const podBilledHours = activeComputeHours * (1 + inp.podIdleOverheadPct / 100) + coldStartHours;

  // For per-second managed/serverless workflows (RunPod Serverless / RunningHub), idle time between batches is 0, only active + tiny cold-start
  const serverlessColdHours = (Math.min(inp.coldStartSecondsPerSession, 25) * inp.sessionsPerMonth) / 3600;
  const serverlessBilledHours = activeComputeHours + serverlessColdHours;

  const runpodCommHr =
    inp.vramTier === "80gb" ? r.runpodCommunity80Hr :
    inp.vramTier === "48gb" ? r.runpodCommunity48Hr : r.runpodCommunity24Hr;
  const runpodSecHr =
    inp.vramTier === "80gb" ? r.runpodSecure80Hr :
    inp.vramTier === "48gb" ? r.runpodSecure48Hr : r.runpodSecure24Hr;
  const vastHr =
    inp.vramTier === "80gb" ? r.vastMedian80Hr :
    inp.vramTier === "48gb" ? r.vastMedian48Hr : r.vastMedian24Hr;
  const runninghubHr =
    inp.vramTier === "80gb" ? r.runninghub80Hr :
    inp.vramTier === "48gb" ? r.runninghub48Hr : r.runninghub24Hr;
  const replicateCustomPerSec =
    inp.vramTier === "80gb" ? r.replicateA100PerSec : r.replicateL40sPerSec;

  const runpodStorageUsd = inp.storageGb * r.runpodVolumeGbMo;
  const vastStorageUsd = inp.storageGb * r.vastStorageGbMo;

  const rows = [];

  // 1. RunPod Community Pod
  const rpCommCompute = podBilledHours * runpodCommHr;
  rows.push({
    id: "runpod_comm_pod",
    providerKey: "runpod",
    name: `RunPod Community Pod (${inp.vramTier.toUpperCase()})`,
    category: "Rent GPU Pod",
    monthlyUsd: rpCommCompute + runpodStorageUsd,
    computeUsd: rpCommCompute,
    storageUsd: runpodStorageUsd,
    perOutputUsd: (rpCommCompute + runpodStorageUsd) / inp.monthlyOutputs,
    billedHours: podBilledHours,
    rateLabel: `$${runpodCommHr.toFixed(2)}/hr + $${r.runpodVolumeGbMo}/GB vol`,
    notes: "Cheapest raw GPU; includes idle overhead + persistent volume.",
    customComfyOk: true,
  });

  // 2. Vast.ai Marketplace Pod
  const vastCompute = podBilledHours * vastHr;
  rows.push({
    id: "vast_pod",
    providerKey: "vastai",
    name: `Vast.ai Marketplace (${inp.vramTier.toUpperCase()} median)`,
    category: "Rent GPU Pod",
    monthlyUsd: vastCompute + vastStorageUsd,
    computeUsd: vastCompute,
    storageUsd: vastStorageUsd,
    perOutputUsd: (vastCompute + vastStorageUsd) / inp.monthlyOutputs,
    billedHours: podBilledHours,
    rateLabel: `~$${vastHr.toFixed(2)}/hr median + storage`,
    notes: "P2P marketplace; spot prices vary by host reliability.",
    customComfyOk: true,
  });

  // 3. RunPod Serverless (Scale-to-zero)
  const rpServCompute = serverlessBilledHours * runpodSecHr;
  rows.push({
    id: "runpod_serverless",
    providerKey: "runpod",
    name: `RunPod Serverless (${inp.vramTier.toUpperCase()})`,
    category: "Scale-to-Zero GPU",
    monthlyUsd: rpServCompute + runpodStorageUsd,
    computeUsd: rpServCompute,
    storageUsd: runpodStorageUsd,
    perOutputUsd: (rpServCompute + runpodStorageUsd) / inp.monthlyOutputs,
    billedHours: serverlessBilledHours,
    rateLabel: `~$${runpodSecHr.toFixed(2)}/active hr + vol`,
    notes: "Zero idle waste between bursts; requires Docker/worker setup.",
    customComfyOk: true,
  });

  // 4. RunningHub Global (Managed Cloud ComfyUI)
  const rhCompute = activeComputeHours * runninghubHr;
  rows.push({
    id: "runninghub_cloud",
    providerKey: "runninghub",
    name: `RunningHub Cloud ComfyUI (${inp.vramTier.toUpperCase()})`,
    category: "Managed ComfyUI",
    monthlyUsd: rhCompute,
    computeUsd: rhCompute,
    storageUsd: 0,
    perOutputUsd: rhCompute / inp.monthlyOutputs,
    billedHours: activeComputeHours,
    rateLabel: `~$${runninghubHr.toFixed(2)}/active hr (per-sec RH coins, $0 storage)`,
    notes: "No Docker/CUDA setup, $0 idle/storage; verify live RH coin bundle inside account.",
    customComfyOk: true,
  });

  // 5. Replicate Custom GPU Deployment (Public per-second active billing)
  const repCustomCompute = activeComputeSeconds * replicateCustomPerSec;
  rows.push({
    id: "replicate_custom",
    providerKey: "replicate",
    name: `Replicate Custom GPU (${inp.vramTier === "80gb" ? "A100 80GB" : "L40S 48GB"})`,
    category: "Hosted Custom Model",
    monthlyUsd: repCustomCompute,
    computeUsd: repCustomCompute,
    storageUsd: 0,
    perOutputUsd: repCustomCompute / inp.monthlyOutputs,
    billedHours: activeComputeHours,
    rateLabel: `$${replicateCustomPerSec.toFixed(6)}/sec ($${(replicateCustomPerSec * 3600).toFixed(2)}/hr)`,
    notes: "Public model active-second billing; private deployments bill idle time too.",
    customComfyOk: true,
  });

  // 6. Flat Per-Output Serverless APIs (Fal.ai & Replicate Official FLUX)
  if (inp.apiSupported) {
    const billedMp = Math.ceil(inp.megapixels);
    const falTotal = inp.monthlyOutputs * billedMp * inp.falPerMpUsd;
    rows.push({
      id: "fal_api",
      providerKey: "fal",
      name: "Fal.ai Serverless API (per-MP)",
      category: "Pay-Per-Output API",
      monthlyUsd: falTotal,
      computeUsd: falTotal,
      storageUsd: 0,
      perOutputUsd: falTotal / inp.monthlyOutputs,
      billedHours: 0,
      rateLabel: `$${inp.falPerMpUsd}/MP × ${billedMp} MP (rounded up)`,
      notes: "Zero setup, instant scale; only works for standard hosted models (not custom ComfyUI graphs).",
      customComfyOk: false,
    });

    const repFlatTotal = inp.monthlyOutputs * inp.replicatePerOutputUsd;
    rows.push({
      id: "replicate_flat",
      providerKey: "replicate",
      name: "Replicate Official Endpoint (per-image)",
      category: "Pay-Per-Output API",
      monthlyUsd: repFlatTotal,
      computeUsd: repFlatTotal,
      storageUsd: 0,
      perOutputUsd: repFlatTotal / inp.monthlyOutputs,
      billedHours: 0,
      rateLabel: `$${inp.replicatePerOutputUsd}/image`,
      notes: "Flat rate for official FLUX endpoints; zero idle cost.",
      customComfyOk: false,
    });
  }

  // 7. Local GPU Ownership (Amortized CapEx + Electricity)
  const kwhUsed = (inp.localGpuWatts / 1000) * activeComputeHours;
  const electricityUsd = kwhUsed * inp.electricityPerKwhUsd;
  const capexPerMonthUsd = inp.localGpuCapexUsd / inp.amortizationMonths;
  const localTotal = capexPerMonthUsd + electricityUsd;
  rows.push({
    id: "local_gpu",
    providerKey: null,
    name: `Local GPU Rig ($${inp.localGpuCapexUsd} / ${inp.amortizationMonths}mo)`,
    category: "Self-Hosted Hardware",
    monthlyUsd: localTotal,
    computeUsd: electricityUsd,
    storageUsd: capexPerMonthUsd,
    perOutputUsd: localTotal / inp.monthlyOutputs,
    billedHours: activeComputeHours,
    rateLabel: `$${capexPerMonthUsd.toFixed(2)}/mo CapEx + $${electricityUsd.toFixed(2)} power`,
    notes: `${kwhUsed.toFixed(1)} kWh/mo @ $${inp.electricityPerKwhUsd}/kWh. Marginal power cost alone is $${(electricityUsd / inp.monthlyOutputs).toFixed(5)}/output.`,
    customComfyOk: true,
  });

  rows.sort((a, b) => a.monthlyUsd - b.monthlyUsd);

  const cheapestCloud = rows.find((x) => x.id !== "local_gpu");
  const localRow = rows.find((x) => x.id === "local_gpu");
  const monthlySavingsVsCheapestCloud = cheapestCloud ? cheapestCloud.monthlyUsd - electricityUsd : 0;
  const breakEvenMonths =
    monthlySavingsVsCheapestCloud > 0 && inp.localGpuCapexUsd > 0
      ? inp.localGpuCapexUsd / monthlySavingsVsCheapestCloud
      : null;

  return {
    inputs: inp,
    summary: {
      activeComputeHours,
      podBilledHours,
      cheapestOverall: rows[0],
      cheapestCloud,
      localRow,
      breakEvenMonths,
      electricityUsd,
    },
    rows,
  };
}

export function buildMarkdownReport(result, pageUrl = "") {
  const { inputs, summary, rows } = result;
  const lines = [
    `### AI / ComfyUI Batch Cost Comparison (${PRICING_SNAPSHOT_DATE} rates)`,
    `- **Workload**: ${inputs.monthlyOutputs.toLocaleString()} outputs/mo · ${inputs.secondsPerOutput}s/output · ${inputs.vramTier.toUpperCase()} VRAM · ${inputs.podIdleOverheadPct}% Pod idle overhead · ${inputs.storageGb} GB storage`,
    `- **Active GPU time**: ${summary.activeComputeHours.toFixed(1)} hrs/mo (Rented Pod billed: ${summary.podBilledHours.toFixed(1)} hrs/mo)`,
    "",
    "| Option | Monthly Cost | Cost / Output | Billing Basis |",
    "| :--- | ---: | ---: | :--- |",
  ];
  for (const row of rows) {
    lines.push(
      `| ${row.name} | $${row.monthlyUsd.toFixed(2)} | $${row.perOutputUsd.toFixed(4)} | ${row.rateLabel} |`
    );
  }
  if (summary.breakEvenMonths) {
    lines.push(
      "",
      `> Local $${inputs.localGpuCapexUsd} GPU break-even vs cheapest cloud (${summary.cheapestCloud.name}): **${summary.breakEvenMonths.toFixed(1)} months** (electricity only: $${summary.electricityUsd.toFixed(2)}/mo).`
    );
  } else {
    lines.push(
      "",
      `> At this volume, renting cloud (${summary.cheapestCloud.name} @ $${summary.cheapestCloud.monthlyUsd.toFixed(2)}/mo) beats buying a $${inputs.localGpuCapexUsd} local GPU.`
    );
  }
  if (pageUrl) {
    lines.push(`> Interactive scenario link: ${pageUrl}`);
  }
  return lines.join("\n");
}
