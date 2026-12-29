# 3D WebGL2 (Three.js) Viewer & UX/UI Standard

Standard for interactive 3D HTML viewers of raw materials, packaging, pallets, and equipment. Pair with `threejs-skills` (`fundamentals`, `geometry`, `materials`, `textures`, `lighting`, `labels`, `interaction`, `animation`) for implementation details.

## 1. Engine & Packaging Standard

- **Engine:** Always use **Three.js (WebGL2)** — never require WebGPU for shared `.html` viewers (WebGPU fails on `file://`, mobile, and older corporate machines).
- **Offline single file:** Bundle Three.js + controls into a single self-contained `.html` (no runtime CDN dependencies) so recipients can double-click and open offline anywhere.
- **Performance ceiling:** Keep per-object geometry smooth yet lean (~1,500–2,500 triangles per bag), use `shadow.mapSize = 1024`, and avoid heavy multi-pass `transmission` on large transparent sleeves so it runs smoothly at 60 FPS on laptops without discrete GPUs.

## 2. Visual Realism & Lighting Craft

- **Studio IBL lighting:** Use `RoomEnvironment` + `PMREMGenerator` (`scene.environmentIntensity = 0.6`), `ACESFilmicToneMapping`, bright clean studio background (`#F3F5F7`), and seamless `ShadowMaterial` ground catcher.
- **Crisp shadows without acne:** Use `THREE.PCFShadowMap` (not deprecated `PCFSoftShadowMap`), tight shadow frustum, `shadow.normalBias = 0.02`, `shadow.bias = -0.0001`, `shadow.radius = 2.8`.
- **Color space rule:** Always set `texture.colorSpace = THREE.SRGBColorSpace` on albedo/color canvas textures; keep bump/roughness maps linear.
- **Organic geometry (no boxy sacks):**
  - Sculpt soft goods (Kraft sacks, PE pillow bags) from rounded superellipsoid/pillow deformation with plump center, rounded shoulders, pinched ends, flat-bottom weight settle, and subtle surface ripples.
  - Sculpt stretch-wrap film as an **open-top, rounded-corner tensioned sleeve** with subtle horizontal band waves — never a sharp 90° glass box.
- **Grounding:** Every pallet/base must rest flush at `y = 0` with visible ground contact shadow (never floating).

## 3. Frameless UX/UI Standard

- **Canvas ≥ 80% of viewport:** The 3D model is the hero. Float only minimal translucent controls — no dark gamer dashboards or nested boxed panels.
- **Top-left:** Plain title + 1-line spec summary + short interaction hint (no outer box).
- **Top-right:** Single slim **collapsible** panel (`width: ~230px`) with at most 4–5 real controls in plain Thai:
  1. Model / comparison switcher (e.g. `แบบ A` · `แบบ B` · `เทียบคู่`).
  2. Primary exploration sliders (e.g. `จำนวนชั้นที่แสดง`, `แยกชั้นดูลาย (Explode)`).
  3. 2–3 essential toggles (`แสดงฟิล์มยืดรัด`, `แสดงป้ายขนาด`).
- **Bottom-center:** Floating camera pill (`มุมเฉียง 3D` · `มุมบน` · `มุมหน้า` · `มุมข้าง`) with smooth eased camera transitions (`easeOutCubic`).
- **Click-to-inspect:** Use `THREE.Raycaster` so clicking any bag/part highlights it and displays a compact bottom toast (layer, direction, weight/spec).

## 4. Explode vs. Section Cut Rule

- **Stacked or assembled objects (pallets, sacks, multi-part assemblies):** Include a smooth **Explode slider (`0%–100%`, default `0%`)** + layer slider. Do **not** add a section cut plane (it slices bags awkwardly).
- **Enclosed hollow equipment (melting tanks, hoppers, silos, closed drums):** Include a **Section Cut (ตัดผ่า)** or **X-Ray translucent shell** toggle to inspect internal fill levels or agitators.

## 5. Mandatory 3D Verification

Before delivering, open the `.html` in headless Chromium (Playwright), capture key views (iso, top, compare, exploded), and verify:
- `Console errors = 0` and `Page errors = 0`.
- Physical height/dimension labels always reflect true physical dimensions (never include visual explode gaps in the displayed height number).
- Objects touch the floor cleanly and labels do not cover the focal object.
