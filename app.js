/* ============================================================
   Imaginarium Form Template — Form Engine
   Built by Sage + Willow for the Imaginarium team.

   To make a new form for a different question set, edit only
   the FORM_CONFIG object below. The rest of the file is
   generic and does not need to change.
   ============================================================ */

// ============================================================
// FORM CONFIGURATION
// ============================================================

const FORM_CONFIG = {
  // Unique identifier for this form — used as the localStorage key.
  // Bump the version suffix if you change the question schema and
  // want to invalidate old drafts.
  formId: "imaginarium-channel-slot-visual-direction-v1",

  // Header content
  brand: "Imaginarium",
  title: "Channel Slot Visual Direction",
  subtitle: "A few clarifying questions from Willow (and Sage) for the Dean Building Reference",

  // Intro text shown above the first section. Supports HTML.
  intro: `
    <p>Hey Erik,</p>
    <p>Before we finalize the Dean Building Reference PDF, we'd love your input on the 5 channel slot sprite types — <strong>explorer, personal connections, publicly connected, referrer, social</strong>. The questions below confirm our read on what each category actually means in-game, and give you a chance to steer the visual direction before it goes to Dean.</p>
    <p>Every question is optional — skip anything you don't want to weigh in on, and add a custom note where it helps. Estimated time: 3 to 5 minutes.</p>
    <p>Thanks, partner.</p>
    <p><em>— Willow &amp; Sage</em></p>
  `,

  // Where mailto: submissions go, and the subject line
  recipientEmail: "willowspritz@outlook.com",
  emailSubject: "Imaginarium — Channel Slot Visual Direction (responses)",

  // Submit button label
  submitLabel: "Generate Responses",

  // Response panel copy
  responseTitle: "Your Responses",
  responseSubtitle: "Here are your answers, formatted and ready to send. Pick whichever option is easiest — copy to paste into Teams, download as a file, or open your email client with everything prefilled.",

  // Footer line
  footer: "<em>Built by Sage + Willow for the Imaginarium team — a reusable form template.</em>",

  // Reference proposal shown inside Section 2. Leave null if you
  // don't want a reference table.
  visualProposalTable: {
    headline: "Sage's current visual proposal — expand to view",
    columns: ["Type", "Mood & Palette", "Architectural Cues", "Reads at a glance as"],
    rows: [
      [
        "Explorer",
        "Inviting but unfamiliar. Muted natural tones — moss green, weathered wood, sand, stone.",
        "Weathered shopfront, travel motifs (compass, lantern, posted map), climbing vines, hand-painted signage.",
        "A place I haven't been yet — come explore"
      ],
      [
        "Personal Connections",
        "Warm, intimate, cozy. Amber light from windows, creams and buttery yellows.",
        "Cottage-style with flower boxes, welcome mat, a chair by the door, curtains visible, nameplate above the door.",
        "A friend's door — you're expected here"
      ],
      [
        "Publicly Connected",
        "Modern, open, approachable. Neutral base (pale gray, soft blue) with small accent colors.",
        "Clean shopfront, large display windows, visible interior, professional signage, open entrance.",
        "A place that wants visitors — walk right in"
      ],
      [
        "Referrer",
        "Heritage, classical, lineage-oriented. Deep earth tones with brass and gold accents.",
        "Traditional architecture, brass details, carved wooden door, small plaque or crest, ivy-covered stone.",
        "The building that brought you here — roots"
      ],
      [
        "Social",
        "Vibrant, public, gathering-oriented. Bold balanced colors — reds, blues, yellows.",
        "Colorful awning, outdoor seating, bunting, multiple windows with activity visible, welcoming door.",
        "Community gathering place — come join"
      ]
    ]
  },

  // Sections and questions. Supported question types:
  //   - "radio"              single-select radio group
  //   - "radio-with-comment" radio group that reveals a textarea when a specific value is chosen
  //   - "textarea"           free-text area
  sections: [
    {
      id: "category-interpretations",
      title: "Section 1 — Category Interpretations",
      description: "Help us confirm what each of the 5 channel slot types actually means in gameplay terms. This is the most important section — if our interpretations are wrong, the visual direction downstream is wrong too.",
      questions: [
        {
          id: "explorer-meaning",
          type: "radio-with-comment",
          label: "1. Explorer",
          interpretation: "Channels the viewing player hasn't engaged with yet — discovered during exploration of the town, strangers in the broader ecosystem.",
          options: [
            { value: "correct", label: "This is correct" },
            { value: "needs-correction", label: "Needs correction (explain below)" }
          ],
          commentTrigger: "needs-correction",
          commentLabel: "What does 'Explorer' actually mean in-game?",
          commentPlaceholder: "e.g. Actually, Explorer is..."
        },
        {
          id: "personal-meaning",
          type: "radio-with-comment",
          label: "2. Personal Connections",
          interpretation: "Direct, 1st-degree relationships — the player's closest circle, people they've personally engaged with.",
          options: [
            { value: "correct", label: "This is correct" },
            { value: "needs-correction", label: "Needs correction (explain below)" }
          ],
          commentTrigger: "needs-correction",
          commentLabel: "What does 'Personal Connections' actually mean in-game?",
          commentPlaceholder: "e.g. Actually, Personal Connections is..."
        },
        {
          id: "connected-meaning",
          type: "radio-with-comment",
          label: "3. Publicly Connected",
          interpretation: "Channels visible through the player's broader network — 2nd-degree or publicly-linked via shared connections.",
          options: [
            { value: "correct", label: "This is correct" },
            { value: "needs-correction", label: "Needs correction (explain below)" }
          ],
          commentTrigger: "needs-correction",
          commentLabel: "What does 'Publicly Connected' actually mean in-game?",
          commentPlaceholder: "e.g. Actually, Publicly Connected is..."
        },
        {
          id: "referrer-meaning",
          type: "radio-with-comment",
          label: "4. Referrer",
          interpretation: "Channels in the player's referral tree — people who invited them into Imaginarium, or people they invited.",
          options: [
            { value: "correct", label: "This is correct" },
            { value: "needs-correction", label: "Needs correction (explain below)" }
          ],
          commentTrigger: "needs-correction",
          commentLabel: "What does 'Referrer' actually mean in-game?",
          commentPlaceholder: "e.g. Actually, Referrer is..."
        },
        {
          id: "social-meaning",
          type: "radio-with-comment",
          label: "5. Social",
          interpretation: "The wider social layer — community channels, broader network, channels not personally connected but in the active social graph.",
          options: [
            { value: "correct", label: "This is correct" },
            { value: "needs-correction", label: "Needs correction (explain below)" }
          ],
          commentTrigger: "needs-correction",
          commentLabel: "What does 'Social' actually mean in-game?",
          commentPlaceholder: "e.g. Actually, Social is..."
        }
      ]
    },
    {
      id: "design-questions",
      title: "Section 2 — Design Direction",
      description: "A few creative questions about how the 5 types should feel visually. Sage has drafted a starting proposal (expand the section below to view it) — these questions help us refine it.",
      includeVisualProposal: true,
      questions: [
        {
          id: "family-vs-distinct",
          type: "radio",
          label: "Should the 5 types visually read as belonging to the same family, or feel more distinct from each other?",
          helper: "Tight family = cleaner at-a-glance, but less variety. Distinct = more visual interest, but a busier map.",
          options: [
            { value: "same-family", label: "Same family — differentiated by small details" },
            { value: "distinct", label: "Distinct — clearly different architectural styles" },
            { value: "in-between", label: "Somewhere in between — shared silhouette, distinct identity" }
          ]
        },
        {
          id: "differentiation-strength",
          type: "radio",
          label: "How strong should the visual differentiation between types be?",
          helper: "E.g. should Personal Connections vs Publicly Connected be obvious at a glance, or a subtle distinction the player discovers up close?",
          options: [
            { value: "obvious", label: "Obvious at a glance — player should read the category instantly" },
            { value: "subtle", label: "Subtle — discovered when the player gets closer" },
            { value: "mixed", label: "Mixed — some distinctions obvious, others subtle" }
          ]
        },
        {
          id: "tonal-concerns",
          type: "textarea",
          label: "Does any of Sage's proposed visual direction feel wrong tonally for Imaginarium?",
          helper: "Optional. Expand the 'Sage's current proposal' box above to see the 5 moods. If any clash with the broader Imaginarium vibe, let us know — or leave blank if all feel right.",
          placeholder: "e.g. 'Explorer shouldn't feel mysterious — it should feel welcoming'",
          rows: 3
        },
        {
          id: "other-visual-requirements",
          type: "textarea",
          label: "Anything else Dean needs to know visually about the 5 types?",
          helper: "Optional. Logo/branding requirements, required features (sign panels, windows for channel thumbnails), interaction states, or anything else we haven't covered.",
          placeholder: "e.g. 'Each slot needs a visible sign panel for the channel name'",
          rows: 3
        }
      ]
    }
  ]
};

