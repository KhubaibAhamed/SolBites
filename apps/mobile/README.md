# apps/mobile (React Native)

Shared React Native codebase for Users, Chefs, and Riders.

Scaffolded: `RootNavigator` (bottom tabs: Order Food / Cook & Sell, each with its own
native stack) + placeholder screens mirroring `apps/web`'s pages. Screens are stubs —
real implementation reuses `lib/api` hooks and `lib/store` from web where the logic
is framework-agnostic.
