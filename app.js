/* moonbit-corpus interactive benchmark dashboard (zero build deps, works via https:// & file://) */

const FALLBACK_DATA = {
  meta: {
    project: "moonbit-corpus",
    version: "v1.0",
    updated_at: "2026-12-06",
    hardware: "NVIDIA L4 24GB (Ada sm_89 · Native BF16 + Liger-Kernel + vLLM)",
    holdout_total: 736,
    holdout_splits: {
      humaneval: 154,
      mbpp: 355,
      mceval_hard: 227,
    },
    hyperparams: {
      precision: "Native BF16 + Liger-Kernel (Zero 4-bit quantization loss)",
      max_seq_length: 4096,
      lora_r: 16,
      lora_alpha: 32,
      cpt_steps: 120,
      cpt_tokens_fed: "3.93M / 47.63M (8.2% of 1 epoch)",
      sft_steps: 200,
      sft_epoch_fed: "0.44 epoch (1,600 / 3,607 samples)",
      rlvr_steps: 24,
      rlvr_group_size: 2,
      rlvr_max_completion: 768,
      eval_max_new_tokens: 512,
      eval_decoding: "Greedy @1 (Zero compiler feedback)",
    },
  },
  corpus: {
    total_harvested_modules: 4106,
    community_repos_added: 339,
    permissive_entered: 3320,
    total_cpt_tokens_m: 47.63,
    configs: [
      {
        id: "cpt_permissive",
        rows: 2037,
        hero_stat: "47.63M",
        hero_unit_zh: "tokens · 849 仓库簇 · 2,037 包",
        hero_unit_en: "tokens · 849 repo clusters · 2,037 packs",
        metric_label_zh: "47.63M tokens · 849 仓库簇",
        metric_label_en: "47.63M tokens · 849 repo clusters",
        detail_zh: "767 tier1_verified + 1,270 tier2_migrated；单簇占比上限 1.11% (≤8%)；含 AST 对齐 FIM 区间",
        detail_en: "767 tier1_verified + 1,270 tier2_migrated; max single-cluster share 1.11% (≤8%); AST-aligned FIM spans",
        license: "Permissive Only",
      },
      {
        id: "sft_permissive",
        rows: 3607,
        hero_stat: "3,607",
        hero_unit_zh: "条指令样本 · 100% 零警告编译",
        hero_unit_en: "instruction pairs · 100% --deny-warn",
        metric_label_zh: "3,607 条指令样本 · 100% 零警告编译",
        metric_label_en: "3,607 instruction pairs · 100% --deny-warn",
        detail_zh: "3,213 docstring_to_code + 394 compiler_repair；全部通过 moon check --deny-warn 校验",
        detail_en: "3,213 docstring_to_code + 394 compiler_repair; 100% verified under moon check --deny-warn",
        license: "Permissive · 0% ShareAlike",
      },
      {
        id: "rl_verifiable",
        rows: 275,
        hero_stat: "275",
        hero_unit_zh: "道可验证题 · 64 独占簇",
        hero_unit_en: "verifiable tasks · 64 exclusive clusters",
        metric_label_zh: "252 train + 23 val · 64 独占簇",
        metric_label_en: "252 train + 23 val · 64 exclusive clusters",
        detail_zh: "252 train + 23 val；零权限 Wasm 沙箱验证；正/负双探针校验 (ref_score=1.0, cheat_score=0.0)",
        detail_en: "252 train + 23 val; zero-privilege Wasm sandbox; positive/negative probe verified (ref_score=1.0, cheat_score=0.0)",
        license: "Permissive · RL-Exclusive",
      },
      {
        id: "cpt_docs_cc_by_sa",
        rows: 23,
        hero_stat: "23",
        hero_unit_zh: "篇官方文档 · 物理隔离分片",
        hero_unit_en: "official docs · physically isolated",
        metric_label_zh: "23 篇官方文档 · 物理隔离",
        metric_label_en: "23 official docs · physically isolated",
        detail_zh: "经 git log --follow 与 git blame 逐行版权溯源的 moonbit-docs 1.0 官方文档，独立封装不混入宽容许可分片",
        detail_en: "Line-level git blame provenance-verified official moonbit-docs, isolated from permissive configs",
        license: "CC-BY-SA-4.0 · Isolated",
      },
    ],
    qa_gates: [
      {
        key: "holdout_leaks",
        value: "0 / 736",
        label_zh: "保留评测集泄露数",
        label_en: "Holdout Benchmark Leaks",
        passed: true,
      },
      {
        key: "exact_dupes",
        value: "0",
        label_zh: "跨文件 SHA-256 精确重复",
        label_en: "Exact SHA-256 Duplicates",
        passed: true,
      },
      {
        key: "cluster_overlap",
        value: "∅ (0)",
        label_zh: "(CPT ∪ SFT) ∩ RL 簇重叠",
        label_en: "(CPT ∪ SFT) ∩ RL Cluster Overlap",
        passed: true,
      },
      {
        key: "max_cluster_share",
        value: "1.11%",
        label_zh: "单仓库簇最高 Token 占比 (阈值 ≤8%)",
        label_en: "Max Single-Cluster Share (Cap ≤8%)",
        passed: true,
      },
      {
        key: "reward_seam",
        value: "1.0 / 0.0",
        label_zh: "RLVR 奖励探针 (真解=1.0 / 作弊桩=0.0)",
        label_en: "RLVR Seam Check (Ref=1.0 / Cheat=0.0)",
        passed: true,
      },
      {
        key: "static_qa",
        value: "PASS",
        label_zh: "Stage-6 静态门禁 Violations = []",
        label_en: "Stage-6 Static QA Violations = []",
        passed: true,
      },
    ],
  },
  models: [
    {
      id: "seed-coder-8b",
      name: "ByteDance-Seed/Seed-Coder-8B-Base",
      short_name: "Seed-Coder-8B",
      family: "Seed-Coder",
      params: "8B",
      tasks: 736,
      status: "done",
      status_note_zh: "736 题全四阶段已收官 · 5/5 Layer-5 质量门禁 PASS（0 泄露）",
      status_note_en: "All 4 stages (736 tasks) complete · 5/5 Layer-5 QA gates PASS (0 leaks)",
      accent: "#2563EB",
      accent_dark: "#5B9BFF",
      stages: [
        {
          stage: "baseline",
          label: "Baseline",
          status: "done",
          val_ppl: 1.347,
          compile_at_1: 5.71,
          strict_compile_at_1: 4.35,
          pass_at_1: 3.26,
          solved: 24,
          compiled: 42,
          strict_compiled: 32,
          by_benchmark: {
            humaneval: { pass_at_1: 6.49, compile_at_1: 9.09, strict_compile_at_1: 8.44 },
            mbpp: { pass_at_1: 2.82, compile_at_1: 4.51, strict_compile_at_1: 2.25 },
            mceval_hard: { pass_at_1: 1.76, compile_at_1: 5.29, strict_compile_at_1: 4.85 },
          },
        },
        {
          stage: "plus_cpt",
          label: "+CPT",
          status: "done",
          note_zh: "120 steps · 3.93M tok (8.2% epoch)",
          note_en: "120 steps · 3.93M tok (8.2% epoch)",
          val_ppl: 1.278,
          compile_at_1: 6.52,
          strict_compile_at_1: 1.09,
          pass_at_1: 4.35,
          solved: 32,
          compiled: 48,
          strict_compiled: 8,
          by_benchmark: {
            humaneval: { pass_at_1: 14.29, compile_at_1: 16.23, strict_compile_at_1: 1.95 },
            mbpp: { pass_at_1: 1.13, compile_at_1: 2.82, strict_compile_at_1: 0.85 },
            mceval_hard: { pass_at_1: 2.64, compile_at_1: 5.73, strict_compile_at_1: 0.88 },
          },
        },
        {
          stage: "plus_sft",
          label: "+SFT",
          status: "done",
          note_zh: "200 steps · 0.44 epoch",
          note_en: "200 steps · 0.44 epoch",
          val_ppl: 1.279,
          compile_at_1: 63.04,
          strict_compile_at_1: 60.19,
          pass_at_1: 39.95,
          solved: 294,
          compiled: 464,
          strict_compiled: 443,
          by_benchmark: {
            humaneval: { pass_at_1: 46.75, compile_at_1: 68.18, strict_compile_at_1: 66.23 },
            mbpp: { pass_at_1: 52.68, compile_at_1: 74.65, strict_compile_at_1: 73.24 },
            mceval_hard: { pass_at_1: 15.42, compile_at_1: 41.41, strict_compile_at_1: 35.68 },
          },
        },
        {
          stage: "plus_rlvr",
          label: "+RLVR",
          status: "done",
          note_zh: "GRPO 24 steps · 192 次 Wasm 沙箱验证",
          note_en: "GRPO 24 steps · 192 Wasm sandbox rollouts",
          val_ppl: 1.279,
          compile_at_1: 64.67,
          strict_compile_at_1: 61.41,
          pass_at_1: 41.03,
          solved: 302,
          compiled: 476,
          strict_compiled: 452,
          by_benchmark: {
            humaneval: { pass_at_1: 48.7, compile_at_1: 68.18, strict_compile_at_1: 66.23 },
            mbpp: { pass_at_1: 52.39, compile_at_1: 75.49, strict_compile_at_1: 73.52 },
            mceval_hard: { pass_at_1: 18.06, compile_at_1: 45.37, strict_compile_at_1: 39.21 },
          },
        },
      ],
    },
    {
      id: "qwen25-coder-7b",
      name: "Qwen/Qwen2.5-Coder-7B",
      short_name: "Qwen2.5-Coder-7B",
      family: "Qwen2.5-Coder",
      params: "7B",
      tasks: 736,
      status: "queued",
      status_note_zh: "Baseline 736 题已完成；阶段 2–4 排队中（Seed-Coder 完成后自动接续）",
      status_note_en: "736-task Baseline complete; Stages 2–4 queued right after Seed-Coder",
      accent: "#7B61FF",
      accent_dark: "#A78BFA",
      stages: [
        {
          stage: "baseline",
          label: "Baseline",
          status: "done",
          val_ppl: 1.372,
          compile_at_1: 4.21,
          strict_compile_at_1: 2.85,
          pass_at_1: 2.17,
          solved: 16,
          compiled: 31,
          strict_compiled: 21,
          by_benchmark: {
            humaneval: { pass_at_1: 4.55, compile_at_1: null, strict_compile_at_1: null },
            mbpp: { pass_at_1: 1.69, compile_at_1: null, strict_compile_at_1: null },
            mceval_hard: { pass_at_1: 1.32, compile_at_1: null, strict_compile_at_1: null },
          },
        },
        {
          stage: "plus_cpt",
          label: "+CPT",
          status: "pending",
          note_zh: "待运行 · 120 steps (同配超参)",
          note_en: "Queued · 120 steps (matched hyperparams)",
          val_ppl: null,
          compile_at_1: null,
          strict_compile_at_1: null,
          pass_at_1: null,
          solved: null,
          compiled: null,
          strict_compiled: null,
          by_benchmark: null,
        },
        {
          stage: "plus_sft",
          label: "+SFT",
          status: "pending",
          note_zh: "待运行 · 200 steps (同配超参)",
          note_en: "Queued · 200 steps (matched hyperparams)",
          val_ppl: null,
          compile_at_1: null,
          strict_compile_at_1: null,
          pass_at_1: null,
          solved: null,
          compiled: null,
          strict_compiled: null,
          by_benchmark: null,
        },
        {
          stage: "plus_rlvr",
          label: "+RLVR",
          status: "pending",
          note_zh: "待运行 · GRPO 24 steps (同配超参)",
          note_en: "Queued · GRPO 24 steps (matched hyperparams)",
          val_ppl: null,
          compile_at_1: null,
          strict_compile_at_1: null,
          pass_at_1: null,
          solved: null,
          compiled: null,
          strict_compiled: null,
          by_benchmark: null,
        },
      ],
    },
    {
      id: "pilot-qwen-1.5b",
      name: "Qwen/Qwen2.5-Coder-1.5B (Pilot · T4)",
      short_name: "Pilot 1.5B",
      family: "Pilot Validation",
      params: "1.5B",
      tasks: 36,
      status: "done",
      status_note_zh: "1.2% 小样本先导验证（52 CPT + 50 SFT + 12 RLVR），36 题全四阶段已收官",
      status_note_en: "1.2% pilot validation (52 CPT + 50 SFT + 12 RLVR), 36-task 4-stage run complete",
      accent: "#C85A67",
      accent_dark: "#E07A86",
      stages: [
        {
          stage: "baseline",
          label: "Baseline",
          status: "done",
          val_ppl: 1.78,
          compile_at_1: 0.0,
          strict_compile_at_1: 0.0,
          pass_at_1: 0.0,
          solved: 0,
          compiled: 0,
          strict_compiled: 0,
          by_benchmark: {
            humaneval: { pass_at_1: 0.0 },
            mbpp: { pass_at_1: 0.0 },
          },
        },
        {
          stage: "plus_cpt",
          label: "+CPT",
          status: "done",
          note_zh: "60 steps (997k tok)",
          note_en: "60 steps (997k tok)",
          val_ppl: 1.75,
          compile_at_1: 22.22,
          strict_compile_at_1: 0.0,
          pass_at_1: 0.0,
          solved: 0,
          compiled: 8,
          strict_compiled: 0,
          by_benchmark: {
            humaneval: { pass_at_1: 0.0 },
            mbpp: { pass_at_1: 0.0 },
          },
        },
        {
          stage: "plus_sft",
          label: "+SFT",
          status: "done",
          note_zh: "60 steps",
          note_en: "60 steps",
          val_ppl: 2.3,
          compile_at_1: 38.89,
          strict_compile_at_1: 36.11,
          pass_at_1: 22.22,
          solved: 8,
          compiled: 14,
          strict_compiled: 13,
          by_benchmark: {
            humaneval: { pass_at_1: 25.0 },
            mbpp: { pass_at_1: 35.29 },
          },
        },
        {
          stage: "plus_rlvr",
          label: "+RLVR",
          status: "done",
          note_zh: "15 steps GRPO",
          note_en: "15 steps GRPO",
          val_ppl: 2.3,
          compile_at_1: 36.11,
          strict_compile_at_1: 33.33,
          pass_at_1: 22.22,
          solved: 8,
          compiled: 13,
          strict_compiled: 12,
          by_benchmark: {
            humaneval: { pass_at_1: 25.0 },
            mbpp: { pass_at_1: 35.29 },
          },
        },
      ],
    },
  ],
  external_references: [
    {
      label_zh: "前沿通用大模型裸跑 (IEEE TSE 论文均值)",
      label_en: "Frontier LLMs Zero-Shot (IEEE TSE Paper)",
      model_tag: "Zero-Shot",
      mceval_hard: 1.0,
      kind: "ref",
    },
    {
      label_zh: "Seed-Coder-8B Baseline (本实验裸跑)",
      label_en: "Seed-Coder-8B Baseline (This Study)",
      model_tag: "8B Base",
      mceval_hard: 1.76,
      kind: "baseline",
    },
    {
      label_zh: "Seed-Coder-8B +CPT +SFT +RLVR (本实验 · 8.2% CPT + 0.44 轮 SFT + 24 步 RLVR)",
      label_en: "Seed-Coder-8B +CPT +SFT +RLVR (Ours · Partial Epoch LoRA r=16)",
      model_tag: "8B LoRA",
      mceval_hard: 18.06,
      kind: "ours",
    },
    {
      label_zh: "Qwen2.5-Coder-32B + MoonBit CPT (IEEE TSE 官方论文)",
      label_en: "Qwen2.5-Coder-32B + MoonBit CPT (IEEE TSE Official)",
      model_tag: "32B (4×)",
      mceval_hard: 25.86,
      kind: "ref_strong",
    },
  ],
};

