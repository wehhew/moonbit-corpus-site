/* moonbit-corpus interactive benchmark dashboard (zero build deps, works via https:// & file://) */

const FALLBACK_DATA = {
  meta: {
    project: "moonbit-corpus",
    version: "v1.0",
    updated_at: "2026-12-07",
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
        label_zh: "保留评测集泄露数（三家族均 0 泄露）",
        label_en: "Holdout Leaks (0 across all 3 families)",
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
        key: "layer5_qa",
        value: "15 / 15 PASS",
        label_zh: "三家族 Layer-5 全量质量门禁",
        label_en: "3-Family Layer-5 QA Gates Passed",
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
      status_note_zh: "736 题全四阶段已收官 · 5/5 Layer-5 门禁 PASS（pass@1 3.26% → 41.03%，12.59×）",
      status_note_en: "All 4 stages (736 tasks) verified · 5/5 Layer-5 PASS (pass@1 3.26% → 41.03%, 12.59×)",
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
      status: "done",
      status_note_zh: "736 题全四阶段已收官 · 5/5 Layer-5 门禁 PASS（pass@1 2.17% → 42.12%，19.41×；McEval-Hard 18.94%）",
      status_note_en: "All 4 stages (736 tasks) verified · 5/5 Layer-5 PASS (pass@1 2.17% → 42.12%, 19.41×; McEval-Hard 18.94%)",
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
            humaneval: { pass_at_1: 4.55, compile_at_1: 7.14, strict_compile_at_1: 5.84 },
            mbpp: { pass_at_1: 1.69, compile_at_1: 3.1, strict_compile_at_1: 1.41 },
            mceval_hard: { pass_at_1: 1.32, compile_at_1: 3.96, strict_compile_at_1: 3.08 },
          },
        },
        {
          stage: "plus_cpt",
          label: "+CPT",
          status: "done",
          note_zh: "120 steps · 3.93M tok (8.2% epoch)",
          note_en: "120 steps · 3.93M tok (8.2% epoch)",
          val_ppl: 1.29,
          compile_at_1: 8.29,
          strict_compile_at_1: 0.82,
          pass_at_1: 2.85,
          solved: 21,
          compiled: 61,
          strict_compiled: 6,
          by_benchmark: {
            humaneval: { pass_at_1: 4.55, compile_at_1: 9.09, strict_compile_at_1: 2.6 },
            mbpp: { pass_at_1: 3.94, compile_at_1: 10.42, strict_compile_at_1: 0.56 },
            mceval_hard: { pass_at_1: 0.0, compile_at_1: 4.41, strict_compile_at_1: 0.0 },
          },
        },
        {
          stage: "plus_sft",
          label: "+SFT",
          status: "done",
          note_zh: "200 steps · 0.44 epoch (峰值 42.93%)",
          note_en: "200 steps · 0.44 epoch (peak 42.93%)",
          val_ppl: 1.302,
          compile_at_1: 68.89,
          strict_compile_at_1: 65.49,
          pass_at_1: 42.93,
          solved: 316,
          compiled: 507,
          strict_compiled: 482,
          by_benchmark: {
            humaneval: { pass_at_1: 44.81, compile_at_1: 70.13, strict_compile_at_1: 68.83 },
            mbpp: { pass_at_1: 57.75, compile_at_1: 81.13, strict_compile_at_1: 79.15 },
            mceval_hard: { pass_at_1: 18.5, compile_at_1: 48.9, strict_compile_at_1: 41.85 },
          },
        },
        {
          stage: "plus_rlvr",
          label: "+RLVR",
          status: "done",
          note_zh: "GRPO 24 steps · McEval-Hard 18.94%",
          note_en: "GRPO 24 steps · McEval-Hard 18.94%",
          val_ppl: 1.302,
          compile_at_1: 68.75,
          strict_compile_at_1: 65.49,
          pass_at_1: 42.12,
          solved: 310,
          compiled: 506,
          strict_compiled: 482,
          by_benchmark: {
            humaneval: { pass_at_1: 44.81, compile_at_1: 71.43, strict_compile_at_1: 70.78 },
            mbpp: { pass_at_1: 55.77, compile_at_1: 80.28, strict_compile_at_1: 78.03 },
            mceval_hard: { pass_at_1: 18.94, compile_at_1: 48.9, strict_compile_at_1: 42.29 },
          },
        },
      ],
    },
    {
      id: "gemma-4-e4b",
      name: "google/gemma-4-E4B",
      short_name: "Gemma-4-E4B",
      family: "Gemma 4",
      params: "4B eff.",
      tasks: 736,
      status: "done",
      status_note_zh: "736 题全四阶段已收官 · 5/5 Layer-5 门禁 PASS（pass@1 0.54% → 26.22%，48.56×；strict_compile@1 62.64%）",
      status_note_en: "All 4 stages (736 tasks) verified · 5/5 Layer-5 PASS (pass@1 0.54% → 26.22%, 48.56×; strict_compile@1 62.64%)",
      accent: "#0D9488",
      accent_dark: "#2DD4BF",
      stages: [
        {
          stage: "baseline",
          label: "Baseline",
          status: "done",
          val_ppl: 1.58,
          compile_at_1: 1.36,
          strict_compile_at_1: 0.54,
          pass_at_1: 0.54,
          solved: 4,
          compiled: 10,
          strict_compiled: 4,
          by_benchmark: {
            humaneval: { pass_at_1: 0.65, compile_at_1: 2.6, strict_compile_at_1: 0.65 },
            mbpp: { pass_at_1: 0.56, compile_at_1: 0.85, strict_compile_at_1: 0.0 },
            mceval_hard: { pass_at_1: 0.44, compile_at_1: 1.32, strict_compile_at_1: 1.32 },
          },
        },
        {
          stage: "plus_cpt",
          label: "+CPT",
          status: "done",
          note_zh: "120 steps · 3.93M tok (8.2% epoch)",
          note_en: "120 steps · 3.93M tok (8.2% epoch)",
          val_ppl: 1.312,
          compile_at_1: 10.05,
          strict_compile_at_1: 2.58,
          pass_at_1: 3.67,
          solved: 27,
          compiled: 74,
          strict_compiled: 19,
          by_benchmark: {
            humaneval: { pass_at_1: 7.14, compile_at_1: 18.83, strict_compile_at_1: 6.49 },
            mbpp: { pass_at_1: 4.23, compile_at_1: 7.04, strict_compile_at_1: 0.28 },
            mceval_hard: { pass_at_1: 0.44, compile_at_1: 8.81, strict_compile_at_1: 3.52 },
          },
        },
        {
          stage: "plus_sft",
          label: "+SFT",
          status: "done",
          note_zh: "200 steps · 0.44 epoch",
          note_en: "200 steps · 0.44 epoch",
          val_ppl: 1.33,
          compile_at_1: 66.03,
          strict_compile_at_1: 62.36,
          pass_at_1: 26.09,
          solved: 192,
          compiled: 486,
          strict_compiled: 459,
          by_benchmark: {
            humaneval: { pass_at_1: 28.57, compile_at_1: 68.83, strict_compile_at_1: 66.88 },
            mbpp: { pass_at_1: 38.31, compile_at_1: 76.9, strict_compile_at_1: 74.65 },
            mceval_hard: { pass_at_1: 5.29, compile_at_1: 47.14, strict_compile_at_1: 40.09 },
          },
        },
        {
          stage: "plus_rlvr",
          label: "+RLVR",
          status: "done",
          note_zh: "GRPO 24 steps · 零警告编译 62.64%",
          note_en: "GRPO 24 steps · strict_compile 62.64%",
          val_ppl: 1.33,
          compile_at_1: 65.9,
          strict_compile_at_1: 62.64,
          pass_at_1: 26.22,
          solved: 193,
          compiled: 485,
          strict_compiled: 461,
          by_benchmark: {
            humaneval: { pass_at_1: 27.92, compile_at_1: 68.18, strict_compile_at_1: 66.23 },
            mbpp: { pass_at_1: 39.15, compile_at_1: 77.18, strict_compile_at_1: 74.37 },
            mceval_hard: { pass_at_1: 4.85, compile_at_1: 46.7, strict_compile_at_1: 41.85 },
          },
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
      label_zh: "Seed-8B / Qwen-7B 裸基线 (本实验最高裸跑)",
      label_en: "Seed-8B / Qwen-7B Baselines (This Study)",
      model_tag: "7B–8B Base",
      mceval_hard: 1.76,
      kind: "baseline",
    },
    {
      label_zh: "Seed-Coder-8B +CPT +SFT +RLVR (本实验 · LoRA r=16)",
      label_en: "Seed-Coder-8B +CPT +SFT +RLVR (Ours · LoRA r=16)",
      model_tag: "8B LoRA",
      mceval_hard: 18.06,
      kind: "ours",
    },
    {
      label_zh: "Qwen2.5-Coder-7B +CPT +SFT +RLVR (本实验 · LoRA r=16)",
      label_en: "Qwen2.5-Coder-7B +CPT +SFT +RLVR (Ours · LoRA r=16)",
      model_tag: "7B LoRA",
      mceval_hard: 18.94,
      kind: "ours_qwen",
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
    nav_community: "开放榜单",
    nav_sponsor: "赞助算力",
    hero_live_eyebrow: "3 MODEL FAMILIES · 12 / 12 STAGES VERIFIED · 736 HOLDOUTS",
    hero_title_html:
      '经编译器与 Wasm 沙箱静态验证的<br class="hero-br" /><span class="brand-accent">MoonBit 1.0</span> 大模型训练语料',
    hero_subtitle:
      "覆盖继续预训练（CPT）、零警告微调（SFT）与可验证强化学习（RLVR）。字节 Seed-Coder-8B、阿里 Qwen2.5-Coder-7B 与 Google Gemma-4-E4B 三大家族 736 题全四阶段已全部收官（pass@1 跃升 12.6×–48.6×，15/15 Layer-5 零泄露门禁通过）。",
    sec_bench_eyebrow: "01 / 4-STAGE PROXY ABLATION",
    sec_bench_title: "三家族四阶段实测看板（736 题全量 · 12 / 12 已收官）",
    sec_bench_desc:
      "字节 Seed-Coder-8B、阿里 Qwen2.5-Coder-7B 与 Google Gemma-4-E4B 锁定完全一致的数据切分、原生 BF16 超参与 Wasm 评测沙箱，同步汇报绝对分数与相对 Baseline 净提升（Δ pp / val_ppl）。",
    sec_break_eyebrow: "02 / BENCHMARK DEEP DIVE",
    sec_break_title: "分题集实测拆解 & 外部论文基准对照",
    sec_break_desc:
      "HumanEval（154 题）、MBPP（355 题）与 McEval-Hard（227 题）全部采用确定性贪婪解码一次盲写（@1，零编译器重试），在真机 Wasm 沙箱中执行完整单元测试。",
    card_seed_break_title: "分题集跃升（Baseline → +RLVR）",
    card_seed_break_sub: "点击右上角切换三大家族，查看同一套 8.2% CPT + 0.44 轮 SFT + 24 步 RLVR 带来的分题集绝对跃升。",
    card_ext_ref_title: "McEval-Hard 难题横向参照（对比 IEEE TSE 官方论文）",
    card_ext_ref_sub: "参照《No Resource, No Benchmarks, No Problem?》公布的 MoonBit McEval-Hard pass@1 水平（统一 0%–30% 标尺）。",
    sec_corpus_eyebrow: "03 / VERIFIED CORPUS ANATOMY",
    sec_corpus_title: "全量 v1 语料组成与 Stage-6 / Layer-5 质量门禁",
    sec_corpus_desc:
      "覆盖 mooncakes.io 全量 4,106 个模块、官方仓与 339 个社区仓；经物理 LICENSE/SPDX 门控后 ~3,320 个宽容许可模块入库。Stage-6 静态门禁及三大家族全部 15 / 15 项 Layer-5 门禁均已通过（0 泄露）。",
    qa_ledger_title: "STAGE-6 & LAYER-5 AUDIT LEDGER",
    qa_ledger_status: "6 / 6 STATIC GATES · 15 / 15 THREE-FAMILY LAYER-5 PASS",
    sec_pipe_eyebrow: "04 / END-TO-END VERIFICATION",
    sec_pipe_title: "五阶段验证流程与三家族跨模型结论",
    sec_pipe_desc:
      "Seed-Coder-8B、Qwen2.5-Coder-7B 与 Gemma-4-E4B 三家独立基座锁定完全一致的数据切分、超参数与评测沙箱：三者零警告编译率全部收敛至 61.4%–65.5%，充分证明提分源于语料质量而非基座偶然性。",
    sec_comm_eyebrow: "05 / OPEN LEADERBOARD & COMPUTE",
    sec_comm_title: "开放评测榜单 & 算力赞助共建",
    sec_comm_desc:
      "欢迎社区提交任意开源/闭源或自训模型在锁死 736 题基准上的真机成绩；也欢迎算力赞助与定制编译器验证语料 / RLVR 沙箱流水线合作。",
    footer_copy: " · MoonBit 1.0 编译器与 Wasm 沙箱验证语料看板 · 更新于 ",
    tab_compare: "三家族对比",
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
      "<strong>跨家族核心发现（为何仍远未达语料上限）：</strong>三家完全不同的基座在仅喂入 <code>8.2% CPT (3.93M/47.63M tok)</code> + <code>0.44 轮 SFT</code> + <code>24 步 GRPO</code>（<code>LoRA r=16</code>）后，零警告编译率 <code>strict_compile@1</code> 全部紧密收敛至 <strong>61.41%–65.49%</strong>（语法掌握直接来自编译器验证语料），而语义 <code>pass@1</code> 随代码基座容量平滑扩展（Gemma-4-E4B 26.22% → Seed-8B 41.03% → Qwen-7B 42.12%）。跑满全量 epoch 或 32B 基座仍有显著上升空间。",
    ext_ref_note:
      "<strong>解读：</strong>前沿通用模型裸跑 MoonBit McEval-Hard 仅 ~0–1%，官方论文用 4 倍参数量的 <code>Qwen2.5-Coder-32B</code> 做 CPT 达到 ~25.86%；本实验仅用 <strong>7B/8B LoRA (r=16)</strong> 喂入不足 1 轮数据即分别达到 <strong>18.94%（Qwen-7B，14.35×）</strong>与 <strong>18.06%（Seed-8B，10.26×）</strong>，逼近 4 倍大模型的 70–73%。",
  },
  en: {
    nav_benchmarks: "Benchmarks",
    nav_breakdown: "Breakdown",
    nav_corpus: "Corpus",
    nav_pipeline: "Pipeline",
    nav_community: "Leaderboard",
    nav_sponsor: "Sponsor Compute",
    hero_live_eyebrow: "3 MODEL FAMILIES · 12 / 12 STAGES VERIFIED · 736 HOLDOUTS",
    hero_title_html:
      'Compiler- &amp; Wasm-Verified<br class="hero-br" /> <span class="brand-accent">MoonBit 1.0</span> LLM Training Corpus',
    hero_subtitle:
      "End-to-end CPT, zero-warning SFT, and verifiable RLVR corpus suite. All 3 independent model families (Seed-Coder-8B, Qwen2.5-Coder-7B, Gemma-4-E4B) completed 12 / 12 stages on 736 locked holdouts (12.6×–48.6× pass@1 leap, 15 / 15 Layer-5 0-leak PASS).",
    sec_bench_eyebrow: "01 / 4-STAGE PROXY ABLATION",
    sec_bench_title: "Three-Family 4-Stage Evaluation Dashboard (736 Tasks · 12 / 12 Verified)",
    sec_bench_desc:
      "ByteDance Seed-Coder-8B, Alibaba Qwen2.5-Coder-7B, and Google Gemma-4-E4B share identical splits, native BF16 hyperparameters, and Wasm sandbox evaluation. Both absolute scores and net Δ vs Baseline are reported.",
    sec_break_eyebrow: "02 / BENCHMARK DEEP DIVE",
    sec_break_title: "Per-Benchmark Breakdown & Literature Reference",
    sec_break_desc:
      "HumanEval (154), MBPP (355), and McEval-Hard (227) are all evaluated with deterministic greedy decoding (@1, zero compiler retries) inside a real MoonBit 1.0 + Wasm sandbox.",
    card_seed_break_title: "Per-Benchmark Leap (Baseline → +RLVR)",
    card_seed_break_sub: "Switch across all 3 families to inspect absolute suite gains from the exact same 8.2% CPT + 0.44 epoch SFT + 24 GRPO steps.",
    card_ext_ref_title: "McEval-Hard Comparison vs Published IEEE TSE Benchmark",
    card_ext_ref_sub: "Contextualized against published MoonBit McEval-Hard pass@1 scores (unified 0%–30% scale).",
    sec_corpus_eyebrow: "03 / VERIFIED CORPUS ANATOMY",
    sec_corpus_title: "Full-Scale v1 Corpus & Stage-6 / Layer-5 QA Ledger",
    sec_corpus_desc:
      "Harvested from 4,106 mooncakes.io modules, official repos, and 339 community repos; ~3,320 permissive modules passed physical license gating. All Stage-6 static checks and 15 / 15 three-family Layer-5 QA gates passed (0 leaks).",
    qa_ledger_title: "STAGE-6 & LAYER-5 AUDIT LEDGER",
    qa_ledger_status: "6 / 6 STATIC GATES · 15 / 15 THREE-FAMILY LAYER-5 PASS",
    sec_pipe_eyebrow: "04 / END-TO-END VERIFICATION",
    sec_pipe_title: "5-Stage Verification Pipeline & Cross-Family Proof",
    sec_pipe_desc:
      "Seed-Coder-8B, Qwen2.5-Coder-7B, and Gemma-4-E4B share identical splits, hyperparameters, and sandbox verification: all three converge to 61.4%–65.5% strict_compile@1, proving corpus-driven generalization.",
    sec_comm_eyebrow: "05 / OPEN LEADERBOARD & COMPUTE",
    sec_comm_title: "Open Community Leaderboard & Compute Sponsorship",
    sec_comm_desc:
      "Submit any open, frontier, or fine-tuned model evaluated on our locked 736-task MoonBit 1.0 benchmark via PR, or sponsor full-epoch / 32B compute runs.",
    footer_copy: " · MoonBit 1.0 Compiler- & Wasm-Verified Corpus Dashboard · Updated ",
    tab_compare: "3-Family Compare",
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
      "<strong>Cross-Family Finding (Why this is still well below the corpus ceiling):</strong> Across all 3 families on only <code>8.2% CPT (3.93M/47.63M tok)</code> + <code>0.44 epoch SFT</code> + <code>24 GRPO steps</code> (<code>LoRA r=16</code>), zero-warning <code>strict_compile@1</code> converges tightly to <strong>61.41%–65.49%</strong> (syntax mastery comes directly from the verified corpus), while semantic <code>pass@1</code> scales with code-backbone capacity (Gemma-4-E4B 26.22% → Seed-8B 41.03% → Qwen-7B 42.12%).",
    ext_ref_note:
      "<strong>Takeaway:</strong> Frontier zero-shot LLMs average ~0–1% on MoonBit McEval-Hard; the IEEE TSE paper reaches ~25.86% with a 4× larger <code>Qwen2.5-Coder-32B + CPT</code>. Our partial-epoch <strong>7B/8B LoRA (r=16)</strong> runs reach <strong>18.94% (Qwen-7B, 14.35×)</strong> and <strong>18.06% (Seed-8B, 10.26×)</strong> — ~70–73% of the 32B reference.",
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
  breakdownModelId: "qwen25-coder-7b",
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
}

function modelCssVar(modelId) {
  if (modelId === "seed-coder-8b") return "var(--bar-seed)";
  if (modelId === "qwen25-coder-7b") return "var(--bar-qwen)";
  if (modelId === "gemma-4-e4b") return "var(--bar-gemma)";
  return "var(--bar-pilot)";
}

function modelGradId(modelId) {
  if (modelId === "seed-coder-8b") return "url(#barGradSeed)";
  if (modelId === "qwen25-coder-7b") return "url(#barGradQwen)";
  if (modelId === "gemma-4-e4b") return "url(#barGradGemma)";
  return "url(#barGradPilot)";
}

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
  const rawMax = vals.length ? Math.max(...vals) : 1.6;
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

function getFlagshipModels() {
  return state.data.models.filter((m) => m.id !== "pilot-qwen-1.5b");
}

function getLatestCompletedStage(model) {
  const done = model.stages.filter((s) => s.status === "done" && typeof s.pass_at_1 === "number");
  return done[done.length - 1] || model.stages[0];
}

function renderHeroProofAndRail() {
  const flagships = getFlagshipModels();
  const seed = flagships.find((m) => m.id === "seed-coder-8b") || flagships[0];
  const qwen = flagships.find((m) => m.id === "qwen25-coder-7b") || flagships[1];
  const gemma = flagships.find((m) => m.id === "gemma-4-e4b") || flagships[2];
  const totalTasks = state.data.meta.holdout_total;

  // Primary Hero Proof highlights top verified model (Qwen2.5-Coder-7B +RLVR 42.12%, +39.95pp, 19.41×)
  // alongside 3-family multi-series trajectory sparkline!
  const lead = qwen || seed;
  const leadBase = lead.stages[0];
  const leadLatest = getLatestCompletedStage(lead);
  const leadDelta = (leadLatest.pass_at_1 - leadBase.pass_at_1).toFixed(2);
  const leadRatio = (leadLatest.pass_at_1 / Math.max(0.01, leadBase.pass_at_1)).toFixed(2);

  const proofEl = document.getElementById("heroProofCard");
  const W = 380;
  const H = 122;
  const padL = 34;
  const padR = 54;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMax = 50;
  const xPos = (i) => padL + (plotW * i) / 3;
  const yPos = (v) => padT + plotH - (v / yMax) * plotH;

  let sparkLines = `
    <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" />
    <line x1="${padL}" y1="${yPos(25).toFixed(1)}" x2="${W - padR}" y2="${yPos(25).toFixed(1)}" stroke="var(--gridline)" stroke-width="1" stroke-dasharray="2 3" />`;

  const stageLabels = ["Base", "+CPT", "+SFT", "+RLVR"];
  stageLabels.forEach((lbl, idx) => {
    sparkLines += `
      <text x="${xPos(idx).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="${
      idx === 3 ? "var(--text-primary)" : "var(--text-tertiary)"
    }" font-family="var(--font-mono)" font-size="9.5" font-weight="${idx === 3 ? 600 : 500}">${lbl}</text>`;
  });

  // Plot all 3 families cleanly with right-side terminal labels (spaced to avoid overlap)
  const labelYAdjust = { "qwen25-coder-7b": -4, "seed-coder-8b": 8, "gemma-4-e4b": 3 };
  let sparkNodes = "";
  flagships.forEach((m) => {
    const col = modelCssVar(m.id);
    const pts = m.stages.map((s, idx) => ({ x: xPos(idx), y: yPos(s.pass_at_1 || 0), val: s.pass_at_1 || 0 }));
    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    sparkLines += `<polyline points="${poly}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />`;
    pts.forEach((p, idx) => {
      const isLast = idx === 3;
      sparkNodes += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isLast ? 3.8 : 2.5}" fill="${
        isLast ? col : "var(--surface)"
      }" stroke="${col}" stroke-width="1.8" />`;
    });
    const last = pts[3];
    const dy = labelYAdjust[m.id] || 0;
    sparkNodes += `
      <text x="${(last.x + 8).toFixed(1)}" y="${(last.y + dy).toFixed(1)}" text-anchor="start" fill="${col}"
        font-family="var(--font-mono)" font-size="9.5" font-weight="700">${last.val.toFixed(1)}%</text>`;
  });

  const totalStagesDone = flagships.reduce((acc, m) => acc + m.stages.filter((s) => s.status === "done").length, 0);
  const totalStagesAll = flagships.length * 4;

  proofEl.innerHTML = `
    <div class="proof-head">
      <span class="proof-eyebrow">3 FAMILIES · ${totalTasks} LOCKED TASKS</span>
      <span class="proof-live">
        <span class="status-dot done"></span>
        <span>${totalStagesDone} / ${totalStagesAll} VERIFIED</span>
      </span>
    </div>
    <div class="proof-main">
      <div class="proof-value">${leadLatest.pass_at_1.toFixed(2)}%</div>
      <div class="proof-subline">
        <span class="proof-metric-name">${lead.short_name}</span>
        <span class="proof-delta">+${leadDelta}pp</span>
        <span class="proof-ratio">(${leadRatio}× vs ${leadBase.pass_at_1.toFixed(2)}% Base · Peak 42.93%)</span>
      </div>
    </div>
    <div class="proof-spark-wrap">
      <svg class="proof-spark-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Three-family pass@1 progression">
        ${sparkLines}${sparkNodes}
      </svg>
    </div>`;

  // Full-Width 4-Column Hairline Metric Rail — 3 Families + Cross-Family QA
  const qFinal = getLatestCompletedStage(qwen);
  const sFinal = getLatestCompletedStage(seed);
  const gFinal = getLatestCompletedStage(gemma);

  const railItems = [
    {
      label: "QWEN2.5-CODER-7B · PASS@1",
      value: `${qFinal.pass_at_1.toFixed(2)}%`,
      inline: `<span class="rail-delta">+${(qFinal.pass_at_1 - qwen.stages[0].pass_at_1).toFixed(2)}pp</span>`,
      sub:
        state.lang === "zh"
          ? `${qwen.stages[0].solved} → ${qFinal.solved} / ${totalTasks} 题 · 19.41× (McEval 18.94%)`
          : `${qwen.stages[0].solved} → ${qFinal.solved} / ${totalTasks} solved · 19.41× (Hard 18.94%)`,
    },
    {
      label: "SEED-CODER-8B · PASS@1",
      value: `${sFinal.pass_at_1.toFixed(2)}%`,
      inline: `<span class="rail-delta">+${(sFinal.pass_at_1 - seed.stages[0].pass_at_1).toFixed(2)}pp</span>`,
      sub:
        state.lang === "zh"
          ? `${seed.stages[0].solved} → ${sFinal.solved} / ${totalTasks} 题 · 12.59× (HE 48.70%)`
          : `${seed.stages[0].solved} → ${sFinal.solved} / ${totalTasks} solved · 12.59× (HE 48.70%)`,
    },
    {
      label: "GEMMA-4-E4B · PASS@1",
      value: `${gFinal.pass_at_1.toFixed(2)}%`,
      inline: `<span class="rail-delta">48.56×</span>`,
      sub:
        state.lang === "zh"
          ? `${gemma.stages[0].solved} → ${gFinal.solved} / ${totalTasks} 题 · 零警告编译 62.64%`
          : `${gemma.stages[0].solved} → ${gFinal.solved} / ${totalTasks} solved · strict@1 62.64%`,
    },
    {
      label: "3-FAMILY QA & CORPUS",
      value: `15 / 15`,
      inline: `<span class="rail-delta">0 Leaks</span>`,
      sub:
        state.lang === "zh"
          ? "47.63M CPT · strict@1 61.4–65.5% 跨家族收敛"
          : "47.63M CPT · strict@1 61.4–65.5% across families",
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
      ? getFlagshipModels()
      : state.data.models.filter((m) => m.id === state.modelTab);

  const statusBox = document.getElementById("activeModelStatus");
  if (state.modelTab === "compare") {
    const txt =
      state.lang === "zh"
        ? "三大家族 736 题全 12 / 12 阶段已收官 · 15 / 15 Layer-5 门禁 PASS"
        : "All 3 families (12 / 12 stages · 736 tasks) verified · 15 / 15 Layer-5 PASS";
    statusBox.innerHTML = `<span class="status-dot done"></span><span>${txt}</span>`;
  } else {
    const m = modelsToShow[0];
    const note = state.lang === "zh" ? m.status_note_zh : m.status_note_en;
    const dotCls = m.status === "done" ? "done" : m.status === "running" ? "running" : "pending";
    statusBox.innerHTML = `<span class="status-dot ${dotCls}"></span><span>${note}</span>`;
  }

  const svg = document.getElementById("stageChart");
  const W = 880;
  const H = 316;
  const pad = { top: 40, right: 24, bottom: 48, left: 54 };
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
  const barW = nModels >= 3 ? Math.min(44, (groupW * 0.68) / nModels) : Math.min(62, (groupW * 0.56) / nModels);
  const barGap = nModels >= 3 ? 9 : nModels > 1 ? 16 : 0;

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
      <linearGradient id="barGradGemma" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--bar-gemma)" />
        <stop offset="100%" stop-color="var(--bar-gemma-bot)" />
      </linearGradient>
      <linearGradient id="barGradPilot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--bar-pilot)" />
        <stop offset="100%" stop-color="var(--bar-pilot-bot)" />
      </linearGradient>
    </defs>`;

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
        const valStr = isPpl ? val.toFixed(3) : nModels >= 3 ? `${val.toFixed(1)}%` : `${val.toFixed(2)}%`;
        const fullValStr = isPpl ? val.toFixed(3) : `${val.toFixed(2)}%`;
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
            value: fullValStr,
            delta,
            solved: s.solved,
            tasks: m.tasks,
            note: state.lang === "zh" ? s.note_zh || "" : s.note_en || "",
          })
        );

        const barPath = topRoundedBarPath(bx, baselineY - h, barW, h, 3);
        const fontSize = nModels >= 3 ? 9.8 : 11;
        barsHtml += `
          <g class="svg-bar-group" data-tip="${tipPayload}">
            <path d="${barPath}" fill="${modelGradId(m.id)}" />
            <text x="${(bx + barW / 2).toFixed(1)}" y="${(baselineY - h - 7).toFixed(1)}" text-anchor="middle"
              fill="var(--text-primary)" font-size="${fontSize}" font-weight="600" font-family="var(--font-mono)">${valStr}</text>
          </g>`;
      }
    });
  });

  let legendHtml = "";
  if (nModels > 1) {
    const stepX = nModels >= 3 ? 205 : 214;
    modelsToShow.forEach((m, idx) => {
      const lx = pad.left + idx * stepX;
      legendHtml += `
        <rect x="${lx}" y="8" width="10" height="10" rx="2" fill="${modelCssVar(m.id)}" />
        <text x="${lx + 16}" y="17" fill="var(--text-secondary)" font-size="11.2" font-weight="600" font-family="var(--font-mono)">${m.short_name} (${m.params})</text>`;
    });
  }

  svg.classList.remove("has-hover");
  svg.innerHTML = defs + gridHtml + barsHtml + legendHtml;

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
  const flagships = getFlagshipModels();
  const activeModel = flagships.find((m) => m.id === state.breakdownModelId) || flagships[0];
  const baseB = activeModel.stages[0].by_benchmark;
  const bestStage = activeModel.stages[3];
  const sftB = bestStage.by_benchmark;
  const bestLabel = bestStage.label;
  const hp = state.data.meta.hyperparams;
  const accentVar = modelCssVar(activeModel.id);

  const titleEl = document.getElementById("breakdownModelTitle");
  if (titleEl) {
    titleEl.textContent =
      state.lang === "zh"
        ? `${activeModel.short_name} 分题集跃升（Baseline → +RLVR）`
        : `${activeModel.short_name} Per-Benchmark Leap (Baseline → +RLVR)`;
  }

  const tabsEl = document.getElementById("breakdownModelTabs");
  if (tabsEl) {
    const shortLbl = {
      "seed-coder-8b": "Seed-8B",
      "qwen25-coder-7b": "Qwen-7B",
      "gemma-4-e4b": "Gemma-4",
    };
    tabsEl.innerHTML = flagships
      .map(
        (m) => `
        <button class="mini-btn ${m.id === activeModel.id ? "active" : ""}" data-bmodel="${m.id}" type="button">
          ${shortLbl[m.id] || m.short_name}
        </button>`
      )
      .join("");
    tabsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.breakdownModelId = btn.getAttribute("data-bmodel");
        renderBreakdowns();
      });
    });
  }

  document.getElementById("bulletLegend").innerHTML = `
    <span class="legend-item"><span class="legend-swatch-pass" style="background:${accentVar}"></span><span>${bestLabel} pass@1</span></span>
    <span class="legend-item"><span class="legend-swatch-compile"></span><span>${bestLabel} compile@1</span></span>
    <span class="legend-item"><span class="legend-swatch-base"></span><span>Baseline pass@1</span></span>`;

  const items = [
    { key: "humaneval", name: "HumanEval-MoonBit", total: state.data.meta.holdout_splits.humaneval },
    { key: "mbpp", name: "MBPP-MoonBit", total: state.data.meta.holdout_splits.mbpp },
    { key: "mceval_hard", name: "McEval-Hard-MoonBit", total: state.data.meta.holdout_splits.mceval_hard },
  ];

  const SCALE_MAX = 85;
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
            <span class="bullet-grid-tick" style="left:23.53%"></span>
            <span class="bullet-grid-tick" style="left:47.06%"></span>
            <span class="bullet-grid-tick" style="left:70.59%"></span>
            <div class="bullet-compile" style="width:${cPct.toFixed(2)}%"></div>
            <div class="bullet-pass" style="width:${sPct.toFixed(2)}%;background:${accentVar}"></div>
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
      <span class="scale-tick-label" style="left:23.53%">20%</span>
      <span class="scale-tick-label" style="left:47.06%">40%</span>
      <span class="scale-tick-label" style="left:70.59%">60%</span>
      <span class="scale-tick-label is-end" style="left:100%">85%</span>
    </div>`;

  document.getElementById("seedBreakdownBars").innerHTML = rows + scaleAxis;

  document.getElementById("evalProtocolSpec").innerHTML = `
    <div class="proto-item"><span>Decoding</span><strong>Greedy @1</strong></div>
    <div class="proto-item"><span>Retries</span><strong>0 (Single-Shot)</strong></div>
    <div class="proto-item"><span>Max New Tokens</span><strong>${hp.eval_max_new_tokens}</strong></div>
    <div class="proto-item"><span>Sandbox</span><strong>MoonBit Wasm</strong></div>`;

  const REF_MAX = 30;
  const refRows = state.data.external_references
    .map((r) => {
      const label = state.lang === "zh" ? r.label_zh : r.label_en;
      const pct = Math.min(100, (r.mceval_hard / REF_MAX) * 100);
      const fillClass =
        r.kind === "ours"
          ? "is-ours"
          : r.kind === "ours_qwen"
          ? "is-ours-qwen"
          : r.kind === "ref_strong"
          ? "is-upper"
          : r.kind === "baseline"
          ? "is-baseline"
          : "";
      const rowClass = r.kind === "ours" ? "is-ours" : r.kind === "ours_qwen" ? "is-ours-qwen" : "";
      return `
        <div class="ref-row ${rowClass}">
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
  return [
    {
      num: "01",
      title_zh: "Baseline 裸基线",
      title_en: "Baseline Eval",
      body_zh: "三家族 736 题全量真机摸底（Seed 3.26% · Qwen 2.17% · Gemma-4 0.54%），锁定对照基线。",
      body_en: "Full 736-task BF16 baselines across 3 families (Seed 3.26%, Qwen 2.17%, Gemma-4 0.54%).",
      status: "done",
    },
    {
      num: "02",
      title_zh: "+CPT 继续预训练",
      title_en: "+CPT Adaptation",
      body_zh: "窗口化 AST-FIM + 通用回放（120 steps / 3.93M tok），三家 val_ppl 均稳定下降（Gemma 1.580 → 1.312）。",
      body_en: "Windowed AST-FIM + replay (120 steps / 3.93M tok); val_ppl drops cleanly on all 3 families.",
      status: "done",
    },
    {
      num: "03",
      title_zh: "+SFT 零警告微调",
      title_en: "+SFT Alignment",
      body_zh: "0.44 轮零警告指令微调，三家 strict_compile@1 齐升至 60.2%–65.5%，Qwen 达 42.93% pass@1。",
      body_en: "0.44-epoch zero-warning SFT lifts strict_compile@1 to 60.2%–65.5%; Qwen peaks at 42.93%.",
      status: "done",
    },
    {
      num: "04",
      title_zh: "+RLVR (GRPO)",
      title_en: "+RLVR (GRPO)",
      body_zh: "252 道可验证工程题 + Wasm 单测实时奖励（24 步）：Seed 41.03% · Qwen McEval-Hard 18.94% · Gemma 26.22%。",
      body_en: "24 GRPO steps in Wasm sandbox: Seed 41.03%, Qwen McEval-Hard 18.94%, Gemma 26.22%.",
      status: "done",
    },
    {
      num: "05",
      title_zh: "去污与三家族汇总",
      title_en: "Audit & 3-Family Proof",
      body_zh: "全部 12 / 12 阶段收官，15 / 15 Layer-5 门禁 PASS（0 泄露），证成语料驱动的跨家族泛化力。",
      body_en: "12 / 12 stages & 15 / 15 Layer-5 QA gates PASS (0 leaks), proving corpus-driven gains.",
      status: "done",
    },
  ];
}

function renderPipeline() {
  const steps = derivePipelineSteps();

  document.getElementById("pipelineStepper").innerHTML = steps
    .map((s, idx) => {
      const next = steps[idx + 1];
      const connectorClass = !next ? "" : next.status === "pending" ? "is-dashed" : "";

      return `
        <article class="pipe-step is-${s.status}">
          <div class="pipe-rail-row">
            <div class="pipe-node"><span class="node-done"></span></div>
            <div class="pipe-connector ${connectorClass}"></div>
          </div>
          <div class="pipe-content">
            <div class="pipe-num">STAGE ${s.num}</div>
            <h3 class="pipe-title">${state.lang === "zh" ? s.title_zh : s.title_en}</h3>
            <p class="pipe-body">${state.lang === "zh" ? s.body_zh : s.body_en}</p>
            <div class="pipe-status">${t("status_done")}</div>
          </div>
        </article>`;
    })
    .join("");
}

function renderCommunityBoard() {
  const el = document.getElementById("communityBoard");
  if (!el) return;
  const zh = state.lang === "zh";
  el.innerHTML = `
    <div class="split-col">
      <div class="comm-eyebrow">OPEN LEADERBOARD · SUBMIT YOUR MODEL</div>
      <h3 class="col-title">${zh ? "提交任意模型上榜（锁死 736 题基准）" : "Submit Any Model to the Locked 736-Task Leaderboard"}</h3>
      <p class="col-sub">${
        zh
          ? "欢迎研究者、厂商或开发者用同一套零权限 Wasm 沙箱评测 DeepSeek / Claude / GPT / Qwen / Gemma 或自训模型，直接提 PR 写入 benchmarks.json 上榜。"
          : "Evaluate DeepSeek, Claude, GPT, Qwen, Gemma, or your own fine-tuned checkpoints on our locked 736-task MoonBit 1.0 holdout and open a PR to append your verified row."
      }</p>
      <ul class="comm-list">
        <li>${zh ? "<strong>统一口径：</strong>Greedy @1、<code>max_new_tokens=512</code>、零编译器重试、<code>moon check --deny-warn</code> 严苛门控。" : "<strong>Unified Protocol:</strong> Greedy @1, <code>max_new_tokens=512</code>, zero retries, <code>moon check --deny-warn</code>."}</li>
        <li>${zh ? "<strong>可复现凭证：</strong>附带 <code>stages/*_metrics.json</code> 与 Layer-5 去污报告（<code>leaked_training_docs = 0</code>）。" : "<strong>Verifiable Proof:</strong> Attach <code>stages/*_metrics.json</code> and Layer-5 decontam report (<code>leaked_training_docs = 0</code>)."}</li>
        <li>${zh ? "<strong>自动展示：</strong>合入 PR 后看板自动渲染你的模型曲线与分题集拆解。" : "<strong>Instant Listing:</strong> Merged entries render automatically across charts and per-suite breakdowns."}</li>
      </ul>
      <div class="comm-actions">
        <a class="comm-btn is-primary" href="https://github.com/wehhew/moonbit-corpus-site/pulls" target="_blank" rel="noopener">${zh ? "提交成绩 PR" : "Submit Result PR"}</a>
        <a class="comm-btn" href="https://github.com/wehhew/moonbit-corpus" target="_blank" rel="noopener">${zh ? "评测脚本仓库" : "Eval Harness Repo"}</a>
      </div>
    </div>
    <div class="split-col">
      <div class="comm-eyebrow">COMPUTE SPONSORSHIP &amp; COLLABORATION</div>
      <h3 class="col-title">${zh ? "算力赞助 & 定制编译器验证语料合作" : "Sponsor Full-Epoch Compute or Custom Language Pipelines"}</h3>
      <p class="col-sub">${
        zh
          ? "本轮三家族 12 阶段实测仅消耗单卡 L4 与 8.2% CPT / 0.44 轮 SFT。你的算力支持将直接转化为公开可复现的全量 epoch 与 32B 开源模型。"
          : "All 12 verified stages above used only a single L4 and partial epochs (8.2% CPT / 0.44 SFT). Sponsorship funds open full-epoch and 32B MoonBit 1.0 checkpoints."
      }</p>
      <ul class="comm-list">
        <li>${zh ? "<strong>透明算力折算：</strong>每 <strong>$50</strong> ≈ 1 轮完整 47.63M CPT epoch 或新增 +500 道 Wasm RLVR 可验证题。" : "<strong>Transparent Compute Math:</strong> Every <strong>$50</strong> ≈ +1 full 47.63M CPT epoch or +500 verified Wasm RLVR tasks."}</li>
        <li>${zh ? "<strong>致谢权益：</strong>首页、GitHub README 与 HF Dataset Card 置顶 <code>Compute Sponsored by</code> 致谢。" : "<strong>Attribution:</strong> Featured <code>Compute Sponsored by</code> credit on this dashboard, README, and HF Dataset Card."}</li>
        <li>${zh ? "<strong>技术合作：</strong>支持将本套编译器 + 沙箱验证语料与 RLVR 流水线迁移至私有 DSL 或新兴编程语言。" : "<strong>Collaboration:</strong> Available to adapt this compiler-verified corpus &amp; RLVR sandbox pipeline to custom DSLs or emerging languages."}</li>
      </ul>
      <div class="comm-actions">
        <a class="comm-btn is-primary" href="https://github.com/sponsors/wehhew" target="_blank" rel="noopener">${zh ? "GitHub Sponsors 赞助" : "GitHub Sponsors"}</a>
        <a class="comm-btn" href="./metrics/benchmarks.json" target="_blank" rel="noopener">benchmarks.json</a>
      </div>
    </div>`;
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
  renderCommunityBoard();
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
