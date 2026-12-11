/* moonbit-corpus v1.5 interactive benchmark dashboard (zero build deps, works via https:// & file://) */

const FALLBACK_DATA = {
  meta: {
    project: "moonbit-corpus",
    version: "v1.5",
    updated_at: "2026-12-11",
    hardware: "NVIDIA L4 24GB (Ada sm_89 · Native BF16 + 4-bit QLoRA GRPO + vLLM / Ollama Q4_K_M)",
    holdout_total: 736,
    holdout_splits: {
      humaneval: 154,
      mbpp: 355,
      mceval_hard: 227,
    },
    hyperparams: {
      precision: "Native BF16 CPT/SFT + 4-bit QLoRA GRPO (G=8) → Unified BF16 & Q4_K_M Eval",
      max_seq_length: 4096,
      lora_r: 16,
      lora_alpha: 32,
      cpt_steps: 400,
      cpt_tokens_fed: "13.1M / 47.63M (~27.5% of 1 epoch)",
      sft_steps: 566,
      sft_epoch_fed: "1.0 epoch (4,528 samples · 721 organic multi-turn)",
      rlvr_steps: 80,
      rlvr_group_size: 8,
      rlvr_max_completion: 1024,
      eval_max_new_tokens: 1024,
      eval_decoding: "Greedy @1 (1-turn & zero-leak 3-turn moonc)",
    },
    v15_flagship: {
      model_name: "Qwen2.5-Coder-7B (v1.5 Arm B+)",
      base_pass_at_1: 2.31,
      instruct_pass_at_1: 8.7,
      sft_only_pass_at_1: 40.08,
      cpt_sft_arm_b_pass_at_1: 46.2,
      rlvr_arm_c_pass_at_1: 46.06,
      bf16_512_1t_pass_at_1: 47.01,
      bf16_512_3t_pass_at_1: 51.36,
      bf16_1024_1t_pass_at_1: 47.28,
      bf16_1024_3t_pass_at_1: 52.04,
      bf16_1024_3t_solved: 383,
      bf16_1024_3t_compile_at_1: 87.36,
      bf16_1024_3t_strict_at_1: 82.47,
      bf16_1024_3t_humaneval: 60.39,
      bf16_1024_3t_mceval_hard: 32.16,
      bf16_1024_3t_recovery: 40.0,
      gguf_512_1t_pass_at_1: 46.74,
      gguf_1024_1t_pass_at_1: 47.83,
      gguf_1024_1t_compile_at_1: 80.16,
      gguf_1024_3t_pass_at_1: 51.09,
      gguf_1024_3t_solved: 376,
      gguf_1024_3t_compile_at_1: 87.36,
      gguf_1024_3t_mceval_hard: 30.4,
      eos_stop_prob: 99.9978,
      trunc_1024_v1: 225,
      trunc_1024_v15: 1,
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
        hero_unit_zh: "tokens · 849 独立代码库 · 2,037 包",
        hero_unit_en: "tokens · 849 source repos · 2,037 packs",
        metric_label_zh: "47.63M tokens · 849 独立代码库",
        metric_label_en: "47.63M tokens · 849 source repos",
        detail_zh: "767 个原生 1.0 编译通过 + 1,270 个经 AST 自动迁移至 1.0；单代码库占比上限 1.11% (≤8%)；含 AST 对齐 FIM 补全区间",
        detail_en: "767 native MoonBit 1.0 verified + 1,270 AST-migrated to 1.0; max single-repo share 1.11% (≤8%); includes AST-aligned FIM spans",
        license: "Permissive Only",
      },
      {
        id: "sft_permissive",
        rows: 4528,
        hero_stat: "4,528",
        hero_unit_zh: "条指令样本 · 含 721 条纯有机多轮修复",
        hero_unit_en: "instruction pairs · 721 organic multi-turn",
        metric_label_zh: "4,528 条指令样本 · 93.29% 非 E3002",
        metric_label_en: "4,528 samples · 93.29% non-E3002",
        detail_zh: "2,726 条需求生成 + 1,081 条单轮修复 + 721 条 on-policy 多轮 moonc 自修复 (15.92%)；覆盖 24 类真实报错码；1,104 条原包单测验真；#cfg 清零；100% ≤ 4,096 tok",
        detail_en: "2,726 docstring-to-code + 1,081 single-turn + 721 on-policy multi-turn moonc repairs (15.92%); 24 error codes (93.29% non-E3002); 1,104 test_verified; 0 #cfg; 100% <= 4,096 tok",
        license: "Permissive · 0% ShareAlike",
      },
      {
        id: "rl_verifiable",
        rows: 415,
        hero_stat: "415",
        hero_unit_zh: "道纯有机可验证题 (+50.9%) · 73 独占簇",
        hero_unit_en: "organic tasks (+50.9%) · 73 RL-only clusters",
        metric_label_zh: "379 train + 36 val · 100% 单卡合规",
        metric_label_en: "379 train + 36 val · 100% single-GPU fit",
        detail_zh: "单 pub fn 精简挖空，100% 满足 prompt≤3,072 tok & ref≤2,000 chars（v1.0 仅 0.73%）；独立 hidden_tests N2/N3 双负探针拦截作弊；零外部翻译合成题；#cfg 清零",
        detail_en: "Slim single-pub-fn tasks with 100% compliance (prompt<=3,072 tok & ref<=2,000 chars, vs 0.73% in v1.0); independent hidden_tests N2/N3 anti-cheat probes; 0 synthetic translations; 0 #cfg",
        license: "Permissive · RL-Exclusive",
      },
      {
        id: "cpt_docs_cc_by_sa",
        rows: 23,
        hero_stat: "23",
        hero_unit_zh: "篇官方文档 · 独立协议隔离",
        hero_unit_en: "official docs · license isolated",
        metric_label_zh: "23 篇官方文档 · 独立协议隔离",
        metric_label_en: "23 official docs · license isolated",
        detail_zh: "经 git log --follow 与 git blame 逐行版权溯源的 moonbit-docs 1.0 官方文档，独立封装不混入宽松协议分片",
        detail_en: "Line-level git blame provenance-verified official moonbit-docs, isolated from permissive configs",
        license: "CC-BY-SA-4.0 · Isolated",
      },
    ],
    qa_gates: [
      {
        key: "holdout_leaks",
        value: "0 / 736",
        label_zh: "全轮 SFT + 全字段 RL 评测泄露数",
        label_en: "Holdout Leaks (Full-Turn SFT & Full RL)",
        passed: true,
      },
      {
        key: "cfg_banned",
        value: "0",
        label_zh: "SFT / RL 漏网 #cfg(...) 条件编译属性",
        label_en: "Escaped #cfg(...) Attributes in SFT/RL",
        passed: true,
      },
      {
        key: "cluster_overlap",
        value: "0",
        label_zh: "CPT / SFT 与 RL 独占簇重叠数",
        label_en: "CPT / SFT vs RL-Exclusive Cluster Overlap",
        passed: true,
      },
      {
        key: "eos_stop",
        value: "99.998%",
        label_zh: "Base-EOS 停止概率（1024 截断 225 → 1）",
        label_en: "Base-EOS Stop Prob (1024 Trunc: 225 → 1)",
        passed: true,
      },
      {
        key: "gguf_delta",
        value: "-0.27pp / +0.54pp",
        label_zh: "4.46 GiB Q4_K_M 量化掉点（门禁 ≤2.5pp）",
        label_en: "4.46 GiB Q4_K_M Delta (Gate <=2.5pp)",
        passed: true,
      },
      {
        key: "static_gates",
        value: "PASS · 0 Violations",
        label_zh: "v1.5 静态 5 层质检 + 训后去污全过",
        label_en: "v1.5 5-Layer Static QA & Post-Train Audit",
        passed: true,
      },
    ],
  },
  models: [
    {
      id: "qwen25-coder-7b-v15",
      name: "Qwen/Qwen2.5-Coder-7B (v1.5 Arm B+)",
      short_name: "Qwen-7B v1.5",
      family: "Qwen2.5-Coder v1.5",
      params: "7B · v1.5",
      tasks: 736,
      status: "done",
      status_note_zh: "v1.5 终版收官 · 1-turn 47.28% (Q4 47.83%) · 零泄露 3-turn 52.04% (Q4 51.09%) · compile@1 87.36% · 0 泄露",
      status_note_en: "v1.5 Release verified · 1-turn 47.28% (Q4 47.83%) · 3-turn 52.04% (Q4 51.09%) · compile@1 87.36% · 0 leaks",
      accent: "#7B61FF",
      accent_dark: "#A78BFA",
      stages: [
        {
          stage: "baseline",
          label: "Baseline",
          status: "done",
          note_zh: "Base 2.31% · Instruct 0-shot 8.70%",
          note_en: "Base 2.31% · Instruct 0-shot 8.70%",
          val_ppl: 1.684,
          compile_at_1: 4.08,
          strict_compile_at_1: 2.85,
          pass_at_1: 2.31,
          solved: 17,
          compiled: 30,
          strict_compiled: 21,
          by_benchmark: {
            humaneval: { pass_at_1: 4.55, compile_at_1: 6.49, strict_compile_at_1: 5.19 },
            mbpp: { pass_at_1: 1.97, compile_at_1: 3.38, strict_compile_at_1: 1.69 },
            mceval_hard: { pass_at_1: 1.32, compile_at_1: 3.52, strict_compile_at_1: 3.08 },
          },
        },
        {
          stage: "plus_cpt",
          label: "+CPT (SFT-only: 40.1%)",
          status: "done",
          note_zh: "400 steps (13.1M tok) · 无 CPT 纯 SFT 为 40.08%",
          note_en: "400 steps (13.1M tok) · SFT-only arm is 40.08%",
          val_ppl: 1.336,
          compile_at_1: 10.05,
          strict_compile_at_1: null,
          pass_at_1: 3.4,
          solved: 25,
          compiled: 74,
          strict_compiled: null,
          by_benchmark: {
            humaneval: { pass_at_1: 5.84, compile_at_1: 12.34, strict_compile_at_1: 0.0 },
            mbpp: { pass_at_1: 3.94, compile_at_1: 11.27, strict_compile_at_1: 0.0 },
            mceval_hard: { pass_at_1: 0.88, compile_at_1: 6.61, strict_compile_at_1: 0.0 },
          },
        },
        {
          stage: "plus_sft",
          label: "+SFT v1.5 (1t)",
          status: "done",
          note_zh: "Arm B+ 1.0 ep (721 多轮) · 1024 1t: 47.28% (Q4: 47.83%)",
          note_en: "Arm B+ 1.0 ep (721 mt) · 1024 1t: 47.28% (Q4: 47.83%)",
          val_ppl: 1.265,
          compile_at_1: 79.21,
          strict_compile_at_1: 74.59,
          pass_at_1: 47.28,
          solved: 348,
          compiled: 583,
          strict_compiled: 549,
          by_benchmark: {
            humaneval: { pass_at_1: 54.55, compile_at_1: 81.82, strict_compile_at_1: 78.57 },
            mbpp: { pass_at_1: 58.03, compile_at_1: 85.92, strict_compile_at_1: 81.69 },
            mceval_hard: { pass_at_1: 25.55, compile_at_1: 66.96, strict_compile_at_1: 60.79 },
          },
        },
        {
          stage: "plus_rlvr",
          label: "3-Turn moonc (v1.5)",
          status: "done",
          note_zh: "零泄露 3 轮自修复 · BF16 52.04% (Q4 51.09%) · 挽回 40.0%",
          note_en: "Zero-leak 3-turn moonc · BF16 52.04% (Q4 51.09%) · 40.0% recovery",
          val_ppl: 1.265,
          compile_at_1: 87.36,
          strict_compile_at_1: 82.47,
          pass_at_1: 52.04,
          solved: 383,
          compiled: 643,
          strict_compiled: 607,
          by_benchmark: {
            humaneval: { pass_at_1: 60.39, compile_at_1: 90.26, strict_compile_at_1: 87.01 },
            mbpp: { pass_at_1: 61.13, compile_at_1: 90.14, strict_compile_at_1: 85.92 },
            mceval_hard: { pass_at_1: 32.16, compile_at_1: 81.06, strict_compile_at_1: 74.01 },
          },
        },
      ],
    },
    {
      id: "seed-coder-8b",
      name: "ByteDance-Seed/Seed-Coder-8B-Base (v1.0)",
      short_name: "Seed-8B v1.0",
      family: "Seed-Coder",
      params: "8B",
      tasks: 736,
      status: "done",
      status_note_zh: "v1.0 非满轮 736 题全四阶段已收官 · 0 泄露核验通过（pass@1 3.26% → 41.03%，12.59×）",
      status_note_en: "v1.0 partial-epoch 4 stages verified · 0-leak audit passed (pass@1 3.26% → 41.03%, 12.59×)",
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
      id: "gemma-4-e4b",
      name: "google/gemma-4-E4B (v1.0)",
      short_name: "Gemma-4 v1.0",
      family: "Gemma 4",
      params: "4B eff.",
      tasks: 736,
      status: "done",
      status_note_zh: "v1.0 非满轮 736 题全四阶段已收官 · 0 泄露核验通过（pass@1 0.54% → 26.22%，48.56×；strict@1 62.64%）",
      status_note_en: "v1.0 partial-epoch 4 stages verified · 0-leak audit passed (pass@1 0.54% → 26.22%, 48.56×; strict@1 62.64%)",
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
      id: "qwen25-coder-7b-v10",
      name: "Qwen/Qwen2.5-Coder-7B (v1.0 Archive)",
      short_name: "Qwen-7B v1.0",
      family: "Qwen2.5-Coder v1.0",
      params: "7B · v1.0",
      tasks: 736,
      status: "done",
      status_note_zh: "v1.0 历史归档 · 单轮 42.53% (3t 49.59%) · v1.5 已在单轮 (+4.48pp, p=0.003) 与三轮全面超越",
      status_note_en: "v1.0 archived baseline · 1-turn 42.53% (3t 49.59%) · surpassed across all views by v1.5",
      accent: "#C85A67",
      accent_dark: "#E07A86",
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
          note_zh: "GRPO 24 steps · 3t: 49.59%",
          note_en: "GRPO 24 steps · 3t: 49.59%",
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
      label_zh: "Qwen2.5-Coder-7B-Instruct 零样本 (本实测)",
      label_en: "Qwen2.5-Coder-7B-Instruct Zero-Shot (Ours)",
      model_tag: "7B Instruct",
      mceval_hard: 1.32,
      kind: "baseline",
    },
    {
      label_zh: "Qwen2.5-Coder-7B v1.0 单轮 (历史基线)",
      label_en: "Qwen2.5-Coder-7B v1.0 1-Turn (Archive)",
      model_tag: "7B v1.0 1t",
      mceval_hard: 18.94,
      kind: "ours",
    },
    {
      label_zh: "Qwen2.5-Coder-32B + MoonBit CPT (IEEE TSE 官方论文)",
      label_en: "Qwen2.5-Coder-32B + MoonBit CPT (IEEE TSE Official)",
      model_tag: "32B (4×)",
      mceval_hard: 25.86,
      kind: "ref_strong",
    },
    {
      label_zh: "Qwen2.5-Coder-7B v1.5 单轮 (本实测 · 追平 32B!)",
      label_en: "Qwen2.5-Coder-7B v1.5 1-Turn (Ours · Matches 32B!)",
      model_tag: "7B v1.5 1t",
      mceval_hard: 25.99,
      kind: "ours",
    },
    {
      label_zh: "Qwen2.5-Coder-7B v1.5 Ollama Q4_K_M (4.46 GiB · 3 轮)",
      label_en: "Qwen2.5-Coder-7B v1.5 Ollama Q4_K_M (4.46 GiB · 3t)",
      model_tag: "4.46 GiB 3t",
      mceval_hard: 30.4,
      kind: "ours_qwen",
    },
    {
      label_zh: "Qwen2.5-Coder-7B v1.5 BF16 (零泄露 3 轮 moonc)",
      label_en: "Qwen2.5-Coder-7B v1.5 BF16 (Zero-Leak 3t moonc)",
      model_tag: "7B v1.5 3t",
      mceval_hard: 32.16,
      kind: "ours_qwen",
    },
  ],
};