const I18N = {
  zh: {
    nav_benchmarks: "评测看板",
    nav_breakdown: "分题集拆解",
    nav_corpus: "语料结构",
    nav_pipeline: "五阶段流程",
    nav_sponsor: "赞助算力",
    hero_live_eyebrow: "OPEN-SOURCE RELEASE · 736 LOCKED HOLDOUTS",
    hero_title_html:
      '经编译器与 Wasm 沙箱静态验证的<br class="hero-br" /><span class="brand-accent">MoonBit 1.0</span> 大模型训练语料',
    hero_subtitle:
      "覆盖继续预训练（CPT）、零警告微调（SFT）与可验证强化学习（RLVR）。全量语料已通过 Stage-6 静态门禁，Seed-Coder-8B-Base 736 题全四阶段已收官（pass@1 3.26% → 41.03%，12.59×）。",
    sec_bench_eyebrow: "01 / 4-STAGE PROXY ABLATION",
    sec_bench_title: "双模型四阶段实测看板（736 题全量）",
    sec_bench_desc:
      "同时汇报绝对分数与相对 Baseline 的净提升（Δ pp / val_ppl）。尚未跑完的实验阶段在零基线上诚实留空槽位，待真机出分后直接写入 benchmarks.json。",
    sec_break_eyebrow: "02 / BENCHMARK DEEP DIVE",
    sec_break_title: "分题集实测拆解 & 外部论文基准对照",
    sec_break_desc:
      "HumanEval（154 题）、MBPP（355 题）与 McEval-Hard（227 题）全部采用确定性贪婪解码一次盲写（@1，零编译器重试），在真机 Wasm 沙箱中执行完整单元测试。",
    card_seed_break_title: "Seed-Coder-8B-Base 分题集跃升（Baseline → +RLVR）",
    card_seed_break_sub: "仅喂入 8.2% CPT（3.93M tok）+ 0.44 轮 SFT + 24 步 RLVR，三大评测集均录得大幅绝对跃升。",
    card_ext_ref_title: "McEval-Hard 难题横向参照（对比 IEEE TSE 官方论文）",
    card_ext_ref_sub: "参照《No Resource, No Benchmarks, No Problem?》公布的 MoonBit McEval-Hard pass@1 水平（统一 0%–30% 标尺）。",
    sec_corpus_eyebrow: "03 / VERIFIED CORPUS ANATOMY",
    sec_corpus_title: "全量 v1 语料组成与 Stage-6 静态质量门禁",
    sec_corpus_desc:
      "覆盖 mooncakes.io 全量 4,106 个模块、官方仓与 339 个社区仓；经物理 LICENSE/SPDX 门控后 ~3,320 个宽容许可模块入库。Stage-6 静态编译、去重与 Wasm 探针门禁及 Seed-Coder-8B Layer-5 全部 5 项门禁均已通过。",
    qa_ledger_title: "STAGE-6 STATIC AUDIT LEDGER",
    qa_ledger_status: "6 / 6 STATIC GATES PASSED · SEED-8B 5 / 5 LAYER-5 PASS",
    sec_pipe_eyebrow: "04 / END-TO-END VERIFICATION",
    sec_pipe_title: "五阶段验证流程与当前实时进度",
    sec_pipe_desc:
      "两家独立基座模型（Seed-Coder-8B 与 Qwen2.5-Coder-7B）锁定完全一致的数据切分、超参数与评测沙箱，确保提分结论归因于语料质量而非基座偶然性。",
    footer_copy: " · MoonBit 1.0 编译器与 Wasm 沙箱验证语料看板 · 更新于 ",
    tab_compare: "双模型对比",
    status_done: "已出分",
    status_running: "运行中",
    status_pending: "排队中",
    th_stage: "阶段",
    th_status: "状态",
    th_val_ppl: "val_ppl ↓",
    th_compile: "compile@1",
    th_strict: "strict_compile@1",
    th_pass: "pass@1 (Δ vs Base)",
    th_solved: "一次通过",
    partial_note:
      "<strong>说明（为何仍远未达语料上限）：</strong>当前 Colab L4 代理验证每模型仅跑 <code>CPT 120 steps (3.93M / 47.63M tok = 8.2%)</code> + <code>SFT 200 steps (0.44 epoch)</code> + <code>RLVR 24 steps</code>（<code>LoRA r=16</code>），且评测采用单次无反馈盲写（<code>max_new_tokens=512</code>）。跑满全量 epoch 或切换 32B 基座后仍有显著上升空间。",
    ext_ref_note:
      "<strong>解读：</strong>前沿通用模型裸跑 MoonBit McEval-Hard 仅 ~0–1%，官方论文用 4 倍参数量的 <code>Qwen2.5-Coder-32B</code> 做 CPT 达到 ~25.86%；本实验仅用 <strong>8B LoRA (r=16)</strong> 喂入 8.2% CPT + 0.44 轮 SFT + 24 步 RLVR 即从 1.76% 跃升至 <strong>18.06%（10.26×）</strong>。",
  },
  en: {
    nav_benchmarks: "Benchmarks",
    nav_breakdown: "Breakdown",
    nav_corpus: "Corpus",
    nav_pipeline: "Pipeline",
    nav_sponsor: "Sponsor Compute",
    hero_live_eyebrow: "OPEN-SOURCE RELEASE · 736 LOCKED HOLDOUTS",
    hero_title_html:
      'Compiler- &amp; Wasm-Verified<br class="hero-br" /> <span class="brand-accent">MoonBit 1.0</span> LLM Training Corpus',
    hero_subtitle:
      "End-to-end CPT, zero-warning SFT, and verifiable RLVR corpus suite. Stage-6 static QA passed and Seed-Coder-8B-Base completed all 4 stages across 736 locked holdout tasks (pass@1 3.26% → 41.03%, 12.59×).",
    sec_bench_eyebrow: "01 / 4-STAGE PROXY ABLATION",
    sec_bench_title: "Dual-Model 4-Stage Evaluation Dashboard (736 Tasks)",
    sec_bench_desc:
      "Reports both absolute scores and net Δ vs Baseline (pp / val_ppl). Unfinished runs stay honestly anchored at zero on the baseline until verified GPU metrics land in benchmarks.json.",
    sec_break_eyebrow: "02 / BENCHMARK DEEP DIVE",
    sec_break_title: "Per-Benchmark Breakdown & Literature Reference",
    sec_break_desc:
      "HumanEval (154), MBPP (355), and McEval-Hard (227) are all evaluated with deterministic greedy decoding (@1, zero compiler retries) inside a real MoonBit 1.0 + Wasm sandbox.",
    card_seed_break_title: "Seed-Coder-8B-Base Per-Benchmark Leap (Baseline → +RLVR)",
    card_seed_break_sub: "Substantial absolute gains across all three suites with only 8.2% CPT + 0.44 epoch SFT + 24 RLVR steps.",
    card_ext_ref_title: "McEval-Hard Comparison vs Published IEEE TSE Benchmark",
    card_ext_ref_sub: "Contextualized against published MoonBit McEval-Hard pass@1 scores (unified 0%–30% scale).",
    sec_corpus_eyebrow: "03 / VERIFIED CORPUS ANATOMY",
    sec_corpus_title: "Full-Scale v1 Corpus & Stage-6 Static QA Ledger",
    sec_corpus_desc:
      "Harvested from 4,106 mooncakes.io modules, official repos, and 339 community repos; ~3,320 permissive modules passed physical license gating. All Stage-6 static checks and Seed-Coder-8B 5/5 Layer-5 QA gates passed.",
    qa_ledger_title: "STAGE-6 STATIC AUDIT LEDGER",
    qa_ledger_status: "6 / 6 STATIC GATES PASSED · SEED-8B 5 / 5 LAYER-5 PASS",
    sec_pipe_eyebrow: "04 / END-TO-END VERIFICATION",
    sec_pipe_title: "5-Stage Verification Pipeline & Live Progress",
    sec_pipe_desc:
      "Both Seed-Coder-8B and Qwen2.5-Coder-7B share identical splits, hyperparameters, and sandbox verification so gains prove corpus quality rather than model luck.",
    footer_copy: " · MoonBit 1.0 Compiler- & Wasm-Verified Corpus Dashboard · Updated ",
    tab_compare: "Dual-Model Compare",
    status_done: "Verified",
    status_running: "Running",
    status_pending: "Queued",
    th_stage: "Stage",
    th_status: "Status",
    th_val_ppl: "val_ppl ↓",
    th_compile: "compile@1",
    th_strict: "strict_compile@1",
    th_pass: "pass@1 (Δ vs Base)",
    th_solved: "Solved @1",
    partial_note:
      "<strong>Why this is still well below the corpus ceiling:</strong> Current Colab L4 proxy runs feed only <code>CPT 120 steps (3.93M / 47.63M tok = 8.2%)</code> + <code>SFT 200 steps (0.44 epoch)</code> + <code>RLVR 24 steps</code> with <code>LoRA r=16</code>, evaluated via single-shot greedy decoding (<code>max_new_tokens=512</code>, zero compiler retries).",
    ext_ref_note:
      "<strong>Takeaway:</strong> Frontier zero-shot LLMs average ~0–1% on MoonBit McEval-Hard; the IEEE TSE paper reaches ~25.86% using a 4× larger <code>Qwen2.5-Coder-32B + CPT</code>. Our <strong>8B LoRA (r=16)</strong> already leaps from 1.76% to <strong>18.06% (10.26×)</strong> on partial epochs + 24 GRPO steps.",
  },
};

