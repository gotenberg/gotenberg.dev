// The 9.x docs, organised around the API: one page per route, with a badge
// for its method, then guides, operations and reference. PDF routes group by
// subject: the read route, then the changes, then the extract. The 8.x sidebar
// lives in versioned_sidebars/version-8.x-sidebars.json.

// A route page, badged with its HTTP method.
const route = (method) => (id) => ({
  type: "doc",
  id,
  className: `sidebar-method-${method}`,
});
const post = route("post");
const get = route("get");

// A group of PDF route pages, each docs/pdf/<op>.
const group = (label, ops) => ({
  type: "category",
  label,
  collapsed: true,
  items: ops.map((op) => post(`pdf/${op}`)),
});

module.exports = {
  docs: [
    "index",
    {
      type: "category",
      label: "Get started",
      collapsed: true,
      items: [
        "getting-started/installation",
        "getting-started/first-pdf",
        "about",
        "getting-started/requests",
        "getting-started/routes",
        "getting-started/clients",
      ],
    },
    {
      type: "category",
      label: "Upgrade",
      collapsed: true,
      items: [
        "getting-started/upgrade",
        "upgrade/from-8",
        "upgrade/from-9-18-to-9-19",
        "upgrade/from-9-17-to-9-18",
        "upgrade/from-9-16-to-9-17",
      ],
    },
    {
      type: "category",
      label: "Built-in converter",
      collapsed: true,
      items: [
        "convert/choose",
        ...["convert/documents", "convert/html", "convert/markdown"].map(post),
      ],
    },
    {
      type: "category",
      label: "Chromium",
      collapsed: true,
      items: [
        "chromium/convert-url",
        "chromium/convert-html",
        "chromium/convert-markdown",
        "chromium/screenshot-url",
        "chromium/screenshot-html",
        "chromium/screenshot-markdown",
      ].map(post),
    },
    {
      type: "category",
      label: "LibreOffice",
      collapsed: true,
      items: ["libreoffice/convert"].map(post),
    },
    {
      type: "category",
      label: "PDF",
      collapsed: true,
      items: [
        post("pdf/pipe"),
        post("pdf/info"),
        group("Pages", [
          "merge",
          "split",
          "select",
          "delete",
          "insert",
          "rotate",
          "compose",
          "render",
        ]),
        group("Stamps", ["stamp-text", "stamp-image", "stamp-pdf"]),
        group("Metadata", [
          "metadata",
          "set-metadata",
          "clear-metadata",
          "bookmarks",
          "set-bookmarks",
        ]),
        group("Attachments", [
          "attachments",
          "attach",
          "detach",
          "extract-attachments",
        ]),
        group("Forms", ["form", "set-form", "flatten-form"]),
        group("Text", ["extract-text", "redact"]),
        group("Print & size", [
          "optimize",
          "convert-colors",
          "flatten-transparency",
        ]),
        group("PDF/A & PDF/UA", ["validate", "remediate", "autotag"]),
        group("Security", ["decrypt", "encrypt", "sign", "timestamp"]),
      ],
    },
    {
      type: "category",
      label: "System",
      collapsed: true,
      items: [
        "system/health",
        "system/version",
        "system/debug",
        "system/root",
      ].map(get),
    },
    {
      type: "category",
      label: "Operate",
      collapsed: true,
      items: [
        "operate/secure",
        "operate/outbound",
        "operate/limits",
        "operate/webhooks",
        "operate/production",
        "operate/telemetry",
      ],
    },
    {
      type: "category",
      label: "Cookbook",
      collapsed: true,
      link: {
        type: "generated-index",
        title: "Cookbook",
        description: "Complete recipes, from the request to the result.",
        slug: "/cookbook",
      },
      items: [
        "cookbook/e-invoice",
        "cookbook/archive-documents",
        "cookbook/chart-report",
        "cookbook/draft-watermark",
        "cookbook/thumbnails",
        "cookbook/sign-contract",
        "cookbook/bulk-conversion",
        "cookbook/redacted-copy",
        "cookbook/combine-word-and-web",
        "cookbook/s3-upload",
        "cookbook/user-html",
      ],
    },
    {
      type: "category",
      label: "Reference",
      collapsed: true,
      items: [
        "reference/headers",
        "reference/configuration",
        "reference/errors",
      ],
    },
    {
      type: "category",
      label: "Help",
      collapsed: true,
      items: ["troubleshooting", "help"],
    },
  ],
};
