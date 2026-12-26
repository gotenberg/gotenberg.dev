// Facts the homepage shows. Each one matches Gotenberg 9: routes and form
// fields in pkg/modules, stage options in pkg/modules/pdf, Factur-X embedding
// in litho.

import { curl, response } from "@site/src/lib/requests";
import STAGES from "@site/src/data/stages.json";

export const ARCHITECTURES = ["amd64", "arm64", "arm/v7", "386", "ppc64le"];

// Image tags by family: how many of the architectures a family ships for,
// then its tags.
export const IMAGES = [
  [5, [":9", ":9-chromium", ":9-libreoffice", ":9-slim"]],
  [
    2,
    [
      ":9-aws-lambda",
      ":9-chromium-aws-lambda",
      ":9-libreoffice-aws-lambda",
      ":9-slim-aws-lambda",
    ],
  ],
  [
    1,
    [
      ":9-cloudrun",
      ":9-chromium-cloudrun",
      ":9-libreoffice-cloudrun",
      ":9-slim-cloudrun",
    ],
  ],
];

const TAGS = IMAGES.flatMap(([, tags]) => tags);

// The tags as lines for a code panel: the tag, then its architectures. A
// family's first line is marked: on a narrow panel its architectures head
// the family instead (.tag in the stylesheet).
const width = Math.max(...TAGS.map((tag) => tag.length));
const images = IMAGES.flatMap(([count, tags]) =>
  tags.map((tag, i) => ({
    cls: i ? "ln tag" : "ln tag tag--head",
    parts: [
      { t: tag.padEnd(width + 2), c: "t-c" },
      { t: ARCHITECTURES.slice(0, count).join(" "), c: "t-m" },
    ],
  })),
);

// An answer as lines for a code panel: its status, then its body, each row
// hanging from its own indentation. A row starting with "#" is a comment.
const reply = (status, rows) => ({
  status,
  lines: response(rows.map((row) => row.trimStart())).map((line, i) => ({
    ...line,
    cls: /\bwrap\b/.test(line.cls)
      ? `${line.cls} hang`
      : `${line.cls} wrap hang`,
    indent: rows[i].length - rows[i].trimStart().length,
  })),
});

