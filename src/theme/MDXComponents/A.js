// Replaces Docusaurus's Markdown link component (`@theme/MDXComponents/A`, named after the HTML `<a>` element) to fill
// in the `<X.Y.Z>` placeholder in Javadoc links. Docusaurus only uses this override at this exact path and file name,
// so renaming or moving the file silently turns it off. Before deleting it, replace every `<X.Y.Z>` Javadoc link in
// the docs with a real version, or those links will be broken.
import React from 'react';
import MDXA from '@theme-original/MDXComponents/A';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useDocsPatchVersion from '@site/src/hooks/useDocsPatchVersion';

// Matches a Javadoc URL for an artifact of this site's product that uses the `<X.Y.Z>` version placeholder, such as
// https://javadoc.io/doc/com.scalar-labs/scalardb-sql/<X.Y.Z>/index.html when `productArtifactPrefix` is `scalardb`.
// MDX percent-encodes the angle brackets in link URLs, so both forms are matched. Captures the part before the
// placeholder.
function placeholderProductJavadocUrl(productArtifactPrefix) {
  return new RegExp(
    `^(https://javadoc\\.io/(?:doc|static)/com\\.scalar-labs/${productArtifactPrefix}(?:-[a-z0-9-]+)?/)(?:<|%3C)X\\.Y\\.Z(?:>|%3E)(?=/|$)`,
  );
}

// Returns `href` with its `<X.Y.Z>` placeholder replaced by `patchVersion` when `href` is a Javadoc URL for this
// site's product. Returns `href` unchanged otherwise, including a placeholder link to another product's Javadoc,
// whose version this site doesn't know.
function fillJavadocVersion(href, patchVersion, productArtifactPrefix) {
  return href.replace(
    placeholderProductJavadocUrl(productArtifactPrefix),
    (_placeholderUrlStart, beforePlaceholder) => `${beforePlaceholder}${patchVersion}`,
  );
}

// Docs write Javadoc versions as the `<X.Y.Z>` placeholder, like other versions in the docs, so that nobody has to
// update links on each release. On the docs site, we fill in the newest patch release of the docs version being
// viewed.
export default function MDXAWithJavadocVersion(props) {
  const { siteConfig } = useDocusaurusContext();
  const patchVersion = useDocsPatchVersion();
  const productArtifactPrefix = siteConfig.customFields?.javadocArtifactPrefix;

  if (!patchVersion || !productArtifactPrefix || typeof props.href !== 'string') {
    return <MDXA {...props} />;
  }
  return <MDXA {...props} href={fillJavadocVersion(props.href, patchVersion, productArtifactPrefix)} />;
}