// ============================================================
// STATE
// ============================================================

const state = {
  responses: {}
};

function saveState() {
  try {
    localStorage.setItem(
      "form-state-" + FORM_CONFIG.formId,
      JSON.stringify(state.responses)
    );
  } catch (e) {
    // localStorage unavailable — continue without persistence
  }
}

function loadState() {
  try {
    const saved = localStorage.getItem("form-state-" + FORM_CONFIG.formId);
    if (saved) {
      state.responses = JSON.parse(saved) || {};
    }
  } catch (e) {
    state.responses = {};
  }
}

// ============================================================
// RENDERING
// ============================================================

function renderHeader() {
  const header = document.getElementById("formHeader");
  header.innerHTML =
    '<p class="form-header__brand">' + escapeHtml(FORM_CONFIG.brand) + '</p>' +
    '<h1 class="form-header__title">' + escapeHtml(FORM_CONFIG.title) + '</h1>' +
    '<p class="form-header__subtitle">' + escapeHtml(FORM_CONFIG.subtitle) + '</p>';
}

function renderForm() {
  const form = document.getElementById("questionForm");
  const intro = '<div class="intro">' + FORM_CONFIG.intro + '</div>';
  const sections = FORM_CONFIG.sections.map(renderSection).join("");
  const actions =
    '<div class="form-actions">' +
      '<p class="save-indicator" id="saveIndicator">Draft saved</p>' +
      '<button type="submit" class="btn btn-primary">' + escapeHtml(FORM_CONFIG.submitLabel) + '</button>' +
    '</div>';
  form.innerHTML = intro + sections + actions;
}