// What Gotenberg does, part by part: its drawing (Figures.js), a title, two
// sentences, the docs pages behind them and one request. The stages pass
// Stages.validateOrder in pkg/modules/pdf/stages.go; their count comes from
// the reference data, which `npm run check:api` compares with Gotenberg.
export const PARTS = [
  {
    figure: "Convert",
    title: "Convert to PDF.",
    text: "For Word, Excel, PowerPoint, HTML and Markdown, start with the built-in converter, the fastest on most documents. Chromium prints URLs and JavaScript pages, LibreOffice reads formats such as .doc.",
    links: [
      ["Choose a converter", "/docs/convert/choose"],
      ["Built-in converter", "/docs/convert/documents"],
      ["Chromium", "/docs/chromium/convert-url"],
      ["LibreOffice", "/docs/libreoffice/convert"],
    ],
    bar: "Gotenberg · /forms/convert",
    request: curl(
      "/forms/convert",
      [["form", "files", "report.docx", "file"]],
      "report.pdf",
    ),
  },
  {
    figure: "Stages",
    count: STAGES.stages.length,
    title: `${STAGES.stages.length} operations on any PDF.`,
    text: "Merge, split, stamp, sign, encrypt, redact. Chain them in one request, on your own PDF or right after a conversion.",
    links: [
      ["Pipe stages", "/docs/pdf/pipe"],
      ["Every route", "/docs/getting-started/routes"],
      ["Sign a contract", "/docs/cookbook/sign-contract"],
    ],
    bar: "Gotenberg · /forms/pdf/pipe",
    request: curl(
      "/forms/pdf/pipe",
      [
        ["form", "files", "report.pdf", "file"],
        ["form", "files", "annex.pdf", "file"],
        [
          "form",
          "stages",
          [
            { op: "merge" },
            { op: "set-metadata", title: "Q3 report" },
            { op: "remediate", profile: "PDF/A-4" },
            { op: "optimize" },
          ],
          "list",
        ],
      ],
      "archive.pdf",
    ),
  },
  {
    figure: "Conform",
    title: "Check and repair PDFs.",
    text: "Lists what breaks PDF/A for archiving, PDF/UA for accessibility or Factur-X for e-invoices. Then repairs it, and reports what it couldn't fix.",
    links: [
      ["Validate", "/docs/pdf/validate"],
      ["Remediate", "/docs/pdf/remediate"],
      ["Autotag", "/docs/pdf/autotag"],
      ["Archive documents", "/docs/cookbook/archive-documents"],
    ],
    bar: "Gotenberg · /forms/pdf/validate",
    request: curl(
      "/forms/pdf/validate",
      [
        ["form", "files", "report.pdf", "file"],
        ["form", "profile", "PDF/UA-1"],
      ],
      null,
    ),
    // What Gotenberg answers for examples/report.pdf: 13 violations,
    // the first one shown whole.
    reply: reply("200 application/json", [
      "{",
      '  "report.pdf": {',
      '    "profile": "PDF/UA-1",',
      '    "compliant": false,',
      '    "violations": [',
      "      {",
      '        "specification": "ISO_14289_1",',
      '        "clause": "6.2",',
      '        "testNumber": 1,',
      '        "description": "The document catalog dictionary shall include a MarkInfo dictionary containing an entry, Marked, whose value shall be true",',
      '        "severity": "fatal"',
      "      },",
      "      # 12 more violations",
      "    ]",
      "  }",
      "}",
    ]),
  },
  {
    figure: "Invoice",
    // The word joiner keeps "Factur-X" on one line.
    title: "E-invoices: Factur-\u2060X, ZUGFeRD.",
    text: "Send the invoice and its XML. Gotenberg returns one PDF that people read and accounting software parses.",
    links: [
      ["E-invoice from HTML", "/docs/cookbook/e-invoice"],
      ["Remediate", "/docs/pdf/remediate"],
      ["Attachments", "/docs/pdf/attachments"],
    ],
    bar: "Gotenberg · /forms/convert",
    request: curl(
      "/forms/convert",
      [
        ["form", "files", "invoice.docx", "file"],
        ["form", "files", "invoice.xml", "file"],
        [
          "form",
          "stages",
          [
            {
              op: "remediate",
              profile: "Factur-X",
              xml: "invoice.xml",
              level: "EN 16931",
            },
          ],
          "list",
        ],
      ],
      "invoice.pdf",
    ),
  },
  {
    figure: "Deliver",
    title: "Straight to your bucket.",
    text: "Give Gotenberg a link to the source and one for the result. It answers right away, uploads the PDF when it's ready, then notifies your API.",
    links: [
      ["Webhooks", "/docs/webhook-download"],
      ["Upload results to S3", "/docs/cookbook/s3-upload"],
      ["Headers", "/docs/reference/headers"],
    ],
    bar: "Gotenberg · /forms/convert",
    request: curl(
      "/forms/convert",
      [
        [
          "form",
          "downloadFrom",
          [
            {
              url: "https://bucket.s3.amazonaws.com/in.docx?X-Amz-Signature=…",
            },
          ],
          "list",
        ],
        [
          "header",
          "Gotenberg-Webhook-Url",
          "https://bucket.s3.amazonaws.com/out.pdf?X-Amz-Signature=…",
        ],
        ["header", "Gotenberg-Webhook-Method", "PUT"],
        [
          "header",
          "Gotenberg-Webhook-Events-Url",
          "https://api.example.com/events",
        ],
      ],
      null,
    ),
  },
  {
    figure: "Images",
    count: TAGS.length,
    title: "Twelve images, five architectures.",
    text: "The full image has Chromium and LibreOffice. Pick a smaller one with only one of them, or slim with just the built-in converter. AWS Lambda and Cloud Run get their own.",
    links: [
      ["Install", "/docs/getting-started/installation"],
      ["Production", "/docs/operate/production"],
      ["Configuration", "/docs/configuration"],
      ["Clients", "/docs/getting-started/clients"],
    ],
    bar: "gotenberg/gotenberg",
    request: { lines: images },
  },
];
