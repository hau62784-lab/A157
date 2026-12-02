# AutoPick Pro v6.6.12 — Build 157 (Metadata update + offline Response Editor demo)

Base: Build 156. Build 157 only updates release metadata and adds an isolated offline Response Editor demo in `demo/`. No runtime response override is implemented. Base of Build 156: Build 155 Smart Cluster V2. See `BUILD156-VALIDATION.txt` and `BUILD156-CHANGELOG.md` for scope, regression tests and release limitations.

**Release candidate; not verified on an iPhone or a live authorized backend.** The Single list shows unique member IDs including server group members. Manual selections in Single, including eligible server group members, use the existing Batch engine. Assignment offers Batch for any non-empty valid selection. Backend support and permission for partial group acceptance are not verified; the server remains authoritative. No request endpoint or Frida hook was added. Unknown member values are not inferred from group totals.

## Historical Build 155 notes

# AutoPick Pro v6.6.12 — Build 155 (Smart Cluster V2)

Based on Build 154 Cluster Manual Batch. See `BUILD155-VALIDATION.txt` for validation scope.

- Rank geometrically feasible combinations by confirmed COD-zero preference, then order count, additional distance, detour and revenue. Cluster filter offers Prefer 0, Only 0 and All. Only 0 affects automatic filter matching, not existing manual action availability. Unknown COD is not treated as confirmed zero.
- Check heading changes across all units; route search preserves pickup-before-dropoff and each server unit's stop ordering. New default angle is 45 degrees; existing explicit settings remain. Keep the existing 1.35 default detour ratio and impose a 2 km absolute extra-distance limit.
- Compact composition labels: 3 đơn lẻ; Chùm 2 + 2 đơn lẻ; Chùm 3 + Chùm 2. Duration is informational only (25 km/h and 5 minutes per delivery order for handling; no traffic prediction or deadline rejection).
- Cache connector distances and headings (4096 entries maximum), pre-rank expansion plans and evaluate at most twice the configured beam width per expansion depth. Candidate and beam settings remain configurable; search is heuristic, not exhaustive.
- Existing pickup/dropoff summary, manual buttons, directions, notifications, request sending and response handling retained. No live Foody, Xcode or physical-device test performed.

## Historical Build 154 notes

# AutoPick Pro v6.6.12 — Build 154 (Direction & Cluster UI)

Based on the provided Build 153 archive. See `BUILD154-VALIDATION.txt` for validation scope.

- Eight transport directions: first pickup to final dropoff, independent of device GPS. Server uses the explicit route order when valid; if absent/invalid, uses the delivery array fallback. Cluster uses the actual optimizer sequence, separate from centroid geometry.
- Separate per-mode direction masks; disabled by default, with all eight directions preselected for new preferences. Missing/equal endpoints display an unknown heading. No order is hidden by the direction filter.
- Shared direction colors, full route addresses and COD; matched Cluster recommendations appear above the order list. Actual evaluated rejection reasons are shown where available; bounded search does not imply exhaustive rejection.
- Quick PICK button for matched recommendations uses the preexisting validated manual selection path. The existing single-flight, reservation, and response guards remain intact. No change to transport bytes, refresh cadence, startup hooks or reverse Server Batch order.
- Match and confirmed PICK notifications carry the direction when source coordinates are available. Direct ID tests and historical entries without route metadata show unknown direction.
- Endpoint direction cache is limited to 512 entries; existing UI reuse, render coalescing and thermal controls remain in place.

Source/static and mocked runtime tests only. No live Foody request or Xcode/iPhone build was performed in this environment.

## Historical Build 153 notes

# AutoPick Pro v6.6.12 — Build 153 (Performance & Stability)

Built from the supplied Build 152 source archive. See `BUILD153-VALIDATION.txt` for the exact scope and validation results.

- Server Batch Auto and manual full-group PICK reverse the original `delivery_orders` sequence; no numeric sort or extra interval. Assignment, explicit manual-ID test, Smart Cluster and MPICK retain their previous order/contract.
- Automatic dispatch decision runs before the nonempty main-list snapshot. Manual dispatch is posted before rebuilding cards. Complete order list remains available after Stop and with Auto disabled.
- Smart Cluster extracts units once per recomputation; display reservation lookup uses a local index. No change to scoring, filter rules, request guards or wire contract.
- Reuse identical order cards and replace changed cards in place where possible. Retain the original UIStackView layout rather than migrating to a virtualized table without iOS testing. Pause hidden-tab rendering and adapt UI-only coalescing to thermal state.
- Structured logging parses off the UI queue. Legacy and structured log payloads share one IPC message. Duplicate match diagnostics coalesce for five seconds. Log viewer uses a stable filtered snapshot; log disk compaction runs every 50 appended events and before load/export.
- Remove redundant 500 ms preference serialization poll; existing APFPrefs save notification, attach and START paths send preferences. Preserve existing refresh cadence, timeouts, backoff, single-flight lock and UNKNOWN recovery.
- Record Batch queue wait and handoff/checkpoint duration; sample device thermal state when native log is received. This is diagnostic telemetry, not proof that server Code 1 is caused by thermal throttling.