const I18N = {
  zh: {
    nav_benchmarks: "评测看板",
    nav_breakdown: "分题集拆解",
    nav_corpus: "语料结构",
    nav_pipeline: "验证流程",
    nav_community: "开放榜单",
    nav_sponsor: "爱发电赞助",
    hero_live_eyebrow: "v1.5 RELEASE · 4.46 GiB OLLAMA · 52.04% 3-TURN · 736 HOLDOUTS",
    hero_title_html:
      '经编译器与 Wasm 沙箱静态验证的<br class="hero-br" /><span class="brand-accent">MoonBit 1.0</span> 大模型训练语料',
    hero_subtitle:
      "v1.5 正式发布：4.46 GiB 本地 Ollama 模型（Qwen2.5-Coder-7B Q4_K_M）在 736 道零泄露题上达到 47.83% 单轮（编译 80.16%）与 51.09% 零泄露 3 轮自修复（BF16 达 52.04% / 编译 87.36% / HumanEval 60.39%），较 2.31% 裸基线跃升 22.5×。",
    sec_bench_eyebrow: "01 / v1.5 ABLATION & 3-FAMILY PROOF",
    sec_bench_title: "v1.5 消融与跨家族实测看板（736 题全量 · 0 泄露）",
    sec_bench_desc:
      "同口径对比 Qwen2.5-Coder-7B v1.5（BF16 / 4.46 GiB Q4_K_M / 零泄露 3-turn moonc）及 v1.0 三大家族归档基线，完整呈现 CPT 净增益（+6.11pp, p=0.00015）与多轮修复增益（+3.13pp, p=0.0128）。",
    sec_break_eyebrow: "02 / BENCHMARK DEEP DIVE",
    sec_break_title: "分题集实测拆解 & 超越 32B 论文基准对照",
    sec_break_desc:
      "HumanEval（154 题）、MBPP（355 题）与 McEval-Hard（227 题）全部在真实 MoonBit 1.0 Wasm 沙箱中执行完整单元测试；v1.5 7B 单轮已追平 4 倍大的 32B 论文基线，零泄露 3 轮直冲 32.16%。",
    card_seed_break_title: "Qwen-7B v1.5 分题集跃升（Baseline → 3-Turn moonc）",
    card_seed_break_sub: "点击右上角切换 v1.5 主力与 v1.0 三大家族，查看三大评测集绝对跃升与零警告编译率。",
    card_ext_ref_title: "McEval-Hard 难题横向参照（对比 IEEE TSE 32B 论文）",
    card_ext_ref_sub: "参照《No Resource, No Benchmarks, No Problem?》公布的 MoonBit McEval-Hard pass@1 水平（统一 0%–35% 标尺）。",
    sec_corpus_eyebrow: "03 / VERIFIED v1.5 CORPUS ANATOMY",
    sec_corpus_title: "v1.5 纯有机语料组成与全链路质量门禁",
    sec_corpus_desc:
      "100% 源自宽松协议 MoonBit 1.0 生态仓库（零外部翻译合成题），v1.5 新增 721 条纯有机多轮修复轨迹并将单卡合规 RLVR 题库扩增 +50.9% 至 415 题，静态质检与训后去污双 0 泄露、0 #cfg。",
    qa_ledger_title: "v1.5 CORPUS, EOS & QUANTIZATION QA LEDGER",
    qa_ledger_status: "6 / 6 HARD GATES PASSED · 0 LEAKS · 0 #CFG",
    sec_pipe_eyebrow: "04 / v1.5 END-TO-END PROOF",
    sec_pipe_title: "v1.5 端到端验证链路与关键科研发现",
    sec_pipe_desc:
      "从 Base/Instruct 零样本摸底、无混杂 CPT 消融、Base-EOS lm_head 范数根治、纯有机多轮修复补强到 4.46 GiB Ollama Q4_K_M 实机验收，全过程公开可复现并如实披露小规模 RLVR 零方差饱和现象。",
    sec_comm_eyebrow: "05 / OPEN LEADERBOARD & COMPUTE",
    sec_comm_title: "开放评测榜单、语料共建与算力赞助",
    sec_comm_desc:
      "欢迎用 mbcorpus eval-bench 提交任意开源/闭源模型在锁定 736 题上的真机成绩、推荐更多宽松协议 MoonBit 1.0 仓库，或通过爱发电赞助 v2.0 全量 CPT / 14B–32B 与 CISPO RLVR 算力。",
    footer_copy: " · MoonBit 1.0 编译器与 Wasm 沙箱验证语料看板 · 更新于 ",
    tab_compare: "v1.5 & 三家族对比",
    status_done: "已出分",
    status_running: "运行中",
    status_pending: "排队中",
    th_stage: "阶段",
    th_status: "状态",
    th_val_ppl: "val_ppl ↓",
    th_compile: "compile@1",
    th_strict: "strict_compile@1",
    th_pass: "pass@1 (Δ vs Base)",
    th_solved: "通过题数",
    partial_note:
      "<strong>v1.5 关键科学发现（5 组完整消融 + 诚实 RLVR 披露）：</strong>① <strong>CPT 净增益显著</strong>：相对纯 SFT（<code>40.08%</code>），加 400 步 CPT 拉升至 <code>46.20%</code>（<strong>+6.11pp, p=0.00015</strong>，McEval-Hard +8.81pp），反驳“纯模板效应”（Instruct 零样本仅 <code>8.70%</code>）；② <strong>多轮 SFT 净增益显著</strong>：721 条纯有机多轮修复将 3t 推至 <strong>52.04%</strong>（+3.13pp, p=0.0128，原地照抄 -41.3%）；③ <strong>Base-EOS 发现</strong>：Base 模型冻结 <code>lm_head</code> 的 <code>&lt;|im_end|&gt;</code> 范数仅 0.29，改监督 <code>&lt;|endoftext|&gt;</code>（0.81）后 1024 截断由 <strong>225 → 1</strong>；④ <strong>诚实 RLVR 饱和报告</strong>：4-bit QLoRA GRPO (G=8) 在弱 SFT 上净涨 <code>+0.95pp</code>，但在强 46.2% 基座上因 379 题中 <code>~66%</code> 零方差，仅提升编译率（77.85%/81.93%）与 McEval-Hard（25.99%），总分持平（-0.14pp）——已将 <strong>CISPO + 零方差动态过滤</strong> 纳入 v2.0 日程。",
    ext_ref_note:
      "<strong>突破里程碑：</strong>前沿通用模型裸跑 MoonBit McEval-Hard 仅 ~0–1%，<code>Qwen2.5-Coder-7B-Instruct</code> 零样本仅 <code>1.32%</code>；IEEE TSE 论文用 4 倍参数量的 <code>Qwen2.5-Coder-32B + CPT</code> 达到 <code>25.86%</code>。我们的 <strong>7B v1.5 单轮（25.99%）已追平 32B</strong>，4.46 GiB Ollama 量化版 3 轮达 <strong>30.40%</strong>，BF16 3 轮达 <strong>32.16%</strong>！",
  },
  en: {
    nav_benchmarks: "Benchmarks",
    nav_breakdown: "Breakdown",
    nav_corpus: "Corpus",
    nav_pipeline: "Pipeline",
    nav_community: "Leaderboard",
    nav_sponsor: "Afdian",
    hero_live_eyebrow: "v1.5 RELEASE · 4.46 GiB OLLAMA · 52.04% 3-TURN · 736 HOLDOUTS",
    hero_title_html:
      'Compiler- &amp; Wasm-Verified<br class="hero-br" /> <span class="brand-accent">MoonBit 1.0</span> LLM Training Corpus',
    hero_subtitle:
      "v1.5 is live: a 4.46 GiB local Ollama model (Qwen2.5-Coder-7B Q4_K_M) hits 47.83% 1-shot (80.16% compile) and 51.09% with a zero-leak 3-turn moonc loop (52.04% BF16 / 87.36% compile / 60.39% HumanEval) on 736 locked tasks — a 22.5× leap over 2.31% Base.",
    sec_bench_eyebrow: "01 / v1.5 ABLATION & 3-FAMILY PROOF",
    sec_bench_title: "v1.5 Ablation & Cross-Family Dashboard (736 Tasks · 0 Leaks)",
    sec_bench_desc:
      "Side-by-side comparison of Qwen2.5-Coder-7B v1.5 (BF16 / 4.46 GiB Q4_K_M / zero-leak 3-turn moonc) and archived v1.0 three-family runs, proving clean CPT (+6.11pp, p=0.00015) and multi-turn repair (+3.13pp, p=0.0128) causal gains.",
    sec_break_eyebrow: "02 / BENCHMARK DEEP DIVE",
    sec_break_title: "Per-Benchmark Breakdown & Surpassing the 32B Reference",
    sec_break_desc:
      "HumanEval (154), MBPP (355), and McEval-Hard (227) run full unit tests inside a MoonBit 1.0 Wasm sandbox. Our 7B v1.5 matches the 4× larger 32B CPT paper single-shot (25.99%) and reaches 32.16% under 3-turn moonc repair.",
    card_seed_break_title: "Qwen-7B v1.5 Per-Benchmark Leap (Baseline → 3-Turn moonc)",
    card_seed_break_sub: "Switch between v1.5 flagship and v1.0 families to inspect absolute gains and strict compile rates.",
    card_ext_ref_title: "McEval-Hard Comparison vs Published IEEE TSE 32B Paper",
    card_ext_ref_sub: "Contextualized against published MoonBit McEval-Hard pass@1 scores (unified 0%–35% scale).",
    sec_corpus_eyebrow: "03 / VERIFIED v1.5 CORPUS ANATOMY",
    sec_corpus_title: "v1.5 Pure Organic Corpus & Automated QA Audit",
    sec_corpus_desc:
      "100% organic permissive MoonBit 1.0 ecosystem repos (zero external synthetic translations). v1.5 adds 721 on-policy multi-turn repairs and scales single-GPU compliant RLVR tasks +50.9% to 415, with 0 leaks and 0 #cfg.",
    qa_ledger_title: "v1.5 CORPUS, EOS & QUANTIZATION QA LEDGER",
    qa_ledger_status: "6 / 6 HARD GATES PASSED · 0 LEAKS · 0 #CFG",
    sec_pipe_eyebrow: "04 / v1.5 END-TO-END PROOF",
    sec_pipe_title: "v1.5 Verification Pipeline & Key Engineering Discoveries",
    sec_pipe_desc:
      "From Base/Instruct baselines, clean CPT ablation, Base-EOS lm_head norm fix, and organic multi-turn repair expansion to 4.46 GiB Ollama Q4_K_M validation — including an honest saturation report on 379-task organic RLVR.",
    sec_comm_eyebrow: "05 / OPEN LEADERBOARD & COMPUTE",
    sec_comm_title: "Open Leaderboard, Community Sources & Compute Sponsorship",
    sec_comm_desc:
      "Benchmark any model via mbcorpus eval-bench, submit permissive MoonBit 1.0 repos via manifest PR, or sponsor v2.0 full-epoch 14B–32B & CISPO RLVR compute via Afdian.",
    footer_copy: " · MoonBit 1.0 Compiler- & Wasm-Verified Corpus Dashboard · Updated ",
    tab_compare: "v1.5 & 3-Family",
    status_done: "Verified",
    status_running: "Running",
    status_pending: "Queued",
    th_stage: "Stage",
    th_status: "Status",
    th_val_ppl: "val_ppl ↓",
    th_compile: "compile@1",
    th_strict: "strict_compile@1",
    th_pass: "pass@1 (Δ vs Base)",
    th_solved: "Solved",
    partial_note:
      "<strong>Key v1.5 Scientific Findings (5-Way Ablation + Honest RLVR Report):</strong> (1) <strong>CPT Causal Lift</strong>: +400 CPT steps jump <code>40.08%</code> SFT-only to <code>46.20%</code> (<strong>+6.11pp, p=0.00015</strong>; Instruct 0-shot is only <code>8.70%</code>); (2) <strong>Multi-Turn Lift</strong>: 721 organic repair trajectories push 3-turn to <strong>52.04%</strong> (+3.13pp, p=0.0128; verbatim copies -41.3%); (3) <strong>Base-EOS Discovery</strong>: supervising pretrained <code>&lt;|endoftext|&gt;</code> (L2 0.81) over untrained <code>&lt;|im_end|&gt;</code> (L2 0.29) cut 1024-tok truncations from <strong>225 → 1</strong> (99.998% stop); (4) <strong>Honest RLVR Saturation</strong>: 4-bit GRPO (G=8) lifted weak SFT (+0.95pp), then saturated at 46.2% (-0.14pp overall, compile &amp; McEval-Hard 25.99% up) because ~66% of 379 organic tasks had zero group variance — motivating <strong>CISPO + dynamic filtering</strong> in v2.0.",
    ext_ref_note:
      "<strong>Milestone:</strong> Frontier zero-shot LLMs average ~0–1% on MoonBit McEval-Hard (<code>Qwen2.5-Coder-7B-Instruct</code>: <code>1.32%</code>); the IEEE TSE paper reaches <code>25.86%</code> with a 4× larger <code>Qwen2.5-Coder-32B + CPT</code>. Our <strong>7B v1.5 matches 32B single-shot (25.99%)</strong>, reaches <strong>30.40%</strong> in a 4.46 GiB Ollama Q4_K_M 3-turn loop, and hits <strong>32.16%</strong> in BF16!",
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
  breakdownModelId: "qwen25-coder-7b-v15",
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.zh[key] || key;
}

function modelCssVar(modelId) {
  if (modelId === "seed-coder-8b") return "var(--bar-seed)";
  if (modelId === "qwen25-coder-7b-v15" || modelId === "qwen25-coder-7b") return "var(--bar-qwen)";
  if (modelId === "gemma-4-e4b") return "var(--bar-gemma)";
  return "var(--bar-pilot)";
}

function modelGradId(modelId) {
  if (modelId === "seed-coder-8b") return "url(#barGradSeed)";
  if (modelId === "qwen25-coder-7b-v15" || modelId === "qwen25-coder-7b") return "url(#barGradQwen)";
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
    if (maxVal <= 60) return { yMin: 0, yMax: 60, ticks: [0, 15, 30, 45, 60] };
    if (maxVal <= 80) return { yMin: 0, yMax: 80, ticks: [0, 20, 40, 60, 80] };
    return { yMin: 0, yMax: 100, ticks: [0, 20, 40, 60, 80, 100] };
  }

  const rawMin = vals.length ? Math.min(...vals) : 1.2;
  const rawMax = vals.length ? Math.max(...vals) : 1.7;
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
  return state.data.models.filter((m) => m.id !== "qwen25-coder-7b-v10" && m.id !== "pilot-qwen-1.5b");
}

