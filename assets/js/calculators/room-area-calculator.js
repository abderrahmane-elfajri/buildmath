(function () {
  const F = window.BuildMathFormulas;
  const C = window.BuildMathCalc;

  document.addEventListener("DOMContentLoaded", () => {
    const zonesContainer = document.getElementById("mn-room-zones");
    const addZoneBtn = document.getElementById("mn-add-zone");
    if (!zonesContainer) return;

    function createZoneRow(index, lenVal = 10, widVal = 8) {
      const row = document.createElement("div");
      row.className = "sublist-item";
      row.setAttribute("data-zone-row", "");
      row.innerHTML = `
        <div class="calc-field">
          <label for="zone-l-${index}">Zone ${index} Length</label>
          <div class="input-group">
            <input id="zone-l-${index}" data-zone-len type="number" inputmode="decimal" step="any" min="0" value="${lenVal}">
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <div class="calc-field">
          <label for="zone-w-${index}">Zone ${index} Width</label>
          <div class="input-group">
            <input id="zone-w-${index}" data-zone-wid type="number" inputmode="decimal" step="any" min="0" value="${widVal}">
            <span class="input-unit" data-unit-label="len">ft</span>
          </div>
        </div>
        <button type="button" class="btn btn--ghost btn--sm" data-remove-zone aria-label="Remove Zone ${index}">Remove</button>
      `;
      return row;
    }

    function refreshZoneControls(unitSystem) {
      const rows = Array.from(zonesContainer.querySelectorAll("[data-zone-row]"));
      rows.forEach((row, idx) => {
        const removeBtn = row.querySelector("[data-remove-zone]");
        if (removeBtn) removeBtn.disabled = rows.length <= 1;
        row.querySelectorAll("[data-unit-label='len']").forEach((u) => {
          u.textContent = unitSystem === "metric" ? "m" : "ft";
        });
        const lLabel = row.querySelector("label[for^='zone-l-']");
        const wLabel = row.querySelector("label[for^='zone-w-']");
        if (lLabel) {
          lLabel.removeAttribute("data-i18n-en");
          lLabel.textContent = `Zone ${idx + 1} Length`;
        }
        if (wLabel) {
          wLabel.removeAttribute("data-i18n-en");
          wLabel.textContent = `Zone ${idx + 1} Width`;
        }
        if (removeBtn) {
          removeBtn.removeAttribute("data-i18n-en");
          removeBtn.textContent = "Remove";
          removeBtn.setAttribute("aria-label", `Remove Zone ${idx + 1}`);
        }
      });
      if (window.BuildMathI18n && window.BuildMathI18n.translateSubtree) {
        window.BuildMathI18n.translateSubtree(zonesContainer);
      }
    }

    let zoneSeq = 2;

    C.bindWorkbench({
      defaultUnit: "imperial",
      unitLabels: {
        imperial: { len: "ft", area: "sq ft" },
        metric: { len: "m", area: "m²" }
      },
      defaults: {
        imperial: { "deduct-area": 0 },
        metric: { "deduct-area": 0 }
      },
      onInit({ form, unitSystem, runCalculation }) {
        zonesContainer.innerHTML = "";
        zonesContainer.appendChild(createZoneRow(1, 14, 12));
        zonesContainer.appendChild(createZoneRow(2, 8, 6));
        refreshZoneControls(unitSystem);

        if (addZoneBtn) {
          addZoneBtn.addEventListener("click", () => {
            const count = zonesContainer.querySelectorAll("[data-zone-row]").length;
            if (count >= 8) return;
            zoneSeq += 1;
            const currentUnit =
              document.querySelector("[data-unit-btn][aria-pressed='true']")?.getAttribute("data-unit-btn") || "imperial";
            zonesContainer.appendChild(
              createZoneRow(zoneSeq, currentUnit === "metric" ? 3 : 8, currentUnit === "metric" ? 2 : 6)
            );
            refreshZoneControls(currentUnit);
            runCalculation();
          });
        }

        zonesContainer.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-remove-zone]");
          if (!btn) return;
          const rows = zonesContainer.querySelectorAll("[data-zone-row]");
          if (rows.length <= 1) return;
          btn.closest("[data-zone-row]").remove();
          const currentUnit =
            document.querySelector("[data-unit-btn][aria-pressed='true']")?.getAttribute("data-unit-btn") || "imperial";
          refreshZoneControls(currentUnit);
          runCalculation();
        });
      },
      onUnitChange({ unitSystem, applyDefaults }) {
        applyDefaults(unitSystem, true);
        const rows = Array.from(zonesContainer.querySelectorAll("[data-zone-row]"));
        rows.forEach((row, idx) => {
          const l = row.querySelector("[data-zone-len]");
          const w = row.querySelector("[data-zone-wid]");
          if (unitSystem === "metric") {
            l.value = idx === 0 ? "4.2" : "2.4";
            w.value = idx === 0 ? "3.6" : "1.8";
          } else {
            l.value = idx === 0 ? "14" : "8";
            w.value = idx === 0 ? "12" : "6";
          }
        });
        refreshZoneControls(unitSystem);
      },
      onReset({ unitSystem, applyDefaults }) {
        applyDefaults(unitSystem, true);
        zonesContainer.innerHTML = "";
        zonesContainer.appendChild(createZoneRow(1, unitSystem === "metric" ? 4.2 : 14, unitSystem === "metric" ? 3.6 : 12));
        zonesContainer.appendChild(createZoneRow(2, unitSystem === "metric" ? 2.4 : 8, unitSystem === "metric" ? 1.8 : 6));
        refreshZoneControls(unitSystem);
      },
      compute({ unitSystem, numVal, formatNumber }) {
        const zones = Array.from(zonesContainer.querySelectorAll("[data-zone-row]")).map((row) => ({
          length: Number(row.querySelector("[data-zone-len]").value),
          width: Number(row.querySelector("[data-zone-wid]").value)
        }));
        const res = F.calcRoomArea({
          unitSystem,
          zones,
          deductArea: numVal("deduct-area")
        });
        if (res.error) return res;
        const unitName = unitSystem === "metric" ? "m²" : "sq ft";
        const zoneSummary = res.zoneAreas.map((a, i) => `Z${i + 1}: ${formatNumber(a, 1)} ${unitName}`).join(" | ");
        const areaInActiveUnit = unitSystem === "metric" ? res.netSqM : res.netSqFt;
        const baseSide = areaInActiveUnit >= 100 ? 10 : 4;
        const estLen = Number((areaInActiveUnit / baseSide).toFixed(2));
        const lang = window.BuildMathI18n ? window.BuildMathI18n.getLang() : "en";
        const langQ = lang !== "en" ? `&lang=${encodeURIComponent(lang)}` : "";
        const handoffTile = document.getElementById("bm-handoff-tile");
        const handoffFloor = document.getElementById("bm-handoff-flooring");
        const handoffInsul = document.getElementById("bm-handoff-insulation");
        if (handoffTile) handoffTile.href = `../tile-calculator/index.html?unit=${unitSystem}&area-length=${estLen}&area-width=${baseSide}${langQ}`;
        if (handoffFloor) handoffFloor.href = `../flooring-calculator/index.html?unit=${unitSystem}&room-length=${estLen}&room-width=${baseSide}${langQ}`;
        if (handoffInsul) handoffInsul.href = `../insulation-calculator/index.html?unit=${unitSystem}&area-length=${estLen}&area-width=${baseSide}${langQ}`;
        return {
          heroValue: `${formatNumber(res.netSqFt, 2)} sq ft (${formatNumber(res.netSqM, 2)} m²)`,
          heroSub: `Combined total across ${zones.length} ${zones.length === 1 ? "zone" : "zones"} minus any deductions`,
          metrics: [
            { label: "Total Square Feet", value: `${formatNumber(res.netSqFt, 2)} sq ft` },
            { label: "Total Square Meters", value: `${formatNumber(res.netSqM, 2)} m²` },
            { label: "Total Square Yards", value: `${formatNumber(res.netSqYd, 2)} sq yd` },
            { label: "Zone Breakdown", value: zoneSummary }
          ]
        };
      }
    });
  });
})();
