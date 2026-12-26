/**
 * Eval harness 宿主：3 条投资链 + 2 条 sch1 修单 fixture。
 * SDK 未发布 evaluation/harness 时跳过（mok1 CI pin 仍是已发布包）。
 */
import { describe, expect, it } from 'vitest';

/** Avoid Vite resolving subpath exports at transform time (see package exports pin). */
const dynamicImport = new Function('specifier', 'return import(specifier)') as (
    specifier: string,
) => Promise<unknown>;

async function loadHarness() {
    try {
        const harness = await dynamicImport(
            'framework_sdk_worker/evaluation/harness',
        );
        const suite = await dynamicImport(
            'framework_sdk_worker/evaluation/wave1-suite',
        );
        return { harness, suite };
    } catch {
        return null;
    }
}

describe('mok1 eval wave1 matrix', () => {
    it('runs invest + sch1 fixtures and matches expectPass', async (ctx) => {
        const loaded = await loadHarness();
        if (!loaded) {
            ctx.skip();
            return;
        }
        const { runEvalMatrix } = loaded.harness;
        const { WAVE1_EVAL_TASKS, gradeWave1Task } = loaded.suite;
        const matrix = await runEvalMatrix({
            tasks: WAVE1_EVAL_TASKS,
            trials: 2,
            grader: (input) => gradeWave1Task(input),
        });
        expect(matrix.rows.length).toBeGreaterThanOrEqual(5);
        for (const row of matrix.rows) {
            expect(row.matchedAll, row.taskId).toBe(true);
        }
        const invest = matrix.rows.filter(
            (r) => r.taskId.startsWith('invest.') || r.taskId.startsWith('desk.'),
        );
        const sch1 = matrix.rows.filter((r) => r.taskId.startsWith('sch1.'));
        expect(invest.length).toBeGreaterThanOrEqual(3);
        expect(sch1.length).toBeGreaterThanOrEqual(2);
    });
});
