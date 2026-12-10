
/* ==========================================
   MYNOTE - FORMAT LD CASA V1.0
========================================== */

"use strict";

const TIMEZONE = "Asia/Jakarta";
const RESET_TIME = 120000;

let activeTab = "SYDNEY";
let toastTimer;

const state = {};

/* ==========================================
   FORMAT CONFIGURATION
========================================== */

const FORMATS = {

    SYDNEY: {

        live: [
            {
                id: "syd-live-pl",
                title: "SYDNEY POOLS",
                header: "ᦓ⅄Ď 𝓟𝓛",
                spaced: true
            },
            {
                id: "syd-live-lt",
                title: "SYDNEY LOTTO",
                header: "ᦓ⅄Ď ℒ𝑇",
                spaced: true
            }
        ],

        results: [
            {
                id: "syd-result-pl",
                title: "HASIL SYDNEY POOLS",
                header: "ᦓ⅄Ď 𝓟𝓛",
                spaced: true,
                count: 3,
                resultHeader: "ℋ∀𝓢1ℒ"
            },
            {
                id: "syd-result-lt",
                title: "HASIL SYDNEY LOTTO",
                header: "⅄Ď ℒ𝑇",
                spaced: true,
                count: 3,
                resultHeader: "ℋ∀𝓢1ℒ"
            }
        ]
    },

    SINGAPORE: {

        live: [
            {
                id: "sgp-live",
                title: "SINGAPORE",
                header: "ƧGP",
                spaced: true
            },
            {
                id: "sgp-live-toto",
                title: "SINGAPORE TOTO",
                header: "ƧGP тᗝ𝓉ό",
                spaced: true
            }
        ],

        results: [
            {
                id: "sgp-result",
                title: "HASIL SINGAPORE",
                header: "ᦓ9p",
                spaced: true,
                count: 1,
                resultHeader: "ℋ∀𝓢1ℒ"
            }
        ]
    },

    PCSO: {

        live: [
            {
                id: "pcso-live",
                title: "LIVE DRAW PCSO",
                header: "info update\n𝓟𝓒𝓢𝓞",
                spaced: false
            }
        ],

        results: [
            {
                id: "pcso-result",
                title: "HASIL PCSO",
                header: "𝓗𝓐𝓢𝓘𝓛 𝓟𝓒𝓢𝓞",
                spaced: false,
                count: 1,
                prefix: "» "
            }
        ]
    },

    HONGKONG: {

        live: [
            {
                id: "hk-live-pl",
                title: "HONGKONG POOLS",
                header: "𝓗*𝓚 𝓟𝓛",
                spaced: true
            },
            {
                id: "hk-live-lt",
                title: "HONGKONG LOTTO",
                header: "ℋ*𝓚 ℒ𝑇",
                spaced: true
            }
        ],

        results: [
            {
                id: "hk-result-pl",
                title: "HASIL HONGKONG POOLS",
                header: "𝓗*𝓚 𝓟𝓛",
                spaced: false,
                count: 3,
                resultHeader: "ℋ∀𝓢1ℒ",
                extraLine: true
            },
            {
                id: "hk-result-lt",
                title: "HASIL HONGKONG LOTTO",
                header: "𝓗*𝓚 ℒ𝑇",
                spaced: false,
                count: 3,
                resultHeader: "ℋ∀𝓢1ℒ",
                extraLine: true
            }
        ]
    }
};

/* ==========================================
   ORIGINAL IMAGES
========================================== */

const IMAGES = [
    {
        title: "LD SYD",
        url: "assets/ld-syd-pools.jpg"
    },
    {
        title: "LD SYD LOTTO",
        url: "assets/ld-syd-lotto.jpg"
    },
    {
        title: "LD SGP",
        url: "assets/ld-sgp.jpg"
    },
    {
        title: "LD HK",
        url: "assets/ld-hk-pools.jpg"
    },
    {
        title: "LD HK LOTTO",
        url: "assets/ld-hk-lotto.jpg"
    }
];

/* ==========================================
   DATE AND TIME GMT +7
========================================== */