No live Foody requests were made in validation. The source ZIP must be built by GitHub Actions/Xcode and tested on an actual iPhone before production use.

## Historical Build 152 notes


Rebuilt specifically from the user-supplied **Build 151** source archive, including all Build 151 Frida startup handling and PICK/Batch/Cluster logic.

## Changes from the supplied Build 151

- Monitor and Settings header cards now use the **same home logo**, type sizes, 56pt icon, 13pt spacing, 14pt padding, 18pt rounded corners, diagonal gradient and source RGB colors as the original `Quản lý đơn hàng` hero.
- The original Monitor/Settings code used flat `backgroundColor` instead of a `CAGradientLayer`; the new `APFClassicHeroView` uses `CAGradientLayer` as its backing layer so its gradient ALWAYS fills the card bounds automatically and updates with system light/dark appearance.
- All app notification formats remove unnecessary blank lines. Both iOS notifications and in-app banners/details normalize repeated blank lines to one newline, including message text supplied by the server.
- No change to order picking, Frida attach/spawn, request dispatch, upload JSON or optimization algorithms.

**These are source/static tests, not a real-device IPA test.** Rebuild in Xcode/GitHub Actions and verify the actual iPhone UI; the ZIP alone is not an IPA.

## Original Build 151 documentation

# AutoPick Pro v6.6.12 — Build 151 (Smart Startup)

Build 151 is reconstructed directly from the supplied Build 150 Classic source ZIP.
It retains the same UI, three tabs, order lists and existing PICK/Batch/Cluster
Frida agent; only the agent build identity was updated.

## Startup behavior

- **On a new AutoPick process cold launch**, asynchronously check the exact Foody
  bundle ID `vn.foody.nowpartner` through Frida before enabling Spawn/Attach.
- **Preserve a previously attached Foody process** when its PID, exact process
  name (`FoodDriverVN`), Foody bundle ID, and kernel start time all match the
  last successfully loaded Frida script. This allows a new Attach, NOT reuse of
  an old dead Frida session.
- Otherwise use the requested command's equivalent with
  `PATH=/var/jb/usr/bin:/var/jb/bin:/usr/bin:/bin:/usr/sbin:/sbin` and
  `killall -KILL FoodDriverVN`, with Frida PID-kill fallback when the command
  fails; verify the target application has exited before enabling Spawn.
- Failed verification disables Spawn/Attach and shows a **THỬ LẠI** action.
- Switching between foreground/background does not trigger another kill.
- Automatic PICK remains disabled on each AutoPick cold launch, as before.

## Validation and limitations

Run `node --check frida-agent.js`, `node --check Sources/frida-agent-bundle.js`,
`node --test --test-concurrency=1 tests/*.test.js`, `php -l server/receive-orders.php`
and build with Xcode on macOS using `.github/workflows/build.yml`.

**This is a source ZIP, not a compiled IPA.** The reconstructed Build 151 source
has not been compiled with Xcode in this Linux runtime. Permission to kill the
Foody process and availability of its kernel process-start time must be tested
on iOS 16 Dopamine RootHide. On limited permissions, the app will fail safely
rather than claim a successful cleanup.

---

## Previous release notes: Build 150 Classic

# AutoPick Pro v6.6.12 – Build 150 (Classic 149)

Build 150 Classic is based directly on the verified Build 149 source commit `c91b018`. It deliberately preserves Build 149's **blue/teal UI, tab titles, all-orders-first layout, settings layout and primary controls** instead of inheriting either experimental Build 150 redesign.

## Build 150 Classic

- Reuse the **original icon PNG bytes** in the Home blue-gradient masthead; make the masthead more compact and balanced.
- Keep all Foody orders in the same primary list, with existing manual/Server/Cluster picks, independent filters and the existing operation buttons.
- Apply a restrained 0.20s slide/fade transition between the three original tabs, plus soft action feedback; honor iOS Reduce Motion.
- Improve order list loading with an explicit pull-to-refresh spinner, immutable snapshot comparison, leading-edge coalescing, reused number formatter and offscreen-batched card staging (8 per chunk) followed by one atomic visible-list swap, while retaining old list geometry during preparation.
- Avoid duplicate renders of identical Cluster suggestions, invalidate stale scheduled work and block outdated PICK buttons during list transitions.
- Preserve Frida PICK/Batch/Cluster/Foody Spawn/Attach agent source byte-for-byte except the build number. The new test checks Git blob identity.
- Match CFBundleVersion, Xcode project, bundled Frida agent, workflow artifact names to Build 150.

## Build 149 (previous stable baseline)


Build 149 refreshes the interface and release metadata while preserving the Build 148 PICK engine and Frida startup behavior.

## Build 149 changes

