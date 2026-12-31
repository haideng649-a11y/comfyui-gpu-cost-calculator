# ComfyUI & AI Batch Generation Cost Calculator (2027)

**Live Calculator:** https://haideng649-a11y.github.io/comfyui-gpu-cost-calculator/

A free, zero-backend, zero-login static calculator for comparing **real monthly batch generation costs** across:
- **RunPod** (Community Cloud Pod, Secure Cloud, Serverless + Network Volume)
- **Vast.ai** (Marketplace median GPU + host storage)
- **RunningHub Global** (Managed per-second Cloud ComfyUI, `$0` idle & storage)
- **Fal.ai** (Pay-per-megapixel Serverless FLUX endpoints)
- **Replicate** (Official per-output endpoints & custom per-second GPU)
- **Local GPU Rig** (RTX 4090 / 5090 CapEx amortization + electricity `$/kWh` break-even)

## Why another calculator?
Most comparisons only look at headline hourly GPU rates and ignore:
1. **Rented Pod idle & workflow-tweaking overhead (`+20%–40%`)** plus cold-start setup time across sessions;
2. **Persistent network volume / disk storage (`$0.07–$0.10/GB/mo`)** billed even while Pods are stopped;
3. **Custom ComfyUI graph compatibility** (many multi-node ControlNet/LoRA pipelines cannot run on flat per-image APIs);
4. **Local GPU break-even math** (at 2,000 FLUX.1 `[dev]` images/month, buying a `$2,000` RTX 4090 purely for batching takes years to pay off compared to `$6/mo` cloud compute).

## Features
- 4 realistic workload presets (FLUX.1 `[dev]` 1MP, E-Commerce 2K ComfyUI, 48GB AI Video Gen, FLUX.1 `[schnell]` 10k batch)
- Live rate overrides if you get a better spot price or provider pricing changes
- **Copy Reddit Markdown Table** button to paste clean comparisons directly into `r/comfyui` / `r/LocalLLaMA` threads
- **Copy Shareable Scenario Link** (URL query parameters, zero database)

## Run tests locally
```bash
node test_calc.mjs
```

## Pricing Snapshot & Corrections
Default rates reflect public official pricing docs verified on **2027-01-01**. Spotted an outdated rate? Open an issue or PR!