const ICON_MOON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>`;

const ICON_SUN = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="4.5"></circle>
    <line x1="12" y1="2" x2="12" y2="4.5"></line>
    <line x1="12" y1="19.5" x2="12" y2="22"></line>
    <line x1="4.93" y1="4.93" x2="6.7" y2="6.7"></line>
    <line x1="17.3" y1="17.3" x2="19.07" y2="19.07"></line>
    <line x1="2" y1="12" x2="4.5" y2="12"></line>
    <line x1="19.5" y1="12" x2="22" y2="12"></line>
    <line x1="4.93" y1="19.07" x2="6.7" y2="17.3"></line>
    <line x1="17.3" y1="6.7" x2="19.07" y2="4.93"></line>
  </svg>`;

const state = {
  data: FALLBACK_DATA,
  lang: localStorage.getItem("mbc_lang") || "zh",
  theme: localStorage.getItem("mbc_theme") || "light",
  modelTab: "compare",
  metricTab: "pass_at_1",
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
}

function modelCssVar(modelId) {
  if (modelId === "seed-coder-8b") return "var(--bar-seed)";
  if (modelId === "qwen25-coder-7b") return "var(--bar-qwen)";
  return "var(--bar-pilot)";
}

function modelGradId(modelId) {
  if (modelId === "seed-coder-8b") return "url(#barGradSeed)";
  if (modelId === "qwen25-coder-7b") return "url(#barGradQwen)";
  return "url(#barGradPilot)";
}