function getDate(spaced = true) {

    const parts = new Intl.DateTimeFormat(
        "en-GB",
        {
            timeZone: TIMEZONE,
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    ).formatToParts(new Date());

    const day = parts.find(
        p => p.type === "day"
    ).value;

    const month = parts.find(
        p => p.type === "month"
    ).value;

    const year = parts.find(
        p => p.type === "year"
    ).value;

    return spaced
        ? `${day} - ${month} - ${year}`
        : `${day}-${month}-${year}`;
}

function updateClock() {

    document.getElementById(
        "current-date"
    ).textContent = getDate(true);

    document.getElementById(
        "current-time"
    ).textContent = new Intl.DateTimeFormat(
        "en-GB",
        {
            timeZone: TIMEZONE,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
        }
    ).format(new Date());
}

/* ==========================================
   INITIAL STATE
========================================== */

Object.values(FORMATS).forEach(group => {

    group.results.forEach(format => {

        state[format.id] = {
            values: Array(format.count).fill(""),
            expires: 0
        };

    });

});

/* ==========================================
   FORMAT GENERATOR
========================================== */

function getFormatText(format) {

    const lines = [
        format.header,
        getDate(format.spaced)
    ];

    if (!format.count) {
        return lines.join("\n");
    }

    if (format.resultHeader) {
        lines.push(format.resultHeader);
    }

    if (format.extraLine) {
        lines.push("");
    }

    const values = state[format.id].values.map(
        value => value.length === 4
            ? value
            : "----"
    );

    if (format.count === 3) {

        const numbers = ["1️⃣", "2️⃣", "3️⃣"];

        values.forEach((value, index) => {

            lines.push(
                `${numbers[index]} » ${value}`
            );

        });

    } else {

        lines.push(
            (format.prefix || "") + values[0]
        );

    }

    return lines.join("\n");
}

/* ==========================================
   CREATE FORMAT CARD
========================================== */

function createCard(format) {

    const card = document.createElement("article");

    card.className = "format-card";
    card.id = "card-" + format.id;

    card.innerHTML = `
        <div class="card-heading">
            <h3>${format.title}</h3>
            <span class="status"
                  id="status-${format.id}">
                READY
            </span>
        </div>

        <pre class="format-output"
             id="output-${format.id}"></pre>
    `;

    if (format.count) {

        const form = document.createElement("form");

        form.className = "number-form";

        for (let i = 0; i < format.count; i++) {

            const row = document.createElement("div");

            row.className = "input-row";

            row.innerHTML = `
                <label class="input-label"
                       for="${format.id}-${i}">
                    ${format.count === 3
                        ? ["1️⃣", "2️⃣", "3️⃣"][i]
                        : "#"}
                </label>

                <input
                    id="${format.id}-${i}"
                    class="number-input"
                    type="text"
                    inputmode="numeric"
                    pattern="[0-9]{4}"
                    maxlength="4"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="----"
                    aria-label="Angka ${i + 1}"
                >

                <span class="input-counter"
                      id="counter-${format.id}-${i}">
                    0/4
                </span>
            `;

            form.appendChild(row);

            const input = row.querySelector("input");

            input.value = state[format.id].values[i];

            input.addEventListener("input", () => {

                const previousLength =
                    state[format.id].values[i].length;

                input.value = input.value
                    .replace(/[^0-9]/g, "")
                    .slice(0, 4);

                state[format.id].values[i] = input.value;

                updateCard(format);

                if (
                    previousLength < 4 &&
                    input.value.length === 4 &&
                    i < format.count - 1
                ) {

                    const next = document.getElementById(
                        `${format.id}-${i + 1}`
                    );

                    if (next) {
                        next.focus();
                        next.select();
                    }
                }

                if (isComplete(format)) {
                    generate(format, false);
                }

            });

        }

        const actions = document.createElement("div");

        actions.className = "actions";

        actions.innerHTML = `
            <button type="submit"
                    class="btn btn-primary btn-grow">
                ⚡ Generate
            </button>

            <button type="button"
                    class="btn btn-secondary btn-grow copy-btn">
                Copy
            </button>

            <button type="button"
                    class="btn btn-secondary reset-btn"
                    title="Reset">
                ↻
            </button>
        `;

        form.appendChild(actions);

        form.addEventListener("submit", event => {

            event.preventDefault();

            generate(format, true);

        });

        actions.querySelector(
            ".copy-btn"
        ).addEventListener("click", () => {

            copyText(getFormatText(format));

        });

        actions.querySelector(
            ".reset-btn"
        ).addEventListener("click", () => {

            resetFormat(format, true);

        });

        card.appendChild(form);

        const timer = document.createElement("div");

        timer.className = "timer";
        timer.id = "timer-" + format.id;
        timer.textContent = "Auto reset: 02:00";

        card.appendChild(timer);

    } else {

        const copyButton = document.createElement("button");

        copyButton.className =
            "btn btn-primary btn-full";

        copyButton.textContent = "Copy Format";

        copyButton.addEventListener("click", () => {

            copyText(getFormatText(format));

        });

        card.appendChild(copyButton);

    }

    return card;
}

/* ==========================================
   VALIDATION AND GENERATE
========================================== */

function isComplete(format) {

    return state[format.id].values.every(
        value => /^[0-9]{4}$/.test(value)
    );
}

function generate(format, manual = false) {

    if (!isComplete(format)) {

        if (manual) {

            showToast(
                "Lengkapi semua angka dengan 4 digit.",
                true
            );

            const index = state[format.id].values
                .findIndex(value => value.length !== 4);

            document.getElementById(
                `${format.id}-${index}`
            )?.focus();

        }

        return;
    }

    state[format.id].expires =
        Date.now() + RESET_TIME;

    updateCard(format);
    updateTimer(format);

    if (manual) {
        showToast("Format berhasil dibuat!");
    }
}

/* ==========================================
   UPDATE CARD
========================================== */

function updateCard(format) {

    const output = document.getElementById(
        "output-" + format.id
    );

    if (!output) return;

    output.textContent = getFormatText(format);

    if (!format.count) return;

    const data = state[format.id];

    data.values.forEach((value, index) => {

        const input = document.getElementById(
            `${format.id}-${index}`
        );

        const counter = document.getElementById(
            `counter-${format.id}-${index}`
        );

        if (input) {

            if (input.value !== value) {
                input.value = value;
            }

            input.classList.toggle(
                "complete",
                value.length === 4
            );
        }

        if (counter) {
            counter.textContent = value.length + "/4";
        }

    });

    const status = document.getElementById(
        "status-" + format.id
    );

    const complete = isComplete(format);

    status.textContent = complete
        ? "GENERATED"
        : data.values.some(Boolean)
            ? "INPUT"
            : "READY";

    status.classList.toggle(
        "generated",
        complete
    );
}

/* ==========================================
   AUTO RESET
========================================== */

function resetFormat(format, focus = false) {

    state[format.id].values =
        Array(format.count).fill("");

    state[format.id].expires = 0;

    updateCard(format);
    updateTimer(format);

    if (focus) {

        document.getElementById(
            `${format.id}-0`
        )?.focus();

    }
}

function updateTimer(format) {

    const data = state[format.id];

    if (data.expires && Date.now() >= data.expires) {

        resetFormat(format);
        return;

    }

    const timer = document.getElementById(
        "timer-" + format.id
    );

    if (!timer) return;

    if (!data.expires) {

        timer.textContent = "Auto reset: 02:00";
        timer.classList.remove("running");

        return;
    }

    const seconds = Math.max(
        0,
        Math.ceil(
            (data.expires - Date.now()) / 1000
        )
    );

    const minutes = String(
        Math.floor(seconds / 60)
    ).padStart(2, "0");

    const remainder = String(
        seconds % 60
    ).padStart(2, "0");

    timer.textContent =
        `Auto reset dalam ${minutes}:${remainder}`;

    timer.classList.add("running");
}

/* ==========================================
   RENDER ACTIVE MARKET
========================================== */

function renderFormats() {

    const container = document.getElementById(
        "format-content"
    );

    container.innerHTML = "";

    const group = FORMATS[activeTab];

    [
        {
            title: "LIVE DRAW",
            formats: group.live
        },
        {
            title: "HASIL",
            formats: group.results
        }
    ].forEach(section => {

        const heading = document.createElement("div");

        heading.className = "section-heading";

        heading.innerHTML = `
            <h2>${section.title} — ${activeTab}</h2>
        `;

        container.appendChild(heading);

        const grid = document.createElement("div");

        grid.className = "format-grid";

        section.formats.forEach(format => {

            grid.appendChild(createCard(format));

        });

        container.appendChild(grid);

        section.formats.forEach(format => {

            updateCard(format);

            if (format.count) {
                updateTimer(format);
            }

        });

    });
}

/* ==========================================
   COPY TEXT
========================================== */

async function copyText(text) {

    try {

        await navigator.clipboard.writeText(text);

        showToast("✓ Format berhasil disalin!");

    } catch (error) {

        showToast(
            "Gagal copy. Silakan salin teks manual.",
            true
        );

    }
}

/* ==========================================
   COPY ORIGINAL IMAGE
========================================== */

async function imageToPNG(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Image unavailable");
    }

    const blob = await response.blob();

    const bitmap = await createImageBitmap(blob);

    const canvas = document.createElement("canvas");

    canvas.width = bitmap.width;
    canvas.height = bitmap.height;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(bitmap, 0, 0);

    bitmap.close();

    return new Promise((resolve, reject) => {

        canvas.toBlob(result => {

            if (result) {
                resolve(result);
            } else {
                reject(new Error("Image conversion failed"));
            }

        }, "image/png");

    });
}