function renderSection(section) {
  let visualProposal = "";
  if (section.includeVisualProposal && FORM_CONFIG.visualProposalTable) {
    visualProposal = renderVisualProposal(FORM_CONFIG.visualProposalTable);
  }
  const questions = section.questions.map(renderQuestion).join("");
  return (
    '<section class="section">' +
      '<h2 class="section__title">' + escapeHtml(section.title) + '</h2>' +
      '<p class="section__description">' + escapeHtml(section.description) + '</p>' +
      visualProposal +
      questions +
    '</section>'
  );
}

function renderVisualProposal(config) {
  const headers = config.columns.map(function (c) {
    return '<th>' + escapeHtml(c) + '</th>';
  }).join("");
  const rows = config.rows.map(function (row) {
    const cells = row.map(function (cell) {
      return '<td>' + escapeHtml(cell) + '</td>';
    }).join("");
    return '<tr>' + cells + '</tr>';
  }).join("");
  return (
    '<div class="visual-proposal" id="visualProposal">' +
      '<button type="button" class="visual-proposal__header" data-toggle-proposal>' +
        '<span>' + escapeHtml(config.headline) + '</span>' +
        '<span class="visual-proposal__toggle" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="visual-proposal__body">' +
        '<div class="visual-proposal__table">' +
          '<div class="visual-proposal__table-scroll">' +
            '<table>' +
              '<thead><tr>' + headers + '</tr></thead>' +
              '<tbody>' + rows + '</tbody>' +
            '</table>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function renderQuestion(question) {
  switch (question.type) {
    case "radio-with-comment":
      return renderRadioWithComment(question);
    case "radio":
      return renderRadio(question);
    case "textarea":
      return renderTextarea(question);
    default:
      return "";
  }
}

function renderRadioWithComment(q) {
  const interpretation = q.interpretation
    ? '<p class="question__interpretation">' + escapeHtml(q.interpretation) + '</p>'
    : "";
  const saved = state.responses[q.id] || {};
  const savedValue = saved.choice || "";
  const savedComment = saved.comment || "";
  const options = q.options.map(function (opt) {
    const checked = savedValue === opt.value ? "checked" : "";
    const selected = savedValue === opt.value ? "selected" : "";
    return (
      '<label class="radio-option ' + selected + '" data-question="' + escapeAttr(q.id) + '">' +
        '<input type="radio" name="' + escapeAttr(q.id) + '" value="' + escapeAttr(opt.value) + '" ' + checked + '>' +
        '<span class="radio-label">' + escapeHtml(opt.label) + '</span>' +
      '</label>'
    );
  }).join("");
  const commentVisible = savedValue === q.commentTrigger ? "visible" : "";
  return (
    '<div class="question">' +
      '<span class="question__label">' + escapeHtml(q.label) + '</span>' +
      interpretation +
      '<div class="radio-group">' + options + '</div>' +
      '<div class="comment-field ' + commentVisible + '" id="comment-' + escapeAttr(q.id) + '">' +
        '<label for="comment-input-' + escapeAttr(q.id) + '">' + escapeHtml(q.commentLabel) + '</label>' +
        '<textarea id="comment-input-' + escapeAttr(q.id) + '" name="comment-' + escapeAttr(q.id) + '" placeholder="' + escapeAttr(q.commentPlaceholder || "") + '" rows="3">' + escapeHtml(savedComment) + '</textarea>' +
      '</div>' +
    '</div>'
  );
}

function renderRadio(q) {
  const helper = q.helper ? '<p class="question__helper">' + escapeHtml(q.helper) + '</p>' : "";
  const savedValue = state.responses[q.id] || "";
  const options = q.options.map(function (opt) {
    const checked = savedValue === opt.value ? "checked" : "";
    const selected = savedValue === opt.value ? "selected" : "";
    return (
      '<label class="radio-option ' + selected + '" data-question="' + escapeAttr(q.id) + '">' +
        '<input type="radio" name="' + escapeAttr(q.id) + '" value="' + escapeAttr(opt.value) + '" ' + checked + '>' +
        '<span class="radio-label">' + escapeHtml(opt.label) + '</span>' +
      '</label>'
    );
  }).join("");
  return (
    '<div class="question">' +
      '<span class="question__label">' + escapeHtml(q.label) + '</span>' +
      helper +
      '<div class="radio-group">' + options + '</div>' +
    '</div>'
  );
}

function renderTextarea(q) {
  const helper = q.helper ? '<p class="question__helper">' + escapeHtml(q.helper) + '</p>' : "";
  const savedValue = state.responses[q.id] || "";
  return (
    '<div class="question textarea-field">' +
      '<label class="question__label" for="' + escapeAttr(q.id) + '">' + escapeHtml(q.label) + '</label>' +
      helper +
      '<textarea id="' + escapeAttr(q.id) + '" name="' + escapeAttr(q.id) + '" rows="' + (q.rows || 3) + '" placeholder="' + escapeAttr(q.placeholder || "") + '">' + escapeHtml(savedValue) + '</textarea>' +
    '</div>'
  );
}

function renderFooter() {
  document.getElementById("footerText").innerHTML = FORM_CONFIG.footer;
}

// ============================================================
// EVENT HANDLING
// ============================================================

function attachEventListeners() {
  const form = document.getElementById("questionForm");

  form.addEventListener("change", handleFormChange);
  form.addEventListener("input", handleFormInput);
  form.addEventListener("submit", handleSubmit);

  // Visual proposal toggle (delegated)
  document.addEventListener("click", function (e) {
    const toggle = e.target.closest("[data-toggle-proposal]");
    if (toggle) {
      const proposal = toggle.closest(".visual-proposal");
      if (proposal) {
        proposal.classList.toggle("expanded");
      }
    }
  });
}

function handleFormChange(e) {
  const target = e.target;
  if (target.type === "radio") {
    const questionId = target.name;
    const value = target.value;
    const question = findQuestionById(questionId);

    if (question && question.type === "radio-with-comment") {
      if (!state.responses[questionId]) {
        state.responses[questionId] = { choice: value, comment: "" };
      } else {
        state.responses[questionId].choice = value;
      }
      const commentField = document.getElementById("comment-" + questionId);
      if (commentField) {
        if (value === question.commentTrigger) {
          commentField.classList.add("visible");
        } else {
          commentField.classList.remove("visible");
        }
      }
    } else {
      state.responses[questionId] = value;
    }

    updateRadioStyling(questionId);
    saveState();
    showSaveIndicator();
  }
}

function handleFormInput(e) {
  const target = e.target;
  if (target.tagName === "TEXTAREA") {
    const name = target.name || "";
    if (name.indexOf("comment-") === 0) {
      const questionId = name.replace("comment-", "");
      if (!state.responses[questionId]) {
        state.responses[questionId] = { choice: "", comment: target.value };
      } else {
        state.responses[questionId].comment = target.value;
      }
    } else if (name) {
      state.responses[name] = target.value;
    }
    saveState();
    debouncedShowSaveIndicator();
  }
}

function updateRadioStyling(questionId) {
  const options = document.querySelectorAll('.radio-option[data-question="' + questionId + '"]');
  options.forEach(function (opt) {
    const input = opt.querySelector('input[type="radio"]');
    if (input && input.checked) {
      opt.classList.add("selected");
    } else {
      opt.classList.remove("selected");
    }
  });
}

function findQuestionById(id) {
  for (let i = 0; i < FORM_CONFIG.sections.length; i++) {
    const section = FORM_CONFIG.sections[i];
    for (let j = 0; j < section.questions.length; j++) {
      if (section.questions[j].id === id) return section.questions[j];
    }
  }
  return null;
}

let saveIndicatorTimeout = null;
function showSaveIndicator() {
  const indicator = document.getElementById("saveIndicator");
  if (!indicator) return;
  indicator.classList.add("visible");
  clearTimeout(saveIndicatorTimeout);
  saveIndicatorTimeout = setTimeout(function () {
    indicator.classList.remove("visible");
  }, 1800);
}

let debounceTimer = null;
function debouncedShowSaveIndicator() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(showSaveIndicator, 500);
}