/* Precision Bar Path: 3px rounded top corners, crisp 0px square bottom flush with baseline */
function topRoundedBarPath(x, y, w, h, r = 3) {
  const rad = Math.min(r, w / 2, h);
  const right = x + w;
  const bottom = y + h;
  return [
    `M ${x} ${bottom}`,
    `L ${x} ${y + rad}`,
    `Q ${x} ${y} ${x + rad} ${y}`,
    `L ${right - rad} ${y}`,
    `Q ${right} ${y} ${right} ${y + rad}`,
    `L ${right} ${bottom}`,
    "Z",
  ].join(" ");
}

function computeNiceTicks(vals, isPpl) {
  if (!isPpl) {
    const maxVal = Math.max(...vals, 40);
    if (maxVal <= 50) return { yMin: 0, yMax: 50, ticks: [0, 10, 20, 30, 40, 50] };
    if (maxVal <= 80) return { yMin: 0, yMax: 80, ticks: [0, 20, 40, 60, 80] };
    return { yMin: 0, yMax: 100, ticks: [0, 20, 40, 60, 80, 100] };
  }

  const rawMin = vals.length ? Math.min(...vals) : 1.2;
  const rawMax = vals.length ? Math.max(...vals) : 1.45;
  const span = rawMax - rawMin;
  const step = span <= 0.45 ? 0.1 : 0.2;
  const yMin = Math.max(1.0, Math.floor((rawMin - step * 0.6) / step) * step);
  const yMax = Math.ceil((rawMax + step * 0.5) / step) * step;
  const ticks = [];
  for (let v = yMin; v <= yMax + 1e-9; v += step) {
    ticks.push(Number(v.toFixed(2)));
  }
  return { yMin, yMax: ticks[ticks.length - 1], ticks };
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const icon = document.getElementById("themeIcon");
  if (icon) icon.innerHTML = state.theme === "dark" ? ICON_SUN : ICON_MOON;
}

function applyI18nStatic() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key === "footer_copy") {
      el.textContent = t(key) + state.data.meta.updated_at;
    } else {
      el.textContent = t(key);
    }
  });
  document.getElementById("heroTitle").innerHTML = t("hero_title_html");

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.innerHTML = `<span>${state.lang === "zh" ? "EN" : "中文"}</span>`;

  document.getElementById("partialEpochNote").innerHTML = `<div class="editorial-note-inner">${t("partial_note")}</div>`;
  document.getElementById("extRefNote").innerHTML = `<div class="editorial-note-inner">${t("ext_ref_note")}</div>`;
}

function getLatestCompletedStage(model) {
  const done = model.stages.filter((s) => s.status === "done" && typeof s.pass_at_1 === "number");
  return done[done.length - 1] || model.stages[0];
}

