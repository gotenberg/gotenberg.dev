import React from "react";
import data from "@site/src/data/routes.json";

// The extensions a conversion route takes, as one line of code spans: the ones
// of LibreOffice, or of /forms/convert with of="convert".
export default function Extensions({ of = "libreoffice" }) {
  return (
    <p>
      {data[`${of}Extensions`].map((extension, i) => (
        <React.Fragment key={extension}>
          {i > 0 && " "}
          <code>.{extension}</code>
        </React.Fragment>
      ))}
    </p>
  );
}
