import { lint } from 'oxc-config-polished/lint';

// the look is not here: `oxc-polish --check` holds it
export default {
  ...lint,
  ignorePatterns: [ 'public/**' ],
  overrides:      [
    ...(lint.overrides ?? []),
    {
      // shadcn's own prop names, `asChild` first
      files: [ 'src/components/ui/**' ],
      rules: { 'names/boolean-prop-naming': 'off' },
    },
  ],
};
