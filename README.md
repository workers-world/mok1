# mok1

**worker-actions 冒烟靶 + SDK 黄金案例宿主**

最小 hello-world Worker：`GET /health` → `{ "ok": true, "worker": "mok1" }`。

- **冒烟**：验证 [worker-actions](https://github.com/workers-world/worker-actions) Release PR 全链路（含 [`planning-release`](.github/workflows/planning-release.yml) → reusable `planning-release.yml`）
- **黄金案例**：[`test/golden/`](test/golden/) 按业务 Worker 存放 SDK 消费契约测试；`framework_sdk_worker` publish 后自动触发 [`golden-verify`](.github/workflows/golden-verify.yml)
- **BOR1 探针**（实调用，非 CI）：`POST /internal/v1/browser-cases/{markdown-example|markdown-hn|pdf-html|screenshot-example}`，Bearer `RULES_ADMIN_TOKEN`；经 `SVC_BROWSER_RUN` 调 browser-run，**不绑** `[browser]`；TOKEN 用 Worker 级 `secret put`（公开仓不写 Secrets Store，见 [docs/previews.md](docs/previews.md)）

## 本地

```bash
npm ci
npm run check
npm test              # health + golden
npm run test:golden   # 仅黄金案例
npm run dev           # cf dev
```

Wrangler → `cf` 试点与 **Builds 门户脚本**（`deploy:remote` / `preview:remote`）见 [docs/cf-migrate-mok1.md](docs/cf-migrate-mok1.md)。

## Eval harness

`test/eval/run-wave1-matrix.test.ts` 用 SDK `runEvalMatrix` 跑 3 条投资链 + 2 条 sch1 修单 fixture。需 `framework_sdk_worker` ≥ 0.4.78（含 `evaluation/harness`）；旧 pin 上该用例 skip。

## 黄金案例

见 [`test/golden/README.md`](test/golden/README.md)。新增案例：在对应 Worker 子目录加 `*.test.ts` 并登记 `manifest.yaml`。

## CI 前置（Org）

- Secret `GHA_TOKEN`（PAT，`repo` + `read:packages`）
- Variable `GHA_RUNNER`（自托管 runner 标签，可选）
- Variable `QODANA_ENABLED=true`（启用 Qodana job）

## Worker Previews（Agent 非生产验证）

见 [docs/previews.md](docs/previews.md)。Builds 生产 **`npm run deploy:remote`**（或 alias **`deploy:cf`**）；Preview **`npm run preview:remote`**。

## 分支

开发轨：`dev_00_02_00` → Release PR → `master`。