async function copyImage(url, button) {

    if (
        !navigator.clipboard?.write ||
        typeof ClipboardItem === "undefined"
    ) {

        showToast(
            "Browser tidak mendukung copy gambar.",
            true
        );

        return;
    }

    button.disabled = true;
    button.textContent = "Copying...";

    try {

        await navigator.clipboard.write([
            new ClipboardItem({
                "image/png": imageToPNG(url)
            })
        ]);

        button.textContent = "✓ Copied";

        showToast("Gambar berhasil disalin!");

    } catch (error) {

        button.textContent = "Copy Image";

        showToast(
            "Gagal copy gambar. Periksa izin browser.",
            true
        );

    } finally {

        setTimeout(() => {

            button.disabled = false;
            button.textContent = "Copy Image";

        }, 1000);

    }
}

/* ==========================================
   RENDER IMAGES
========================================== */

function renderImages() {

    const grid = document.getElementById(
        "image-grid"
    );

    grid.innerHTML = "";

    IMAGES.forEach(item => {

        const card = document.createElement("article");

        card.className = "image-card";

        card.innerHTML = `
            <h3>${item.title}</h3>

            <img src="${item.url}"
                 alt="${item.title}">

            <button class="btn btn-primary btn-full">
                Copy Image
            </button>
        `;

        const button = card.querySelector("button");

        button.addEventListener("click", () => {

            copyImage(item.url, button);

        });

        grid.appendChild(card);

    });
}

/* ==========================================
   TAB NAVIGATION
========================================== */

document.querySelectorAll(".tab").forEach(button => {

    button.addEventListener("click", () => {

        activeTab = button.dataset.tab;

        document.querySelectorAll(".tab").forEach(tab => {

            tab.classList.toggle(
                "active",
                tab.dataset.tab === activeTab
            );

        });

        renderFormats();

    });

});

/* ==========================================
   TOAST NOTIFICATION
========================================== */

function showToast(message, error = false) {

    const toast = document.getElementById("toast");

    clearTimeout(toastTimer);

    toast.textContent = message;

    toast.className = error
        ? "toast show error"
        : "toast show";

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);
}

/* ==========================================
   GLOBAL CLOCK AND COUNTDOWN
========================================== */

function tick() {

    updateClock();

    Object.values(FORMATS).forEach(group => {

        group.live.forEach(updateCard);

        group.results.forEach(format => {

            updateTimer(format);
            updateCard(format);

        });

    });
}

document.addEventListener(
    "visibilitychange",
    tick
);

/* ==========================================
   INITIALIZE
========================================== */

renderFormats();
renderImages();
tick();

setInterval(tick, 1000);