// ============================================================
// SUBMISSION
// ============================================================

function handleSubmit(e) {
  e.preventDefault();
  const output = formatResponses();
  showResponsePanel(output);
}

function formatResponses() {
  const lines = [];
  const dateStr = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  lines.push("# " + FORM_CONFIG.brand + " — " + FORM_CONFIG.title);
  lines.push("");
  lines.push("**Date:** " + dateStr);
  lines.push("**Form ID:** " + FORM_CONFIG.formId);
  lines.push("");
  lines.push("---");
  lines.push("");

  FORM_CONFIG.sections.forEach(function (section) {
    lines.push("## " + section.title);
    lines.push("");

    section.questions.forEach(function (question) {
      lines.push("### " + question.label);
      lines.push("");

      if (question.type === "radio-with-comment") {
        lines.push("**Sage's interpretation:** " + question.interpretation);
        lines.push("");

        const response = state.responses[question.id];
        if (!response || !response.choice) {
          lines.push("*No response*");
        } else {
          const selectedOption = question.options.find(function (o) {
            return o.value === response.choice;
          });
          lines.push("**Answer:** " + (selectedOption ? selectedOption.label : response.choice));
          if (response.choice === question.commentTrigger && response.comment && response.comment.trim()) {
            lines.push("");
            lines.push("**Correction:**");
            lines.push("");
            lines.push(response.comment.trim());
          }
        }
      } else if (question.type === "radio") {
        const response = state.responses[question.id];
        if (!response) {
          lines.push("*No response*");
        } else {
          const selectedOption = question.options.find(function (o) {
            return o.value === response;
          });
          lines.push("**Answer:** " + (selectedOption ? selectedOption.label : response));
        }
      } else if (question.type === "textarea") {
        const response = state.responses[question.id];
        if (!response || !response.trim()) {
          lines.push("*No response*");
        } else {
          lines.push(response.trim());
        }
      }

      lines.push("");
    });

    lines.push("---");
    lines.push("");
  });

  lines.push("*Generated by the Imaginarium form template at " + new Date().toISOString() + "*");
  return lines.join("\n");
}