- Three balanced tabs: Đơn hàng, Giám sát, Cài đặt. Nhật ký remains accessible from Cài đặt.
- Harmonized title capitalization, compact card styling and fewer badges competing with the order list.
- Version/build appear at the bottom of Cài đặt and are read from `Info.plist`.
- App, Frida agent, Xcode project and GitHub Actions share identity v6.6.12 / Build 149.
- Existing PICK request handling, Foody Spawn/Attach and persisted settings keys are unchanged.

## Previous changes (Build 148)

Based on Build 147. Keeps HTTP PICK/MPICK compatibility with Build 92 and Build 146+ internal correlation.

## Build 148 changes

- Restore refresh-only adaptive backoff for HTTP 429 and 5xx, including `Retry-After` (no delay is added between Batch PICK requests).
- Remove per-ID synchronous durable ledger persistence in the Batch handoff loop. One consolidated ledger write after handoff; normal response/UNKNOWN/reconciliation persistence remains unchanged.
- Remove the `(number)` decoration from `🧾 Mã đơn:` in matched notifications. Add blank lines separating summary, ID, pickup and delivery sections in foreground popups and clearer blocks in PICK/Batch/UNKNOWN notifications.

## Build and verification

Run `node --check frida-agent.js`, `node --check Sources/frida-agent-bundle.js`, and `node --test --test-concurrency=1 tests/*.test.js`.

**Safety trade-off:** Removing per-ID durable handoff checkpoints shortens the hot path but creates a short power-loss/crash window before the end-of-Batch snapshot. A request may have reached Foody server even if its latest ledger state was not saved. Never treat missing ledger as proof of not-picked; verify order assignments before retrying.

This source cannot be conclusively verified without macOS/Xcode build and real-device Foody integration testing.

## Assignment popup/notification compatibility hotfix

The Assignment-specific detection popup and local notification keep the exact Build 147 line spacing. Assignment PICK success/failure, Server Batch summary and UNKNOWN messages also retain the Build 147 spacing. Other Single/Server/Cluster matched-order and PICK notifications continue using the improved Build 148 spacing. The Assignment routing (1 ID → Single; 2+ IDs → Server Batch) is unchanged.

The Build 148 hotfix retained its release metadata and PICK engine at the time. Review `tests/assignment-notification-compat.test.js` for Assignment/non-Assignment assertions.

### Build 154 revision: Assignment direction and direction filter in Settings
- Tùy chỉnh ứng dụng → Lọc → Single / Server / Cluster → Lọc hướng đơn: bật/tắt, chọn nhiều hướng, chọn hoặc bỏ chọn tất cả. Lưu theo profile hiện có.
- Assignment: hướng từ điểm lấy đầu đến điểm giao cuối xuất hiện trong popup, thông báo nền, lịch sử và kết quả thành công. Nếu dữ liệu chùm không có tuyến đầy đủ hợp lệ, hiện Chưa rõ hướng.
- Giữ nguyên số build 154, không đổi cơ chế gửi lệnh hay hook.
- Kiểm thử Node: 140/140 PASS; chưa biên dịch Xcode hoặc thử trên iPhone.

## Build 156 – Shipping Fee Update
- Hiển thị shipping_fee riêng từng delivery_order (0 là giá trị hợp lệ; thiếu trường hiển thị Chưa xác định). Không thay thế totalPrice hoặc phân bổ tiền công chùm.
- Assignment: sắp xếp thẻ và nội dung thông báo theo distanceMeters tăng dần, thiếu khoảng cách xếp cuối; giữ thứ tự ID quyết định và gửi Batch cũ. Tổng lựa chọn là tổng shipping_fee riêng và COD; tổng tiền công chùm vẫn hiển thị riêng.
- Single: shipping fee riêng là giá chính trên thẻ; tiền công xác nhận hiển thị riêng. Footer tổng shipping fee và COD. Giữ nguyên bộ lọc và tiêu chí sắp xếp giá theo tiền công hiện có.
- Giữ cơ chế Batch cho nút Single/Assignment một hoặc nhiều đơn hợp lệ; không sửa engine, API, ràng buộc chùm hoặc thuật toán Smart Cluster V2.
- 177/177 kiểm thử Node.js đạt (175 hồi quy + 2 mới); kiểm tra cú pháp JS, bundle byte-identical. Không biên dịch Xcode, không chạy iOS/backend thật. Partial Assignment và nhận riêng đơn thuộc chùm chưa xác minh vẫn khóa.

## Build 156 – Partial PICK update
- Assignment: choose one, several, or all IDs; the Batch action sends only those selected, in the existing assignment order. The popup still has two primary actions. A successful queue closes the local prompt; unselected IDs are not sent.
- Single: individually selectable eligible Server members use the existing manual Batch engine. Duplicate IDs, assigned/unavailable orders, reserved/UNKNOWN IDs, malformed selections and stale snapshots are still rejected.
- No new endpoint, hook, auto-pick changes or MPICK fallback. Correlated responses, global PICK operation lock and UNKNOWN reconciliation remain in use. No changes to application version or build number.
- 184/184 Node tests passed, including mocked server rejection. Real backend support/authorization and iOS compilation are not verified. Earlier release notes and logs document the historical baseline.
