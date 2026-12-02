# test/lockfile-sync.test.ts

- Manifest · type · L4-L7 — type Manifest = { dependencies?: Record<string, string>; devDependencies?: Record<string, string>; };
- Lockfile · type · L9-L23 — type Lockfile = { packages?: { ''?: { dependencies?: Record<string, string>; devDependencies?: Record<string, string>; }; [key: string]: | { version?: string; dependencies?: Record<string, string>; devDependencies?: Record<string, string>; } | undefined; }; };
- loadJson · function · L25-L27 — function loadJson<T>(path: string): T
- trailingVersion · function · L30-L34 — function trailingVersion(spec: string): string | undefined