function renderHeroProofAndRail() {
  const seed = state.data.models[0];
  const base = seed.stages[0];
  const latest = getLatestCompletedStage(seed);
  const rlvr = seed.stages[3];
  const totalTasks = state.data.meta.holdout_total;

  const passDelta = (latest.pass_at_1 - base.pass_at_1).toFixed(2);
  const ratioVal =
    base.solved > 0 && typeof latest.solved === "number"
      ? (latest.solved / base.solved).toFixed(2)
      : (latest.pass_at_1 / Math.max(0.01, base.pass_at_1)).toFixed(2);
  const strictDelta = (latest.strict_compile_at_1 - base.strict_compile_at_1).toFixed(2);

  // Right 5-col Hero Proof Card with genuine step trajectory SVG
  const proofEl = document.getElementById("heroProofCard");
  const W = 380;
  const H = 104;
  const padL = 38;
  const padR = 38;
  const padT = 22;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMax = Math.max(50, Math.ceil((Math.max(...seed.stages.map((s) => s.pass_at_1 || 0)) + 8) / 10) * 10);
  const xPos = (i) => padL + (plotW * i) / 3;
  const yPos = (v) => padT + plotH - (v / yMax) * plotH;

  const pts = seed.stages.map((s, idx) => ({
    label: s.label,
    val: s.pass_at_1,
    status: s.status,
    x: xPos(idx),
    y: typeof s.pass_at_1 === "number" ? yPos(s.pass_at_1) : null,
  }));

  const donePts = pts.filter((p) => typeof p.val === "number");
  const polyPoints = donePts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const lastDone = donePts[donePts.length - 1];
  const pendingPt = pts[3];

  let sparkLines = `
    <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" />
    <polyline points="${polyPoints}" fill="none" stroke="var(--bar-seed)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />`;

  if (pendingPt && pendingPt.val === null && lastDone) {
    sparkLines += `
      <line x1="${lastDone.x.toFixed(1)}" y1="${lastDone.y.toFixed(1)}" x2="${pendingPt.x.toFixed(1)}" y2="${lastDone.y.toFixed(1)}"
        stroke="var(--bar-seed)" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.65" />`;
  }

  let sparkNodes = "";
  pts.forEach((p, idx) => {
    const isPeak = p.label === latest.label;
    if (typeof p.val === "number") {
      sparkNodes += `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isPeak ? 4.2 : 3}" fill="${
        isPeak ? "var(--bar-seed)" : "var(--surface)"
      }" stroke="var(--bar-seed)" stroke-width="2" />
        <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" fill="${
        isPeak ? "var(--text-primary)" : "var(--text-tertiary)"
      }" font-family="var(--font-mono)" font-size="10" font-weight="${isPeak ? 700 : 500}">${p.val.toFixed(2)}%</text>`;
    } else {
      const py = lastDone ? lastDone.y : padT + plotH / 2;
      sparkNodes += `
        <circle class="svg-live-dot" cx="${p.x.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="var(--surface)" stroke="var(--bar-seed)" stroke-width="1.8" />
        <circle class="svg-live-dot" cx="${p.x.toFixed(1)}" cy="${py.toFixed(1)}" r="1.8" fill="var(--bar-seed)" />
        <text x="${p.x.toFixed(1)}" y="${(py - 9).toFixed(1)}" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="9.5" font-weight="600">${
        p.status === "running" ? "LIVE" : "QUEUED"
      }</text>`;
    }

    sparkNodes += `
      <text x="${p.x.toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="${
      isPeak ? "var(--text-primary)" : "var(--text-tertiary)"
    }" font-family="var(--font-mono)" font-size="10" font-weight="${isPeak ? 600 : 500}">${p.label}</text>`;
  });

  const liveBadgeText =
    rlvr && rlvr.status === "running"
      ? "STAGE 04 LIVE"
      : rlvr && rlvr.status === "done"
      ? "4 / 4 VERIFIED"
      : "STAGE 04 QUEUED";

  proofEl.innerHTML = `
    <div class="proof-head">
      <span class="proof-eyebrow">${seed.short_name} · ${latest.label} (${totalTasks} TASKS)</span>
      <span class="proof-live">
        <span class="status-dot ${rlvr && rlvr.status === "done" ? "done" : "running"}"></span>
        <span>${liveBadgeText}</span>
      </span>
    </div>
    <div class="proof-main">
      <div class="proof-value">${latest.pass_at_1.toFixed(2)}%</div>
      <div class="proof-subline">
        <span class="proof-metric-name">pass@1</span>
        <span class="proof-delta">+${passDelta}pp</span>
        <span class="proof-ratio">(${ratioVal}× vs ${base.pass_at_1.toFixed(2)}% Baseline)</span>
      </div>
    </div>
    <div class="proof-spark-wrap">
      <svg class="proof-spark-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Seed-Coder-8B pass@1 progression">
        ${sparkLines}${sparkNodes}
      </svg>
    </div>`;

  // Full-Width 4-Column Hairline Metric Rail
  const railItems = [
    {
      label: "SEED-CODER-8B · PASS@1",
      value: `${latest.pass_at_1.toFixed(2)}%`,
      inline: `<span class="rail-delta">+${passDelta}pp</span>`,
      sub:
        state.lang === "zh"
          ? `${base.solved} → ${latest.solved} / ${totalTasks} 题 · ${ratioVal}× 基线跃升`
          : `${base.solved} → ${latest.solved} / ${totalTasks} solved · ${ratioVal}× baseline`,
    },
    {
      label: "STRICT COMPILE@1",
      value: `${latest.strict_compile_at_1.toFixed(2)}%`,
      inline: `<span class="rail-delta">+${strictDelta}pp</span>`,
      sub:
        state.lang === "zh"
          ? `总编译 ${latest.compile_at_1.toFixed(2)}% · ${latest.strict_compiled}/${totalTasks} 零警告`
          : `compile@1 ${latest.compile_at_1.toFixed(2)}% · ${latest.strict_compiled}/${totalTasks} zero-warn`,
    },
    {
      label: "VERIFIED V1 CPT CORPUS",
      value: `${state.data.corpus.total_cpt_tokens_m}M`,
      inline: `<span class="rail-unit">tok</span>`,
      sub:
        state.lang === "zh"
          ? "849 仓库簇 · 3,607 SFT · 275 RLVR"
          : "849 clusters · 3,607 SFT · 275 RLVR",
    },
    {
      label: "DECONTAM & SANDBOX QA",
      value: `0 / ${totalTasks}`,
      inline: `<span class="rail-delta">5/5 Layer-5 PASS</span>`,
      sub:
        state.lang === "zh"
          ? "Stage-6 全过 · Seed-8B 零泄露验证通过"
          : "Stage-6 passed · Seed-8B 0-leak PASS",
    },
  ];

  document.getElementById("metricRail").innerHTML = railItems
    .map(
      (item) => `
      <div class="rail-cell">
        <div class="rail-label">${item.label}</div>
        <div class="rail-figure">
          <span class="rail-value">${item.value}</span>
          ${item.inline}
        </div>
        <div class="rail-sub">${item.sub}</div>
      </div>`
    )
    .join("");
}

function renderTabs() {
  const modelTabsEl = document.getElementById("modelTabs");
  const modelButtons = [
    { id: "compare", label: t("tab_compare"), dot: null },
    ...state.data.models.map((m) => ({
      id: m.id,
      label: m.short_name,
      dot: modelCssVar(m.id),
    })),
  ];

  modelTabsEl.innerHTML = modelButtons
    .map(
      (b) => `
      <button class="ed-tab ${state.modelTab === b.id ? "active" : ""}" data-model="${b.id}" role="tab" aria-selected="${
        state.modelTab === b.id
      }" type="button">
        ${b.dot ? `<span class="tab-dot" style="background:${b.dot}"></span>` : ""}
        <span>${b.label}</span>
      </button>`
    )
    .join("");

  modelTabsEl.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modelTab = btn.getAttribute("data-model");
      renderTabs();
      renderStageChartAndTable();
    });
  });

  const metricTabsEl = document.getElementById("metricTabs");
  const metrics = [
    { id: "pass_at_1", label: "pass@1" },
    { id: "compile_at_1", label: "compile@1" },
    { id: "strict_compile_at_1", label: "strict_compile@1" },
    { id: "val_ppl", label: "val_ppl ↓" },
  ];

  metricTabsEl.innerHTML = metrics
    .map(
      (m) => `
      <button class="metric-btn ${state.metricTab === m.id ? "active" : ""}" data-metric="${m.id}" role="tab" aria-selected="${
        state.metricTab === m.id
      }" type="button">
        ${m.label}
      </button>`
    )
    .join("");

  metricTabsEl.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.metricTab = btn.getAttribute("data-metric");
      renderTabs();
      renderStageChartAndTable();
    });
  });
}

function statusCellHTML(status) {
  if (status === "done") {
    return `<span class="cell-status"><span class="status-dot done"></span><span>${t("status_done")}</span></span>`;
  }
  if (status === "running") {
    return `<span class="cell-status is-running"><span class="status-dot running"></span><span>${t("status_running")}</span></span>`;
  }
  return `<span class="cell-status"><span class="status-dot pending"></span><span>${t("status_pending")}</span></span>`;
}