function showResponsePanel(output) {
  const formWrapper = document.getElementById("formWrapper");
  const responsePanel = document.getElementById("responsePanel");
  const responseTitle = document.getElementById("responseTitle");
  const responseSubtitle = document.getElementById("responseSubtitle");
  const responseOutput = document.getElementById("responseOutput");

  responseTitle.textContent = FORM_CONFIG.responseTitle;
  responseSubtitle.textContent = FORM_CONFIG.responseSubtitle;
  responseOutput.textContent = output;

  formWrapper.classList.add("fade-out");
  setTimeout(function () {
    formWrapper.classList.add("hidden");
    responsePanel.classList.remove("hidden");
    responsePanel.setAttribute("aria-hidden", "false");
    // Force reflow for the transition to take effect
    void responsePanel.offsetHeight;
    responsePanel.classList.add("visible");
    responsePanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 320);

  attachResponseActions(output);
}

function attachResponseActions(output) {
  document.getElementById("copyBtn").onclick = function () { copyToClipboard(output); };
  document.getElementById("downloadBtn").onclick = function () { downloadAsFile(output); };
  document.getElementById("emailBtn").onclick = function () { openEmailClient(output); };
  document.getElementById("editBtn").onclick = function () { returnToForm(); };
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      function () { showToast("Copied to clipboard"); },
      function () { fallbackCopy(text); }
    );
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast("Copied to clipboard");
  } catch (e) {
    showToast("Copy failed — please select text manually");
  }
  document.body.removeChild(textarea);
}