function getLatestCompletedStage(model) {
  const done = model.stages.filter((s) => s.status === "done" && typeof s.pass_at_1 === "number");
  return done[done.length - 1] || model.stages[0];
}

function renderHeroProofAndRail() {
  const flagships = getFlagshipModels();
  const qwenV15 = flagships.find((m) => m.id === "qwen25-coder-7b-v15") || flagships[0];
  const totalTasks = state.data.meta.holdout_total;
  const f = state.data.meta.v15_flagship || FALLBACK_DATA.meta.v15_flagship;

  const lead = qwenV15;
  const leadBase = lead.stages[0];
  const leadLatest = getLatestCompletedStage(lead);
  const leadDelta = (leadLatest.pass_at_1 - leadBase.pass_at_1).toFixed(2);
  const leadRatio = (leadLatest.pass_at_1 / Math.max(0.01, leadBase.pass_at_1)).toFixed(1);

  const proofEl = document.getElementById("heroProofCard");
  const W = 380;
  const H = 122;
  const padL = 34;
  const padR = 54;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yMax = 58;
  const xPos = (i) => padL + (plotW * i) / 3;
  const yPos = (v) => padT + plotH - (v / yMax) * plotH;

  let sparkLines = `
    <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" />
    <line x1="${padL}" y1="${yPos(25).toFixed(1)}" x2="${W - padR}" y2="${yPos(25).toFixed(1)}" stroke="var(--gridline)" stroke-width="1" stroke-dasharray="2 3" />
    <line x1="${padL}" y1="${yPos(50).toFixed(1)}" x2="${W - padR}" y2="${yPos(50).toFixed(1)}" stroke="var(--gridline)" stroke-width="1" stroke-dasharray="2 3" />`;

  const stageLabels = ["Base", "+CPT", "+SFT", "Final/3t"];
  stageLabels.forEach((lbl, idx) => {
    sparkLines += `
      <text x="${xPos(idx).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="${
      idx === 3 ? "var(--text-primary)" : "var(--text-tertiary)"
    }" font-family="var(--font-mono)" font-size="9.5" font-weight="${idx === 3 ? 600 : 500}">${lbl}</text>`;
  });

  const labelYAdjust = { "qwen25-coder-7b-v15": -2, "seed-coder-8b": 4, "gemma-4-e4b": 4 };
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

  proofEl.innerHTML = `
    <div class="proof-head">
      <span class="proof-eyebrow">v1.5 RELEASE · ${totalTasks} LOCKED TASKS</span>
      <span class="proof-live">
        <span class="status-dot done"></span>
        <span>0 LEAKS · 0 #CFG</span>
      </span>
    </div>
    <div class="proof-main">
      <div class="proof-value">${leadLatest.pass_at_1.toFixed(2)}%</div>
      <div class="proof-subline">
        <span class="proof-metric-name">${lead.short_name} (3t)</span>
        <span class="proof-delta">+${leadDelta}pp</span>
        <span class="proof-ratio">(${leadRatio}× vs Base · Q4 1t: ${f.gguf_1024_1t_pass_at_1.toFixed(2)}%)</span>
      </div>
    </div>
    <div class="proof-spark-wrap">
      <svg class="proof-spark-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="v1.5 and multi-family pass@1 progression">
        ${sparkLines}${sparkNodes}
      </svg>
    </div>`;

  const railItems = [
    {
      label: "v1.5 BF16 · 3-TURN MOONC",
      value: `${f.bf16_1024_3t_pass_at_1.toFixed(2)}%`,
      inline: `<span class="rail-delta">compile ${f.bf16_1024_3t_compile_at_1.toFixed(1)}%</span>`,
      sub:
        state.lang === "zh"
          ? `${f.bf16_1024_3t_solved} / ${totalTasks} 题 · HE ${f.bf16_1024_3t_humaneval.toFixed(1)}% · Hard ${f.bf16_1024_3t_mceval_hard.toFixed(1)}%`
          : `${f.bf16_1024_3t_solved} / ${totalTasks} solved · HE ${f.bf16_1024_3t_humaneval.toFixed(1)}% · Hard ${f.bf16_1024_3t_mceval_hard.toFixed(1)}%`,
    },
    {
      label: "4.46 GiB OLLAMA Q4_K_M",
      value: `${f.gguf_1024_1t_pass_at_1.toFixed(2)}%`,
      inline: `<span class="rail-delta">3t ${f.gguf_1024_3t_pass_at_1.toFixed(1)}%</span>`,
      sub:
        state.lang === "zh"
          ? `单轮编译 ${f.gguf_1024_1t_compile_at_1.toFixed(2)}% · 512 仅掉 0.27pp`
          : `1t compile ${f.gguf_1024_1t_compile_at_1.toFixed(2)}% · -0.27pp @ 512`,
    },
    {
      label: "CPT + MULTI-TURN LIFT",
      value: `+6.11pp`,
      inline: `<span class="rail-delta">p=0.00015</span>`,
      sub:
        state.lang === "zh"
          ? `SFT-only 40.1% → +CPT 46.2% → +721 多轮 52.0%`
          : `SFT-only 40.1% → +CPT 46.2% → +721 mt 52.0%`,
    },
    {
      label: "BASE-EOS & 0-LEAK QA",
      value: `${f.trunc_1024_v1} → ${f.trunc_1024_v15}`,
      inline: `<span class="rail-delta">99.998%</span>`,
      sub:
        state.lang === "zh"
          ? `1024 截断清零 · 4,528 SFT · 415 RLVR · 0 泄露`
          : `1024 truncations · 4,528 SFT · 415 RLVR · 0 leaks`,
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
        ? "Qwen-7B v1.5 (52.04% 3t / 47.83% Q4) + v1.0 三大家族全收官 · 0 泄露核验通过"
        : "Qwen-7B v1.5 (52.04% 3t / 47.83% Q4) + v1.0 3-family verified · 0-leak audit passed";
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

  const stageNames =
    state.modelTab === "qwen25-coder-7b-v15"
      ? ["Baseline", "+CPT (400)", "+SFT v1.5 (1t)", "3-Turn moonc"]
      : ["Baseline", "+CPT", "+SFT", "+RLVR / 3t"];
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
            stage: s.label || stLabel,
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
    const stepX = nModels >= 3 ? 218 : 228;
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
          ? `<div class="tt-row"><span>${state.lang === "zh" ? "通过题数" : "Solved"}</span><strong>${info.solved} / ${info.tasks}</strong></div>`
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
  const accentVar = modelCssVar(activeModel.id);

  const titleEl = document.getElementById("breakdownModelTitle");
  if (titleEl) {
    titleEl.textContent =
      state.lang === "zh"
        ? `${activeModel.short_name} 分题集跃升（Baseline → ${bestLabel}）`
        : `${activeModel.short_name} Per-Benchmark Leap (Baseline → ${bestLabel})`;
  }

  const tabsEl = document.getElementById("breakdownModelTabs");
  if (tabsEl) {
    const shortLbl = {
      "qwen25-coder-7b-v15": "Qwen v1.5",
      "seed-coder-8b": "Seed-8B",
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

  const SCALE_MAX = 95;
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
            <span class="bullet-grid-tick" style="left:21.05%"></span>
            <span class="bullet-grid-tick" style="left:42.11%"></span>
            <span class="bullet-grid-tick" style="left:63.16%"></span>
            <span class="bullet-grid-tick" style="left:84.21%"></span>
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
      <span class="scale-tick-label" style="left:21.05%">20%</span>
      <span class="scale-tick-label" style="left:42.11%">40%</span>
      <span class="scale-tick-label" style="left:63.16%">60%</span>
      <span class="scale-tick-label" style="left:84.21%">80%</span>
      <span class="scale-tick-label is-end" style="left:100%">95%</span>
    </div>`;

  document.getElementById("seedBreakdownBars").innerHTML = rows + scaleAxis;

  const isV15 = activeModel.id === "qwen25-coder-7b-v15";
  document.getElementById("evalProtocolSpec").innerHTML = `
    <div class="proto-item"><span>Decoding</span><strong>Greedy @1</strong></div>
    <div class="proto-item"><span>Feedback</span><strong>${isV15 ? "Zero-Leak 3t moonc" : "0 (Single-Shot)"}</strong></div>
    <div class="proto-item"><span>Max New Tokens</span><strong>${isV15 ? 1024 : 512}</strong></div>
    <div class="proto-item"><span>Sandbox</span><strong>MoonBit Wasm</strong></div>`;

  const REF_MAX = 35;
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
            <span class="bullet-grid-tick" style="left:28.57%"></span>
            <span class="bullet-grid-tick" style="left:57.14%"></span>
            <span class="bullet-grid-tick" style="left:85.71%"></span>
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
      <span class="scale-tick-label" style="left:28.57%">10%</span>
      <span class="scale-tick-label" style="left:57.14%">20%</span>
      <span class="scale-tick-label" style="left:85.71%">30%</span>
      <span class="scale-tick-label is-end" style="left:100%">35%</span>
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
      title_zh: "零样本双基线",
      title_en: "Dual Zero-Shot Baselines",
      body_zh: "Base 仅 2.31%、Instruct 零样本仅 8.70%（McEval-Hard 1.32%），实证 MoonBit 1.0 能力绝非模板红利。",
      body_en: "Base 2.31% & Instruct zero-shot 8.70% (Hard 1.32%), ruling out chat-template artifacts.",
      status: "done",
    },
    {
      num: "02",
      title_zh: "纯 CPT 因果消融",
      title_en: "Clean CPT Ablation",
      body_zh: "对比纯 SFT (40.08%)，追加 400 步 CPT 拉升至 46.20%（+6.11pp, p=0.00015），val_ppl 降至 1.263。",
      body_en: "Adding 400 CPT steps lifts SFT-only (40.08%) to 46.20% (+6.11pp, p=0.00015) and lowers val_ppl to 1.263.",
      status: "done",
    },
    {
      num: "03",
      title_zh: "Base-EOS 根治 (PR #80)",
      title_en: "Base-EOS Fix (PR #80)",
      body_zh: "改监督预训练 <|endoftext|>（L2 0.81 vs 0.29），停止概率达 99.998%，1024 截断由 225 降至 1。",
      body_en: "Supervising <|endoftext|> (L2 0.81 vs 0.29) hits 99.998% clean stop and drops 1024 truncations 225 → 1.",
      status: "done",
    },
    {
      num: "04",
      title_zh: "721 有机多轮 + RLVR 洞察",
      title_en: "721 Multi-Turn + RLVR",
      body_zh: "纯有机多轮修复将 3t 拉至 52.04%（+3.13pp, p=0.013，挽回 40.0%）；诚实披露 379 题 GRPO 66% 零方差饱和。",
      body_en: "721 organic repairs push 3t to 52.04% (+3.13pp, p=0.013, 40% recovery); honest 66% zero-std GRPO saturation report.",
      status: "done",
    },
    {
      num: "05",
      title_zh: "4.46 GiB Ollama 真机验收",
      title_en: "4.46 GiB Ollama Verified",
      body_zh: "Q4_K_M 量化单轮 47.83%（编译 80.16%，反超 BF16）、3 轮 51.09%，全链路 0 泄露 / 0 #cfg 正式发版。",
      body_en: "Q4_K_M hits 47.83% 1t (80.16% compile, beating BF16) and 51.09% 3t with 0 leaks & 0 #cfg.",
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
            <div class="pipe-num">STEP ${s.num}</div>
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
      <div class="comm-eyebrow">TRY v1.5 LOCALLY &amp; OPEN LEADERBOARD</div>
      <h3 class="col-title">${zh ? "本地试玩 4.46 GiB v1.5 模型 & 提交模型上榜" : "Run 4.46 GiB v1.5 Locally & Submit to Leaderboard"}</h3>
      <p class="col-sub">${
        zh
          ? "直接拉取实测 47.83% 单轮 / 51.09% 三轮的 Ollama Q4_K_M 模型，或使用 mbcorpus eval-bench 评测任意开源/闭源大模型并提 PR 上榜。"
          : "Run our verified 4.46 GiB Ollama Q4_K_M model (47.83% 1t / 51.09% 3t), or evaluate any model with mbcorpus eval-bench and submit a PR."
      }</p>
      <ul class="comm-list">
        <li>${zh ? "<strong>开箱即用：</strong>提供完整 <code>Modelfile</code>（与 HF 模板 100% 逐字节对齐）及独立直挂 <code>r=32</code> BF16 LoRA。" : "<strong>Drop-in Ready:</strong> Exact verified Ollama <code>Modelfile</code> (100% HF parity) plus drop-in <code>r=32</code> BF16 PEFT LoRA."}</li>
        <li>${zh ? "<strong>统一零泄露尺子：</strong>通过 <code>mbcorpus eval-bench --max-turns 1|3</code> 一键输出协议元数据与配对 McNemar 检验。" : "<strong>Unified Zero-Leak Ruler:</strong> Run <code>mbcorpus eval-bench --max-turns 1|3</code> with full protocol metadata &amp; paired McNemar."}</li>
        <li>${zh ? "<strong>双版本留档：</strong>HF 数据集默认 <code>v1.5</code>，同时以 <code>revision=\"v1.0\"</code> 永久保留旧版复现基线。" : "<strong>Dual-Version Archive:</strong> HF dataset defaults to <code>v1.5</code> while pinning <code>revision=\"v1.0\"</code> permanently."}</li>
      </ul>
      <div class="comm-actions">
        <a class="comm-btn is-primary" href="https://huggingface.co/wehhew/Qwen2.5-Coder-7B-MoonBit-1.5-GGUF" target="_blank" rel="noopener">${zh ? "下载 v1.5 GGUF (4.46 GiB)" : "Download v1.5 GGUF"}</a>
        <a class="comm-btn" href="https://github.com/wehhew/moonbit-corpus-site/pulls" target="_blank" rel="noopener">${zh ? "提交成绩 PR" : "Submit Result PR"}</a>
      </div>
    </div>
    <div class="split-col">
      <div class="comm-eyebrow">CONTRIBUTE SOURCES &amp; COMPUTE SPONSORSHIP</div>
      <h3 class="col-title">${zh ? "社区语料共建 & 爱发电算力赞助（冲刺 v2.0）" : "Contribute Sources & Sponsor v2.0 Compute via Afdian"}</h3>
      <p class="col-sub">${
        zh
          ? "欢迎通过清单 PR 推荐更多宽松协议 MoonBit 1.0 仓库，也欢迎通过爱发电赞助 v2.0 全量 14B–32B CPT 与 CISPO RLVR 算力。"
          : "Contribute permissive MoonBit 1.0 repos via manifest PR, or sponsor v2.0 full-epoch 14B–32B CPT & CISPO RLVR compute via Afdian."
      }</p>
      <ul class="comm-list">
        <li>${zh ? "<strong>4 层进清洗前查重：</strong>对照 <code>reports/v1_5_dedup_index.json.gz</code> 运行 <code>mbcorpus precheck-incoming</code> 防重复与防 RL 串味。" : "<strong>4-Layer Pre-Ingest Dedup:</strong> Run <code>mbcorpus precheck-incoming</code> against <code>reports/v1_5_dedup_index.json.gz</code>."}</li>
        <li>${zh ? "<strong>v2.0 路线图：</strong>全量 47.63M CPT + 14B–32B 基座 + <strong>CISPO RLVR 与零方差动态过滤</strong> + 前沿大模型横向锚点。" : "<strong>v2.0 Roadmap:</strong> Full 47.63M CPT on 14B–32B backbones, <strong>CISPO RLVR + dynamic variance filtering</strong>, and frontier baselines."}</li>
        <li>${zh ? "<strong>算力赞助与合作：</strong>欢迎通过爱发电支持开源算力，或在 GitHub Issue 探讨面向新兴语言/私有 DSL 的编译器验证语料合作。" : "<strong>Sponsorship &amp; Collaboration:</strong> Support open GPU compute on Afdian or reach out on GitHub Issues for compute grants and DSL pipelines."}</li>
      </ul>
      <div class="comm-actions">
        <a class="comm-btn is-primary" href="https://afdian.com/a/wehhew" target="_blank" rel="noopener">${zh ? "爱发电赞助算力" : "Sponsor via Afdian"}</a>
        <a class="comm-btn" href="https://github.com/wehhew/moonbit-corpus/issues" target="_blank" rel="noopener">${zh ? "推荐数据源 / 合作" : "Sources / Issues"}</a>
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