function renderStageChartAndTable() {
  const modelsToShow =
    state.modelTab === "compare"
      ? state.data.models.filter((m) => m.id !== "pilot-qwen-1.5b")
      : state.data.models.filter((m) => m.id === state.modelTab);

  // Minimal monochrome workbench status line
  const statusBox = document.getElementById("activeModelStatus");
  if (state.modelTab === "compare") {
    const allDone = modelsToShow.every((m) => m.status === "done");
    const anyRunning = modelsToShow.some((m) => m.status === "running");
    const txt =
      state.lang === "zh"
        ? allDone
          ? "双模型 736 题全四阶段已收官"
          : "Seed-Coder 4/4 已收官 (41.03%) · Qwen2.5-Coder-7B 待接续"
        : allDone
        ? "Dual-model 736-task 4-stage runs complete"
        : "Seed-Coder 4/4 verified (41.03%) · Qwen2.5-Coder-7B queued";
    statusBox.innerHTML = `<span class="status-dot ${allDone ? "done" : anyRunning ? "running" : "done"}"></span><span>${txt}</span>`;
  } else {
    const m = modelsToShow[0];
    const note = state.lang === "zh" ? m.status_note_zh : m.status_note_en;
    const dotCls = m.status === "done" ? "done" : m.status === "running" ? "running" : "pending";
    statusBox.innerHTML = `<span class="status-dot ${dotCls}"></span><span>${note}</span>`;
  }

  // Render SVG Grouped Bar Chart with Honest Zero-Height Baseline Slots
  const svg = document.getElementById("stageChart");
  const W = 880;
  const H = 316;
  const pad = { top: 38, right: 24, bottom: 48, left: 54 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const baselineY = pad.top + plotH;

  const isPpl = state.metricTab === "val_ppl";
  const allVals = [];
  modelsToShow.forEach((m) =>
    m.stages.forEach((s) => {
      const v = s[state.metricTab];
      if (typeof v === "number") allVals.push(v);
    })
  );

  const { yMin, yMax, ticks } = computeNiceTicks(allVals, isPpl);
  const yScale = (val) => baselineY - ((val - yMin) / Math.max(0.001, yMax - yMin)) * plotH;

  const stageNames = ["Baseline", "+CPT", "+SFT", "+RLVR"];
  const groupW = plotW / stageNames.length;
  const nModels = modelsToShow.length;
  const barW = Math.min(62, (groupW * 0.56) / nModels);
  const barGap = nModels > 1 ? 16 : 0;

  // Subtle single-hue tonal depth gradients using CSS custom properties
  const defs = `
    <defs>
      <linearGradient id="barGradSeed" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--bar-seed)" />
        <stop offset="100%" stop-color="var(--bar-seed-bot)" />
      </linearGradient>
      <linearGradient id="barGradQwen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--bar-qwen)" />
        <stop offset="100%" stop-color="var(--bar-qwen-bot)" />
      </linearGradient>
      <linearGradient id="barGradPilot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--bar-pilot)" />
        <stop offset="100%" stop-color="var(--bar-pilot-bot)" />
      </linearGradient>
    </defs>`;

  // Clean integer/fixed-step gridlines
  let gridHtml = "";
  ticks.forEach((v, i) => {
    const y = yScale(v);
    const label = isPpl ? v.toFixed(1) : `${v}%`;
    const isBase = i === 0;
    gridHtml += `
      <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}"
        stroke="${isBase ? "var(--border-strong)" : "var(--gridline)"}" stroke-width="1" />
      <text x="${pad.left - 12}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="var(--text-tertiary)"
        font-size="11" font-family="var(--font-mono)">${label}</text>`;
  });

  // Bars & Honest Zero-Height Slot Anchors
  let barsHtml = "";
  stageNames.forEach((stLabel, sIdx) => {
    const cx = pad.left + groupW * sIdx + groupW / 2;
    const totalW = nModels * barW + (nModels - 1) * barGap;
    const startX = cx - totalW / 2;

    barsHtml += `<text x="${cx.toFixed(1)}" y="${H - 16}" text-anchor="middle" fill="var(--text-primary)" font-size="12.5" font-weight="600" font-family="var(--font-mono)">${stLabel}</text>`;

    modelsToShow.forEach((m, mIdx) => {
      const s = m.stages[sIdx];
      const bx = startX + mIdx * (barW + barGap);
      const val = s ? s[state.metricTab] : null;
      const baseVal = m.stages[0][state.metricTab];

      if (typeof val === "number") {
        const y = yScale(val);
        const h = Math.max(3, baselineY - y);
        const valStr = isPpl ? val.toFixed(3) : `${val.toFixed(2)}%`;
        const delta =
          sIdx > 0 && typeof baseVal === "number"
            ? isPpl
              ? `${val - baseVal >= 0 ? "+" : ""}${(val - baseVal).toFixed(3)}`
              : `${val - baseVal >= 0 ? "+" : ""}${(val - baseVal).toFixed(2)}pp`
            : "";

        const tipPayload = encodeURIComponent(
          JSON.stringify({
            model: m.short_name,
            stage: stLabel,
            metric: state.metricTab,
            value: valStr,
            delta,
            solved: s.solved,
            tasks: m.tasks,
            note: state.lang === "zh" ? s.note_zh || "" : s.note_en || "",
          })
        );

        const barPath = topRoundedBarPath(bx, baselineY - h, barW, h, 3);
        barsHtml += `
          <g class="svg-bar-group" data-tip="${tipPayload}">
            <path d="${barPath}" fill="${modelGradId(m.id)}" />
            <text x="${(bx + barW / 2).toFixed(1)}" y="${(baselineY - h - 8).toFixed(1)}" text-anchor="middle"
              fill="var(--text-primary)" font-size="11" font-weight="600" font-family="var(--font-mono)">${valStr}</text>
          </g>`;
      } else {
        // Honest Zero-Height Base Slot Rail (3px high on baseline, zero fake tall bar)
        const isRunning = s && s.status === "running";
        const slotColor = isRunning ? modelCssVar(m.id) : "var(--border-strong)";
        const labelText = isRunning ? "LIVE" : "QUEUED";
        const midX = bx + barW / 2;
        const labelY = baselineY - 14;

        const tipPayload = encodeURIComponent(
          JSON.stringify({
            model: m.short_name,
            stage: stLabel,
            metric: state.metricTab,
            value: isRunning ? (state.lang === "zh" ? "运行中 (LIVE)" : "Running (LIVE)") : state.lang === "zh" ? "排队中 (QUEUED)" : "Queued",
            delta: "",
            solved: null,
            tasks: m.tasks,
            note: state.lang === "zh" ? (s && s.note_zh) || "待运行" : (s && s.note_en) || "Queued",
          })
        );

        const markerHtml = isRunning
          ? `<circle class="svg-live-dot" cx="${(midX - 18).toFixed(1)}" cy="${(labelY - 3.5).toFixed(1)}" r="2.8" fill="${modelCssVar(m.id)}" />
             <text x="${(midX + 4).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="${modelCssVar(m.id)}"
               font-size="10" font-weight="700" letter-spacing="0.06em" font-family="var(--font-mono)">${labelText}</text>`
          : `<text x="${midX.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="var(--text-tertiary)"
               font-size="9.5" font-weight="600" letter-spacing="0.06em" font-family="var(--font-mono)">${labelText}</text>`;

        barsHtml += `
          <g class="svg-bar-group" data-tip="${tipPayload}">
            <rect x="${bx.toFixed(1)}" y="${(baselineY - 40).toFixed(1)}" width="${barW.toFixed(1)}" height="40" fill="transparent" />
            <rect x="${bx.toFixed(1)}" y="${(baselineY - 3).toFixed(1)}" width="${barW.toFixed(1)}" height="3" fill="${slotColor}" />
            ${markerHtml}
          </g>`;
      }
    });
  });

  // Top-left minimal legend when comparing 2 models
  let legendHtml = "";
  if (nModels > 1) {
    modelsToShow.forEach((m, idx) => {
      const lx = pad.left + idx * 214;
      legendHtml += `
        <rect x="${lx}" y="8" width="10" height="10" rx="2" fill="${modelCssVar(m.id)}" />
        <text x="${lx + 16}" y="17" fill="var(--text-secondary)" font-size="11.5" font-weight="600" font-family="var(--font-mono)">${m.short_name} (${m.tasks})</text>`;
    });
  }

  svg.classList.remove("has-hover");
  svg.innerHTML = defs + gridHtml + barsHtml + legendHtml;

  // Bind Focus-Dimming Hover & Monochrome Tooltip
  const tooltip = document.getElementById("chartTooltip");
  const barGroups = svg.querySelectorAll(".svg-bar-group");
  barGroups.forEach((g) => {
    g.addEventListener("mouseenter", (e) => {
      svg.classList.add("has-hover");
      barGroups.forEach((item) => item.classList.remove("is-hovered"));
      g.classList.add("is-hovered");

      const info = JSON.parse(decodeURIComponent(g.getAttribute("data-tip")));
      const solvedRow =
        typeof info.solved === "number"
          ? `<div class="tt-row"><span>${state.lang === "zh" ? "一次通过" : "Solved @1"}</span><strong>${info.solved} / ${info.tasks}</strong></div>`
          : "";
      const deltaRow = info.delta
        ? `<div class="tt-row"><span>Δ vs Base</span><strong>${info.delta}</strong></div>`
        : "";
      const noteRow = info.note ? `<div class="tt-note">${info.note}</div>` : "";

      tooltip.innerHTML = `
        <div class="tt-head">${info.model} · ${info.stage}</div>
        <div class="tt-row"><span>${info.metric}</span><strong>${info.value}</strong></div>
        ${deltaRow}${solvedRow}${noteRow}`;
      tooltip.classList.add("visible");
      moveTooltip(e);
    });
    g.addEventListener("mousemove", moveTooltip);
    g.addEventListener("mouseleave", () => {
      svg.classList.remove("has-hover");
      g.classList.remove("is-hovered");
      tooltip.classList.remove("visible");
    });
  });

  // Render Integrated Hairline Table
  document.getElementById("stageTableHead").innerHTML = `
    <tr>
      <th>${t("th_stage")}</th>
      <th>${t("th_status")}</th>
      <th class="num">${t("th_val_ppl")}</th>
      <th class="num">${t("th_compile")}</th>
      <th class="num">${t("th_strict")}</th>
      <th class="num">${t("th_pass")}</th>
      <th class="num">${t("th_solved")}</th>
    </tr>`;

  const fmtCell = (val, baseVal, isPplCell = false) => {
    if (typeof val !== "number") {
      return `<span class="cell-dash">—</span>`;
    }
    const main = isPplCell ? val.toFixed(3) : `${val.toFixed(2)}%`;
    if (baseVal === null || typeof baseVal !== "number") return `<strong>${main}</strong>`;
    const diff = val - baseVal;
    const good = isPplCell ? diff <= 0 : diff >= 0;
    const deltaStr = isPplCell
      ? `${diff >= 0 ? "+" : ""}${diff.toFixed(3)}`
      : `${diff >= 0 ? "+" : ""}${diff.toFixed(2)}pp`;
    return `<strong>${main}</strong><span class="sub-delta ${good ? "" : "neg"}">${deltaStr}</span>`;
  };

  let rowsHtml = "";
  modelsToShow.forEach((m) => {
    const b = m.stages[0];
    rowsHtml += `
      <tr class="table-group-row">
        <td colspan="7">
          <div class="group-row-inner">
            <span class="group-row-left">
              <span class="tab-dot" style="background:${modelCssVar(m.id)}"></span>
              <span>${m.name}</span>
            </span>
            <span class="group-row-meta">${m.params} · ${m.tasks} tasks</span>
          </div>
        </td>
      </tr>`;

    m.stages.forEach((s, idx) => {
      const isBase = idx === 0;
      const note = state.lang === "zh" ? s.note_zh : s.note_en;
      rowsHtml += `
        <tr>
          <td>
            <div class="stage-cell-title">${s.label}</div>
            ${note ? `<div class="stage-cell-note">${note}</div>` : ""}
          </td>
          <td>${statusCellHTML(s.status)}</td>
          <td class="num">${fmtCell(s.val_ppl, isBase ? null : b.val_ppl, true)}</td>
          <td class="num">${fmtCell(s.compile_at_1, isBase ? null : b.compile_at_1)}</td>
          <td class="num">${fmtCell(s.strict_compile_at_1, isBase ? null : b.strict_compile_at_1)}</td>
          <td class="num">${fmtCell(s.pass_at_1, isBase ? null : b.pass_at_1)}</td>
          <td class="num">${
            typeof s.solved === "number"
              ? `<strong>${s.solved}</strong> <span style="color:var(--text-tertiary)">/ ${m.tasks}</span>`
              : `<span class="cell-dash">—</span>`
          }</td>
        </tr>`;
    });
  });

  document.getElementById("stageTableBody").innerHTML = rowsHtml;
}

function moveTooltip(e) {
  const tooltip = document.getElementById("chartTooltip");
  const x = Math.min(window.innerWidth - 300, e.clientX + 14);
  const y = Math.max(12, e.clientY - 78);
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

function renderBreakdowns() {
  const seed = state.data.models[0];
  const baseB = seed.stages[0].by_benchmark;
  const bestStage =
    seed.stages[3] && seed.stages[3].status === "done" && seed.stages[3].by_benchmark
      ? seed.stages[3]
      : seed.stages[2];
  const sftB = bestStage.by_benchmark;
  const bestLabel = bestStage.label;
  const hp = state.data.meta.hyperparams;

  // Legend for Bullet Chart
  document.getElementById("bulletLegend").innerHTML = `
    <span class="legend-item"><span class="legend-swatch-pass"></span><span>${bestLabel} pass@1</span></span>
    <span class="legend-item"><span class="legend-swatch-compile"></span><span>${bestLabel} compile@1</span></span>
    <span class="legend-item"><span class="legend-swatch-base"></span><span>Baseline pass@1</span></span>`;

  const items = [
    { key: "humaneval", name: "HumanEval-MoonBit", total: state.data.meta.holdout_splits.humaneval },
    { key: "mbpp", name: "MBPP-MoonBit", total: state.data.meta.holdout_splits.mbpp },
    { key: "mceval_hard", name: "McEval-Hard-MoonBit", total: state.data.meta.holdout_splits.mceval_hard },
  ];

  const SCALE_MAX = 80;
  const rows = items
    .map((it) => {
      const bVal = baseB[it.key].pass_at_1;
      const sVal = sftB[it.key].pass_at_1;
      const sComp = sftB[it.key].compile_at_1;
      const sStrict = sftB[it.key].strict_compile_at_1;
      const delta = (sVal - bVal).toFixed(2);

      const bPct = Math.min(100, (bVal / SCALE_MAX) * 100);
      const sPct = Math.min(100, (sVal / SCALE_MAX) * 100);
      const cPct = Math.min(100, (sComp / SCALE_MAX) * 100);

      return `
        <div class="bullet-row">
          <div class="bullet-row-head">
            <span class="bullet-name">${it.name} <span class="bullet-count">(${it.total})</span></span>
            <span class="bullet-val">${bVal.toFixed(2)}% → <strong>${sVal.toFixed(2)}%</strong> <span class="delta-pos-text">(+${delta}pp)</span></span>
          </div>
          <div class="bullet-track">
            <span class="bullet-grid-tick" style="left:25%"></span>
            <span class="bullet-grid-tick" style="left:50%"></span>
            <span class="bullet-grid-tick" style="left:75%"></span>
            <div class="bullet-compile" style="width:${cPct.toFixed(2)}%"></div>
            <div class="bullet-pass" style="width:${sPct.toFixed(2)}%"></div>
            <div class="bullet-anchor" style="left:${bPct.toFixed(2)}%" title="Baseline pass@1: ${bVal.toFixed(2)}%"></div>
          </div>
          <div class="bullet-sub">
            <span>${bestLabel} compile@1: ${sComp.toFixed(2)}%</span>
            <span>strict_compile@1: ${sStrict.toFixed(2)}%</span>
          </div>
        </div>`;
    })
    .join("");

  const scaleAxis = `
    <div class="scale-axis" aria-hidden="true">
      <span class="scale-tick-label is-start" style="left:0%">0%</span>
      <span class="scale-tick-label" style="left:25%">20%</span>
      <span class="scale-tick-label" style="left:50%">40%</span>
      <span class="scale-tick-label" style="left:75%">60%</span>
      <span class="scale-tick-label is-end" style="left:100%">80%</span>
    </div>`;

  document.getElementById("seedBreakdownBars").innerHTML = rows + scaleAxis;

  // Protocol Spec Footer (Balances height with right-hand editorial note)
  document.getElementById("evalProtocolSpec").innerHTML = `
    <div class="proto-item"><span>Decoding</span><strong>Greedy @1</strong></div>
    <div class="proto-item"><span>Retries</span><strong>0 (Single-Shot)</strong></div>
    <div class="proto-item"><span>Max New Tokens</span><strong>${hp.eval_max_new_tokens}</strong></div>
    <div class="proto-item"><span>Sandbox</span><strong>MoonBit Wasm</strong></div>`;

  // Right Column: Literature Reference (Unified 0-30% scale, restrained semantics)
  const REF_MAX = 30;
  const refRows = state.data.external_references
    .map((r) => {
      const label = state.lang === "zh" ? r.label_zh : r.label_en;
      const pct = Math.min(100, (r.mceval_hard / REF_MAX) * 100);
      const fillClass =
        r.kind === "ours"
          ? "is-ours"
          : r.kind === "ref_strong"
          ? "is-upper"
          : r.kind === "baseline"
          ? "is-baseline"
          : "";
      return `
        <div class="ref-row ${r.kind === "ours" ? "is-ours" : ""}">
          <div class="ref-row-head">
            <span class="ref-name">${label}</span>
            <span class="ref-val">${r.mceval_hard.toFixed(2)}%</span>
          </div>
          <div class="ref-track">
            <span class="bullet-grid-tick" style="left:33.33%"></span>
            <span class="bullet-grid-tick" style="left:66.67%"></span>
            <div class="ref-fill ${fillClass}" style="width:${Math.max(1.5, pct).toFixed(2)}%"></div>
          </div>
          <div class="ref-meta">
            <span>${r.model_tag}</span>
            <span>McEval-Hard pass@1</span>
          </div>
        </div>`;
    })
    .join("");

  const refAxis = `
    <div class="scale-axis" aria-hidden="true">
      <span class="scale-tick-label is-start" style="left:0%">0%</span>
      <span class="scale-tick-label" style="left:33.33%">10%</span>
      <span class="scale-tick-label" style="left:66.67%">20%</span>
      <span class="scale-tick-label is-end" style="left:100%">30%</span>
    </div>`;

  document.getElementById("externalRefBars").innerHTML = refRows + refAxis;
}

function renderCorpusAndQA() {
  document.getElementById("corpusGrid").innerHTML = state.data.corpus.configs
    .map(
      (c) => `
      <div class="corpus-cell">
        <div class="corpus-cell-top">
          <span class="corpus-id">${c.id}</span>
          <span class="license-tag">${c.license}</span>
        </div>
        <div class="corpus-figure">
          <span class="corpus-stat">${c.hero_stat}</span>
          <span class="corpus-unit">${state.lang === "zh" ? c.hero_unit_zh : c.hero_unit_en}</span>
        </div>
        <p class="corpus-detail">${state.lang === "zh" ? c.detail_zh : c.detail_en}</p>
      </div>`
    )
    .join("");

  document.getElementById("qaGrid").innerHTML = state.data.corpus.qa_gates
    .map(
      (g) => `
      <div class="qa-cell">
        <div class="qa-cell-top">
          <span class="qa-lamp" aria-hidden="true"></span>
          <span class="qa-lbl">${state.lang === "zh" ? g.label_zh : g.label_en}</span>
        </div>
        <div class="qa-val">${g.value}</div>
      </div>`
    )
    .join("");
}

function derivePipelineSteps() {
  const seed = state.data.models[0];
  const qwen = state.data.models[1];
  const sBase = seed.stages[0];
  const sCpt = seed.stages[1];
  const sSft = seed.stages[2];
  const sRlvr = seed.stages[3];
  const qBase = qwen.stages[0];

  const allDualDone = [seed, qwen].every((m) => m.stages.every((s) => s.status === "done"));
  const qwenRunning = qwen.stages.some((s) => s.status === "running");

  const stage1Status = sBase.status === "done" && qBase.status === "done" ? "done" : "running";
  const stage2Status = sCpt.status;
  const stage3Status = sSft.status;
  const stage4Status = sRlvr.status;
  const stage5Status = allDualDone ? "done" : qwenRunning ? "running" : "pending";

  const sftDelta =
    typeof sSft.pass_at_1 === "number" && typeof sBase.pass_at_1 === "number"
      ? (sSft.pass_at_1 - sBase.pass_at_1).toFixed(2)
      : "—";

  const rlvrBodyZh =
    sRlvr.status === "done" && typeof sRlvr.pass_at_1 === "number"
      ? `252 道可验证工程题 + 零权限 Wasm 单测实时奖励（Seed pass@1 达到 ${sRlvr.pass_at_1.toFixed(2)}%）。`
      : "252 道可验证工程题 + 零权限 Wasm 单测实时奖励（Seed-Coder 正在 L4 运行中）。";
  const rlvrBodyEn =
    sRlvr.status === "done" && typeof sRlvr.pass_at_1 === "number"
      ? `252 verifiable multi-file tasks with Wasm moon test rewards (Seed pass@1 reached ${sRlvr.pass_at_1.toFixed(2)}%).`
      : "252 verifiable multi-file tasks with real Wasm moon test rewards (running live on L4).";

  return [
    {
      num: "01",
      title_zh: "Baseline 裸基线",
      title_en: "Baseline Eval",
      body_zh: `两家基座 736 题全量真机摸底（Seed ${sBase.pass_at_1.toFixed(2)}% · Qwen ${qBase.pass_at_1.toFixed(2)}%），锁定对照基准。`,
      body_en: `Full 736-task native BF16 baselines on both models (Seed ${sBase.pass_at_1.toFixed(2)}%, Qwen ${qBase.pass_at_1.toFixed(2)}%).`,
      status: stage1Status,
    },
    {
      num: "02",
      title_zh: "+CPT 继续预训练",
      title_en: "+CPT Adaptation",
      body_zh: `窗口化 AST-FIM + 通用代码回放（Seed val_ppl ${sBase.val_ppl.toFixed(3)} → ${sCpt.val_ppl.toFixed(3)}，pass@1 升至 ${sCpt.pass_at_1.toFixed(2)}%）。`,
      body_en: `Windowed AST-FIM + general replay (Seed val_ppl ${sBase.val_ppl.toFixed(3)} → ${sCpt.val_ppl.toFixed(3)}, pass@1 ${sCpt.pass_at_1.toFixed(2)}%).`,
      status: stage2Status,
    },
    {
      num: "03",
      title_zh: "+SFT 零警告微调",
      title_en: "+SFT Alignment",
      body_zh: `仅对代码输出算 Loss，Seed 736 题 pass@1 跃升至 ${sSft.pass_at_1.toFixed(2)}% (+${sftDelta}pp)，零警告编译率 ${sSft.strict_compile_at_1.toFixed(2)}%。`,
      body_en: `Assistant-masked SFT lifts Seed-Coder pass@1 to ${sSft.pass_at_1.toFixed(2)}% (+${sftDelta}pp), strict_compile ${sSft.strict_compile_at_1.toFixed(2)}%.`,
      status: stage3Status,
    },
    {
      num: "04",
      title_zh: "+RLVR (GRPO)",
      title_en: "+RLVR (GRPO)",
      body_zh: rlvrBodyZh,
      body_en: rlvrBodyEn,
      status: stage4Status,
    },
    {
      num: "05",
      title_zh: "去污与双模型汇总",
      title_en: "Audit & Dual Report",
      body_zh: "全量后置查重审计 + Qwen2.5-Coder-7B 全四阶段收官，横向证明语料跨模型泛化力。",
      body_en: "Post-train decontam audit + Qwen2.5-Coder-7B 4-stage run proving cross-family corpus gains.",
      status: stage5Status,
    },
  ];
}

function renderPipeline() {
  const steps = derivePipelineSteps();

  const runningSparkleSvg = `
    <svg class="node-sparkle-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pipeSparkGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="60%" stop-color="#7B61FF" />
          <stop offset="100%" stop-color="#C85A67" />
        </linearGradient>
      </defs>
      <path d="M12 1.5C13.3 8 16 10.7 22.5 12C16 13.3 13.3 16 12 22.5C10.7 16 8 13.3 1.5 12C8 10.7 10.7 8 12 1.5Z" fill="url(#pipeSparkGrad)" />
    </svg>`;

  document.getElementById("pipelineStepper").innerHTML = steps
    .map((s, idx) => {
      const next = steps[idx + 1];
      const connectorClass =
        !next
          ? ""
          : next.status === "pending"
          ? "is-dashed"
          : next.status === "running"
          ? "is-active"
          : "";

      const nodeHtml =
        s.status === "done"
          ? `<span class="node-done"></span>`
          : s.status === "running"
          ? `<span class="node-running">${runningSparkleSvg}</span>`
          : `<span class="node-pending"></span>`;

      const statusText =
        s.status === "done"
          ? t("status_done")
          : s.status === "running"
          ? t("status_running")
          : t("status_pending");

      return `
        <article class="pipe-step is-${s.status}">
          <div class="pipe-rail-row">
            <div class="pipe-node">${nodeHtml}</div>
            <div class="pipe-connector ${connectorClass}"></div>
          </div>
          <div class="pipe-content">
            <div class="pipe-num">STAGE ${s.num}</div>
            <h3 class="pipe-title">${state.lang === "zh" ? s.title_zh : s.title_en}</h3>
            <p class="pipe-body">${state.lang === "zh" ? s.body_zh : s.body_en}</p>
            <div class="pipe-status">${statusText}</div>
          </div>
        </article>`;
    })
    .join("");
}

function renderAll() {
  applyTheme();
  applyI18nStatic();
  renderHeroProofAndRail();
  renderTabs();
  renderStageChartAndTable();
  renderBreakdowns();
  renderCorpusAndQA();
  renderPipeline();
}

async function init() {
  try {
    const resp = await fetch("./metrics/benchmarks.json", { cache: "no-store" });
    if (resp.ok) {
      state.data = await resp.json();
    }
  } catch {
    // Fallback works cleanly when opened directly via file://
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("mbc_lang", state.lang);
    renderAll();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("mbc_theme", state.theme);
    applyTheme();
  });

  renderAll();
}

init();
