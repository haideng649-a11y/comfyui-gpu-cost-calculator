import assert from "node:assert/strict";
import { calculateCosts, buildMarkdownReport, PRESETS } from "./pricing_engine.js";

// Test 1: Standard FLUX.1 [dev] 2,000 images/mo
{
  const res = calculateCosts({ presetId: "flux_dev_1mp" });
  assert.equal(res.inputs.monthlyOutputs, 2000);
  // 2000 * 12s = 24,000s = 6.6667 hrs
  assert.ok(Math.abs(res.summary.activeComputeHours - 2000 * 12 / 3600) < 1e-6);
  // Fal.ai 1MP * $0.025 * 2000 = $50.00
  const fal = res.rows.find((r) => r.id === "fal_api");
  assert.ok(fal, "Fal API row should exist for standard FLUX preset");
  assert.ok(Math.abs(fal.monthlyUsd - 50.0) < 1e-6, `Expected Fal $50, got ${fal.monthlyUsd}`);
  // Sorted ascending
  for (let i = 1; i < res.rows.length; i++) {
    assert.ok(res.rows[i].monthlyUsd >= res.rows[i - 1].monthlyUsd, "Rows must be sorted ascending");
  }
  console.log("PASS Test 1: FLUX.1 [dev] 2,000 imgs -> cheapest:", res.summary.cheapestOverall.name, `$${res.summary.cheapestOverall.monthlyUsd.toFixed(2)}`);
}

// Test 2: Custom 2K ComfyUI workflow (apiSupported = false -> hides flat API rows)
{
  const res = calculateCosts({ presetId: "ecommerce_2k_comfy" });
  assert.equal(res.rows.find((r) => r.id === "fal_api"), undefined);
  assert.equal(res.rows.find((r) => r.id === "replicate_flat"), undefined);
  const rh = res.rows.find((r) => r.id === "runninghub_cloud");
  // 1500 * 28s = 42,000s = 11.6667 hrs * $0.88 = $10.2667
  assert.ok(Math.abs(rh.monthlyUsd - (1500 * 28 / 3600) * 0.88) < 1e-4);
  console.log("PASS Test 2: E-Commerce 2K ComfyUI -> cheapest:", res.summary.cheapestOverall.name, `$${res.summary.cheapestOverall.monthlyUsd.toFixed(2)}`);
}

// Test 3: High volume local break-even math (30,000 heavy 48GB video clips)
{
  const res = calculateCosts({
    presetId: "video_48gb_wan",
    monthlyOutputs: 4000,
    secondsPerOutput: 120,
    vramTier: "48gb",
    localGpuCapexUsd: 3500,
  });
  assert.ok(res.summary.breakEvenMonths !== null && res.summary.breakEvenMonths < 60, "High volume should yield finite break-even months");
  console.log("PASS Test 3: High-volume 48GB local break-even:", res.summary.breakEvenMonths.toFixed(1), "months");
}

// Test 4: Edge cases / NaN / negative inputs clamped cleanly
{
  const res = calculateCosts({
    monthlyOutputs: -999,
    secondsPerOutput: "not-a-number",
    podIdleOverheadPct: 99999,
    megapixels: 1.2, // Fal rounds up to 2 MP
    apiSupported: true,
    falPerMpUsd: 0.025,
  });
  assert.equal(res.inputs.monthlyOutputs, 1);
  assert.equal(res.inputs.podIdleOverheadPct, 300);
  const fal = res.rows.find((r) => r.id === "fal_api");
  assert.ok(Math.abs(fal.monthlyUsd - 0.05) < 1e-6, "Fal should round 1.2MP up to 2MP ($0.05)");
  console.log("PASS Test 4: Sanitization & Fal MP ceil rounding verified");
}

// Test 5: Markdown export check
{
  const res = calculateCosts({ presetId: "flux_schnell_highvol" });
  const md = buildMarkdownReport(res, "https://example.com/?p=flux_schnell_highvol");
  assert.ok(md.includes("| Option | Monthly Cost |"));
  assert.ok(md.includes("https://example.com/?p=flux_schnell_highvol"));
  console.log("PASS Test 5: Reddit Markdown export generated cleanly (" + md.length + " chars)");
}

// Print summary of all presets for human inspection
console.log("\n=== Preset Quick Comparison ===");
for (const key of Object.keys(PRESETS)) {
  const res = calculateCosts({ presetId: key });
  console.log(`- ${PRESETS[key].name}: #1 ${res.rows[0].name} ($${res.rows[0].monthlyUsd.toFixed(2)}/mo) | #2 ${res.rows[1].name} ($${res.rows[1].monthlyUsd.toFixed(2)}/mo)`);
}