function downloadAsFile(text) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const date = new Date().toISOString().split("T")[0];
  a.href = url;
  a.download = FORM_CONFIG.formId + "-responses-" + date + ".md";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Downloaded");
}

function openEmailClient(text) {
  const subject = encodeURIComponent(FORM_CONFIG.emailSubject);
  // mailto: has practical length limits. Trim if needed and point
  // respondents to Copy/Download for the full text.
  const maxBodyLength = 1800;
  let body = text;
  if (body.length > maxBodyLength) {
    body = body.substring(0, maxBodyLength) + "\n\n[...truncated — please use Copy to Clipboard or Download as Markdown for the full response]";
  }
  const mailto = "mailto:" + FORM_CONFIG.recipientEmail +
    "?subject=" + subject +
    "&body=" + encodeURIComponent(body);
  window.location.href = mailto;
}

function returnToForm() {
  const formWrapper = document.getElementById("formWrapper");
  const responsePanel = document.getElementById("responsePanel");

  responsePanel.classList.remove("visible");
  setTimeout(function () {
    responsePanel.classList.add("hidden");
    responsePanel.setAttribute("aria-hidden", "true");
    formWrapper.classList.remove("hidden");
    void formWrapper.offsetHeight;
    formWrapper.classList.remove("fade-out");
    formWrapper.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 320);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(function () {
    toast.classList.remove("visible");
  }, 2600);
}

// ============================================================
// UTILITIES
// ============================================================

function escapeHtml(text) {
  if (text == null) return "";
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

function escapeAttr(text) {
  if (text == null) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ============================================================
// INITIALIZATION
// ============================================================

function init() {
  loadState();
  renderHeader();
  renderForm();
  renderFooter();
  attachEventListeners();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
