import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useActivePluginAndVersion } from '@docusaurus/plugin-content-docs/client';

// Returns the newest patch release of the docs version being viewed, such as `3.19.4`, which is stored in that
// version's `className` in `docusaurus.config.js`. Returns undefined outside versioned docs pages and for versions
// without a `className`.
export default function useDocsPatchVersion() {
  const { siteConfig } = useDocusaurusContext();
  const activeVersionName = useActivePluginAndVersion()?.activeVersion?.name;
  return siteConfig.presets?.[0]?.[1]?.docs?.versions?.[activeVersionName]?.className;
}
